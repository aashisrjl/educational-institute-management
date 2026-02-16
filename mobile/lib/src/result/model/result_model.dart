import 'dart:developer';

class ResultModel {
  int? id;
  String? examName;
  num? marks;
  String? grade;
  String? type;
  num? totalQuestionsAttempted;
  num? totalRightAnswers;
  num? totalWrongAnswers;
  String? examDate;
  String? examStartTime;
  String? scheduledResultTime;
  num? fullMarks;
  num? passMarks;
  int? questionSetId;
  num? totalQuestionCount;
  String? examType;
  int? exam;
  num? user;
  num? marksObtained;
  num? rank;
  num? totalStudentCount;
  List<SectionResult>? sectionResult;

  ResultModel(
      {this.id,
      this.examName,
      this.marks,
      this.grade,
      this.type,
      this.totalQuestionsAttempted,
      this.totalRightAnswers,
      this.totalWrongAnswers,
      this.examDate,
      this.examStartTime,
      this.scheduledResultTime,
      this.fullMarks,
      this.passMarks,
      this.questionSetId,
      this.totalQuestionCount,
      this.examType,
      this.exam,
      this.user,
      this.marksObtained,
      this.rank,
      this.totalStudentCount,
      this.sectionResult});

  ResultModel.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    examName = json['exam_name'];
    marks = json['marks'];
    grade = json['grade'];
    type = json['type'];
    totalQuestionsAttempted = json['total_questions_attempted'];
    totalRightAnswers = json['total_right_answers'];
    totalWrongAnswers = json['total_wrong_answers'];
    examDate = json['exam_date'];
    examStartTime = json['exam_start_time'];
    scheduledResultTime = json['scheduled_result_time'];
    fullMarks = json['full_marks'];
    passMarks = json['pass_marks'];
    questionSetId = json['question_set_id'];
    totalQuestionCount = json['total_question_count'];
    examType = json['exam_type'];
    exam = json['exam'];
    user = json['user'];
    marksObtained = json['marks_obtained'];
    rank = json['rank'];
    totalStudentCount = json['total_student_count'];
    log("The section is  ${json['section_result']}");
    if (json['section_result'] != null) {
      log("Populating the sections");
      sectionResult = <SectionResult>[];
      json['section_result'].forEach((v) {
        sectionResult!.add(SectionResult.fromJson(v));
      });
      log("Populating the sections ===> ${sectionResult?.length ?? 0}");
    }
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['exam_name'] = examName;
    data['marks'] = marks;
    data['grade'] = grade;
    data['type'] = type;
    data['total_questions_attempted'] = totalQuestionsAttempted;
    data['total_right_answers'] = totalRightAnswers;
    data['total_wrong_answers'] = totalWrongAnswers;
    data['exam_date'] = examDate;
    data['exam_start_time'] = examStartTime;
    data['scheduled_result_time'] = scheduledResultTime;
    data['full_marks'] = fullMarks;
    data['pass_marks'] = passMarks;
    data['question_set_id'] = questionSetId;
    data['total_question_count'] = totalQuestionCount;
    data['exam_type'] = examType;
    data['exam'] = exam;
    data['user'] = user;
    data['marks_obtained'] = marksObtained;
    data['rank'] = rank;
    data['total_student_count'] = totalStudentCount;
    if (sectionResult != null) {
      data['section_result'] = sectionResult!.map((v) => v.toJson()).toList();
    }
    return data;
  }

  static List<ResultModel> resultsFromJson(List<dynamic> resultsJson) =>
      List<ResultModel>.from(
        resultsJson.map(
          (resultJson) => ResultModel.fromJson(resultJson),
        ),
      );

  updateWith(ResultModel newModel) {
    id = newModel.id ?? id;
    examName = newModel.examName ?? examName;
    marks = newModel.marks ?? marks;
    grade = newModel.grade ?? grade;
    type = newModel.type ?? type;
    totalQuestionsAttempted =
        newModel.totalQuestionsAttempted ?? totalQuestionsAttempted;
    totalRightAnswers = newModel.totalRightAnswers ?? totalRightAnswers;
    totalWrongAnswers = newModel.totalWrongAnswers ?? totalWrongAnswers;
    examDate = newModel.examDate ?? examDate;
    examStartTime = newModel.examStartTime ?? examStartTime;
    scheduledResultTime = newModel.scheduledResultTime ?? scheduledResultTime;
    fullMarks = newModel.fullMarks ?? fullMarks;
    passMarks = newModel.passMarks ?? passMarks;
    questionSetId = newModel.questionSetId ?? questionSetId;
    totalQuestionCount = newModel.totalQuestionCount ?? totalQuestionCount;
    examType = newModel.examType ?? examType;
    exam = newModel.exam ?? exam;
    user = newModel.user ?? user;
    marksObtained = newModel.marksObtained ?? marksObtained;
    rank = newModel.rank ?? rank;
    totalStudentCount = newModel.totalStudentCount ?? totalStudentCount;
    sectionResult =
        (newModel.sectionResult != null && newModel.sectionResult!.isNotEmpty)
            ? newModel.sectionResult
            : sectionResult;
  }
}

class SectionResult {
  num? section;
  String? sectionName;
  num? marksObtained;
  num? totalMarks;

  SectionResult(
      {this.section, this.sectionName, this.marksObtained, this.totalMarks});

  SectionResult.fromJson(Map<String, dynamic> json) {
    section = json['section'];
    sectionName = json['section_name'];
    marksObtained = json['marks_obtained'];
    totalMarks = json['total_marks'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['section'] = section;
    data['section_name'] = sectionName;
    data['marks_obtained'] = marksObtained;
    data['total_marks'] = totalMarks;
    return data;
  }
}
