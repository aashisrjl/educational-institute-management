class QuizModel {
  String? message;
  List<QuizModelData>? data;
  bool? success;

  QuizModel({this.message, this.data, this.success});

  QuizModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <QuizModelData>[];
      json['data'].forEach((v) {
        data!.add(QuizModelData.fromJson(v));
      });
    }
    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    data['success'] = success;
    return data;
  }
}

class QuizModelData {
  int? id;
  Parent? parent;
  String? questionText;
  String? questionImage;
  int? subject;
  List<Options>? options;
  Solution? solution;

  QuizModelData({
    this.id,
    this.parent,
    this.questionText,
    this.questionImage,
    this.subject,
    this.options,
    this.solution,
  });

  QuizModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    parent = json['parent'] != null ? Parent.fromJson(json['parent']) : null;
    questionText = json['question_text'];
    questionImage = json['question_image'];
    subject = json['subject'];
    if (json['options'] != null) {
      options = <Options>[];
      json['options'].forEach((v) {
        options!.add(Options.fromJson(v));
      });
    }
    solution =
        json['solution'] != null ? Solution.fromJson(json['solution']) : null;
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    if (parent != null) {
      data['parent'] = parent!.toJson();
    }
    data['question_text'] = questionText;
    data['question_image'] = questionImage;
    data['subject'] = subject;
    if (options != null) {
      data['options'] = options!.map((v) => v.toJson()).toList();
    }
    if (solution != null) {
      data['solution'] = solution!.toJson();
    }
    return data;
  }
}

class Parent {
  int? id;
  String? parentContent;

  Parent({this.id, this.parentContent});

  Parent.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    parentContent = json['parent_content'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['parent_content'] = parentContent;
    return data;
  }
}

class Options {
  int? id;
  String? answerText;
  String? answerImage;
  bool? isCorrect;

  Options({this.id, this.answerText, this.answerImage, this.isCorrect});

  Options.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    answerText = json['answer_text'];
    answerImage = json['answer_image'];
    isCorrect = json['is_correct'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['answer_text'] = answerText;
    data['answer_image'] = answerImage;
    data['is_correct'] = isCorrect;
    return data;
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
