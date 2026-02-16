import 'package:sikai/src/dashboard/quiz/model/exam_question_attempt.dart';

class AdmissionTest {
  int? id;
  String? name;
  String? code;
  String? description;
  int? university;
  int? educationLevel;
  String? fullMarks;
  String? passMarks;
  bool? isNegativeMarking;
  String? negativeMarkingPercentage;
  List<int>? courseId;
  List<ExamSection>? section;

  AdmissionTest({
    this.id,
    this.name,
    this.code,
    this.description,
    this.university,
    this.educationLevel,
    this.fullMarks,
    this.passMarks,
    this.isNegativeMarking,
    this.section,
    this.negativeMarkingPercentage,
    this.courseId,
  });

  AdmissionTest.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    code = json['code'];
    description = json['description'];
    university = json['university'];
    educationLevel = json['education_level'];
    fullMarks = json['full_marks'];
    passMarks = json['pass_marks'];
    isNegativeMarking = json['is_negative_marking'];
    negativeMarkingPercentage = json['negative_marking_percentage'];
    if (json["course_id"] != null && json['course_id'].isNotEmpty) {
      courseId = [];

      for (var element in json['course_id']) {
        var v = int.tryParse(element.toString());
        if (v != null) {
          courseId!.add(v);
        }
      }
    }
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['code'] = code;
    data['description'] = description;
    data['university'] = university;
    data['education_level'] = educationLevel;
    data['full_marks'] = fullMarks;
    data['pass_marks'] = passMarks;
    data['is_negative_marking'] = isNegativeMarking;
    data['negative_marking_percentage'] = negativeMarkingPercentage;
    data["course_id"] = courseId;
    data['section'] = section;
    return data;
  }
}

class ExamSection {
  int? id;
  String? name;
  String? code;
  String? description;
  int? admissionTest;
  int? questionCount;
  List<QuestionModel>? questions;

  ExamSection({
    this.id,
    this.name,
    this.code,
    this.description,
    this.admissionTest,
    this.questions,
    this.questionCount,
  });

  ExamSection.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    code = json['code'];
    description = json['description'];
    admissionTest = json['admission_test'];
    questionCount = json['question_count'];
    questions = [];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['code'] = code;
    data['description'] = description;
    data['admission_test'] = admissionTest;
    data['question_count'] = questionCount;
    return data;
  }
}

class QuestionModel {
  int? id;
  int? index;
  int? bookmarkId;
  String? questionText;
  String? questionLatexText;
  List<String>? questionImage;
  int? subject;
  String? section;
  double? marks;
  bool? hasChild;
  ParentQuestion? parent;
  QuestionAnswerOptions? selectedAnswer;
  List<QuestionAnswerOptions>? questionAnswerOptions;
  List<QuestionModel>? children;
  QuestionSolution? questionSoultion;
  ExamQuestionAttemptModel? examAttemptDetails;

  QuestionModel(
      {this.id,
      this.index,
      this.bookmarkId,
      this.questionText,
      this.questionImage,
      this.subject,
      this.section,
      this.marks,
      this.hasChild,
      this.parent,
      this.questionAnswerOptions,
      this.children,
      this.questionSoultion,
      this.examAttemptDetails,
      this.questionLatexText});

  QuestionModel.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    questionText = json['question_text'];
    questionLatexText = json['question_text_latex'];
    if (json['question_images'] != null) {
      questionImage = [];
      json['question_images'].forEach((v) {
        questionImage!.add(v['image']);
      });
    }
    subject = json['subject'];
    section = json['section'];
    marks = double.tryParse(json['marks'].toString());
    hasChild = json['has_child'];
    if (json['parent'] != null) {
      parent = ParentQuestion.fromJson(json['parent']);
    }
    if (json['question_answer_options'] != null) {
      questionAnswerOptions = <QuestionAnswerOptions>[];
      json['question_answer_options'].forEach((v) {
        questionAnswerOptions!.add(QuestionAnswerOptions.fromJson(v));
      });
    }
    if (json['children'] != null) {
      children = <QuestionModel>[];
      json['children'].forEach((v) {
        children!.add(QuestionModel.fromJson(v));
      });
    }
    if (json['question_solution'] != null) {
      questionSoultion = QuestionSolution.fromJson(json['question_solution']);
    }
    bookmarkId = json['bookmark_id'];
    examAttemptDetails = json['exam_attempt_details'] != null?ExamQuestionAttemptModel.fromJson(json['exam_attempt_details']):null;
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['question_text'] = questionText;
    data['question_text_latex'] = questionLatexText;
    data['question_images'] = questionImage;
    data['subject'] = subject;
    data['section'] = section;
    data['marks'] = marks;
    data['has_child'] = hasChild;
    data['parent'] = parent;
    data['bookmark_id'] = bookmarkId;
    if (questionAnswerOptions != null) {
      data['question_answer_options'] =
          questionAnswerOptions!.map((v) => v.toJson()).toList();
    }
    if (children != null) {
      data['children'] = children!.map((v) => v.toJson()).toList();
    }
    data['question_solution'] = questionSoultion?.toJson();
    data['exam_attempt_details'] = examAttemptDetails?.toJson();
    return data;
  }

  static List<QuestionModel> questionsFromJson(List<dynamic> questionsJson) =>
      List<QuestionModel>.from(
        questionsJson.map(
          (questionJson){
            var question = QuestionModel.fromJson(questionJson);
            var selectedAnswerIndex = question.questionAnswerOptions?.indexWhere((element) => element.id == question.examAttemptDetails?.answerOption,);
            if(selectedAnswerIndex!= null && selectedAnswerIndex >=0 ){
              question.selectedAnswer = question.questionAnswerOptions?[selectedAnswerIndex];
            }
            return  question;
          },
        ),
      );
}

class QuestionAnswerOptions {
  int? id;
  String? answerText;
  String? answerLatexText;
  bool? isCorrect;
  List<String>? answerImage;

  QuestionAnswerOptions({
    this.id,
    this.answerText,
    this.answerLatexText,
    this.answerImage,
    this.isCorrect,
  });

  QuestionAnswerOptions.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    answerText = json['answer_text'];
    answerLatexText = json['answer_text_latex'];
    isCorrect = json["is_correct"];
    if (json['answer_option_images'] != null) {
      answerImage = [];
      json['answer_option_images'].forEach((v) {
        answerImage!.add(v['image']);
      });
    }
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['answer_text'] = answerText;
    data['answer_text_latex'] = answerLatexText;
    data['is_correct'] = isCorrect;
    data['answer_option_images'] = answerImage;
    return data;
  }
}

class ParentQuestion {
  int? id;
  String? questionText;
  String? questionImage;

  ParentQuestion({this.id, this.questionText, this.questionImage});

  ParentQuestion.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    questionText = json['question_text'];
    questionImage = json['question_image'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['question_text'] = questionText;
    data['question_image'] = questionImage;
    return data;
  }
}

class QuestionSolution {
  int? id;
  String? description;
  String? solutionLatex;
  List<String>? solutionImages;

  QuestionSolution({this.id, this.description, this.solutionImages});

  QuestionSolution.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    description = json['description'];
    solutionLatex = json['solution_latex'];
    solutionImages = json['solution_images'].cast<String>();
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['description'] = description;
    data['solution_latex'] = solutionLatex;
    data['solution_images'] = solutionImages;
    return data;
  }
}
