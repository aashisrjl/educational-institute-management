import pandas as pd
from django.db.models import F, Sum
from rest_framework.exceptions import ValidationError

from edu_platform.entrance.models import Section
from edu_platform.exam.models import ExamQuestionAnswerAttempt
from edu_platform.result.models import ExamResult, SectionResult


def update_attempts_correctness(exam):
    """
    Updates the correctness of each attempt for a given exam by comparing the chosen answer option
    with the correct answers.

    Parameters:
    exam (Exam): The exam object for which all related answer attempts need to be updated.

    Returns:
    None: This function does not return any value but updates the 'is_correct' field in the database for each attempt.

    Description:
    - Fetches all attempts associated with the specified exam.
    - For each attempt, checks if the chosen answer option matches any of the
    correct answer options from the related question.
    - Updates the 'is_correct' field for each attempt based on this check.
    """
    attempts = ExamQuestionAnswerAttempt.objects.filter(exam=exam).select_related(
        "answer_option", "question"
    )
    attempts = attempts.prefetch_related("question__question_answer_options")

    for attempt in attempts:
        correct_answers = [
            answer_option
            for answer_option in attempt.question.question_answer_options.all()
            if answer_option.is_correct
        ]
        attempt.is_correct = attempt.answer_option in correct_answers
        attempt.save()


def process_exam_results(exam, user):
    """
    Processes the exam results for a given user and exam, calculates the final score considering correct
    and incorrect answers, and creates an ExamResult record.

    Parameters:
    exam (Exam): The exam object containing exam details including whether negative marking is applied.
    user (User): The user object representing the student whose exam results are to be processed.

    Returns:
    None: Returns None if an ExamResult already exists for the given user and exam
    or if the result is successfully created.

    Description:
    - Fetches all attempts for the specified exam and user.
    - Calculates total positive marks from correct attempts.
    - If negative marking is applicable, calculates total negative marks from incorrect attempts.
    - Computes final score by subtracting total negative marks from total positive marks.
    - If no existing ExamResult is found for the user and exam, creates a new ExamResult
    with the computed score and grade.
    """
    attempts = ExamQuestionAnswerAttempt.objects.filter(exam=exam, user=user)
    correct_attempts = attempts.filter(is_correct=True)
    incorrect_attempts = attempts.filter(is_correct=False)

    total_positive_marks = (
        correct_attempts.aggregate(total=Sum(F("question__marks")))["total"] or 0
    )

    if exam.admission_test.is_negative_marking:
        negative_marks_per_incorrect = (
            exam.admission_test.negative_marking_percentage / 100
        )
        total_negative_marks = (
            incorrect_attempts.aggregate(
                total=Sum(F("question__marks") * negative_marks_per_incorrect)
            )["total"]
            or 0
        )
    else:
        total_negative_marks = 0

    final_score = total_positive_marks - total_negative_marks
    sections = Section.objects.filter(admission_test=exam.admission_test)

    section_marks = {}
    for section in sections:
        section_attempts = ExamQuestionAnswerAttempt.objects.filter(
            exam=exam, user=user, question__section=section
        )
        section_correct_attempts = section_attempts.filter(is_correct=True)
        total_positive_marks_in_section = (
            section_correct_attempts.aggregate(total=Sum(F("question__marks")))["total"]
            or 0
        )
        final_marks_in_section = total_positive_marks_in_section - total_negative_marks
        section_marks[section] = final_marks_in_section

    section_result_to_create = []
    for section, marks in section_marks.items():
        section_result_to_create.append(
            SectionResult(
                user=user, exam=exam, section=section, marks=marks, type="AUTOMATIC"
            )
        )
    SectionResult.objects.bulk_create(section_result_to_create)
    print("Section result created.")

    if ExamResult.objects.filter(user=user, exam=exam).exists():
        print("exam result already exists")
        return None

    exam_object = ExamResult.objects.create(
        exam=exam,
        user=user,
        marks=final_score,
        grade=calculate_grade(final_score),
        type="AUTOMATIC",
        total_right_answers=correct_attempts.count(),
        total_wrong_answers=incorrect_attempts.count(),
        total_questions_attempted=attempts.count(),
    )
    print("Exam result created")
    print(exam_object)


# It need to calcualte as per total
# need to work onn
def calculate_grade(marks):
    """
    Calculate the grade based on the marks provided.

    Parameters:
    marks (int): The score obtained by the student.

    Returns:
    str: The grade ('A', 'B', 'C', or 'D') corresponding to the marks.

    Description:
    - 'A' for marks 90 and above
    - 'B' for marks 80 to 89
    - 'C' for marks 70 to 79
    - 'D' for marks below 70
    """
    if marks >= 90:
        return "A"
    elif marks >= 80:
        return "B"
    elif marks >= 70:
        return "C"
    else:
        return "D"


def validate_imported_file(data):
    """
    Validate the file for importing marks. Returns a dictionary containing the
    student's roll_no as the key and their marks obtained as the value.
    """
    marks_obtained_by_student = {}

    # Read the file into a pandas DataFrame
    try:
        df = pd.read_csv(data)
    except Exception:
        raise ValidationError({"message": "Unable to read the file"})

    sections = list(df.columns[5:-1])  # Section names

    # Convert section marks to numeric, invalid parsing will be set to NaN
    df[sections] = df[sections].apply(pd.to_numeric, errors="coerce")

    for idx, row in df.iterrows():
        student_id = row["Symbol No"]
        if pd.isna(student_id) or not str(student_id).strip():
            raise ValidationError(
                {"message": f"Invalid data in row {idx + 1}: Missing roll_no"}
            )

        try:
            marks_obtained = float(row["Mark Obtained"])
        except (ValueError, TypeError):
            raise ValidationError(
                {"message": f"Invalid marks for roll_no {student_id} in row {idx + 1}"}
            )

        # Check if any section marks are NaN (invalid)
        if row[sections].isna().any():
            invalid_sections = row[sections][row[sections].isna()].index.tolist()
            raise ValidationError(
                {
                    "message": (
                        f"Invalid marks for sections {', '.join(invalid_sections)} "
                        f"for roll_no {student_id} in row {idx + 1}"
                    )
                }
            )

        total_marks = row[sections].sum()  # Sum of valid section marks

        if marks_obtained != total_marks:
            raise ValidationError(
                {
                    "message": (
                        f"Total marks mismatch for roll_no {student_id} "
                        f"in row {idx + 1}"
                    )
                }
            )

        # Store the section-wise marks and total marks for the student
        student_data = row[sections].to_dict()
        student_data["marks_obtained"] = total_marks
        marks_obtained_by_student[student_id] = student_data

    return marks_obtained_by_student, sections


def update_existing_result(qs, result_dict):
    """
    Returns ExamResult model objects that need to be updated if the result object exists in the database.
    Takes ExamResults model's queryset and a dictionary that has the user's id as the key and result model's
    attributes as the values.

    Parameters:
    qs (queryset): A queryset of ExamResult model
    result_dict (dict): Dictionary containing user's id as the key and result model's attribute as values.

    Returns:
    list: Returns a list of ExamResult objects that already exists in the database for updating.

    Description:
    - Takes a queryset of ExamResult model and a dictionary with user's id as the key and
    result model's attribute as values.
    - Returns a list of ExamResult model's objects that need to be updated.
    """
    update_data = []
    for result in qs:
        result.marks = result_dict[result.user_id]["marks"]
        result.grade = result_dict[result.user_id]["grade"]
        update_data.append(result)
    return update_data


def update_existing_section_result(qs, section_result_dict):
    """
    Returns SectionResult model objects that need to be updated if the result object exists in the database.
    Takes SectionResult model's queryset and a dictionary that has the user's id, section id as the key and
    result model's attributes as the values.

    Parameters:
    qs (queryset): A queryset of SectionResult model.
    section_result_dict (dict): Dictionary containing (user_id, section_id) as the key and result model's
    attributes as values.

    Returns:
    list: Returns a list of SectionResult objects that already exist in the database for updating.
    """
    update_data = []
    for result in qs:
        key = (result.user_id, result.section_id)
        if key in section_result_dict:
            result.marks = section_result_dict[key]["marks"]
            result.type = section_result_dict[key]["type"]
            update_data.append(result)
    return update_data
