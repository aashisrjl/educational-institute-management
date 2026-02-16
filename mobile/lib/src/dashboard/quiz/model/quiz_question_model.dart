class QuizQuestionModel {
  String? id;
  String? description;
  List<Subquestions>? subquestions;

  QuizQuestionModel({this.id, this.description, this.subquestions});

  QuizQuestionModel.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    description = json['description'];
    if (json['subquestions'] != null) {
      subquestions = <Subquestions>[];
      // ignore: avoid_dynamic_calls
      json['subquestions'].forEach((v) {
        subquestions!.add(Subquestions.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['description'] = description;
    if (subquestions != null) {
      data['subquestions'] = subquestions!.map((v) => v.toJson()).toList();
    }
    return data;
  }

  static List<QuizQuestionModel> listFromJson(List<dynamic>? json) {
    List<QuizQuestionModel> attendanceList = [];
    for (var each in json ?? []) {
      var eachAttendance = QuizQuestionModel.fromJson(each);
      attendanceList.add(eachAttendance);
    }

    return attendanceList;
  }
}

class Solution {
  int? id;
  String? description;
  String? image;

  Solution({this.id, this.description, this.image});

  Solution.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    description = json['description'];
    image = json['image'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['description'] = description;
    data['image'] = image;
    return data;
  }
}

class Subquestions {
  String? parentQuestion;
  String? parentQuestionImage;
  int? id;
  String? questionid;
  String? question;
  String? answerId;
  List<String>? questionImage;
  List<Options>? options;
  String? selectedAnswer;
  Solution? solution;

  Subquestions({
    required this.id,
    this.questionid,
    this.question,
    this.answerId,
    this.options,
    this.selectedAnswer,
    this.questionImage,
    this.solution,
    required this.parentQuestion,
    required this.parentQuestionImage,
  });

  Subquestions.fromJson(Map<String, dynamic> json) {
    parentQuestion = json['parentQuestion'];
    parentQuestionImage = json['parentQuestionImage'];
    id = json['id'];
    questionid = json['questionid'];
    question = json['question'];
    answerId = json['answerId'];
    questionImage = json['questionImage'];
    solution =
        json['solution'] != null ? Solution.fromJson(json['solution']) : null;
    if (json['options'] != null) {
      options = <Options>[];
      // ignore: avoid_dynamic_calls
      json['options'].forEach((v) {
        options!.add(Options.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['questionid'] = questionid;
    data['question'] = question;
    data['answerId'] = answerId;
    data['parentQuestionImage'] = parentQuestionImage;
    data['parentQuestion'] = parentQuestion;
    if (options != null) {
      data['options'] = options!.map((v) => v.toJson()).toList();
    }
    data['questionImage'] = questionImage;
    if (solution != null) {
      data['solution'] = solution!.toJson();
    }
    return data;
  }
}

class Options {
  String? optionId;
  String? optionValue;
  String? answerImage;
  Options({
    this.optionId,
    this.optionValue,
    this.answerImage,
  });

  Options.fromJson(Map<String, dynamic> json) {
    optionId = json['optionId'];
    optionValue = json['optionValue'];

    answerImage = json['answerImage'];
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['optionId'] = optionId;
    data['optionValue'] = optionValue;
    data['answerImage'] = answerImage;
    return data;
  }
}
