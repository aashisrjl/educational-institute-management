class ModelQuestionSetModel {
  String? message;
  List<ModelQuestionSetData>? data;
  bool? success;

  ModelQuestionSetModel({this.message, this.data, this.success});

  ModelQuestionSetModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <ModelQuestionSetData>[];
      json['data'].forEach((v) {
        data!.add(ModelQuestionSetData.fromJson(v));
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

class ModelQuestionSetData {
  int? id;
  String? name;
  int? course;
  String? code;
  List<SubjectQuestionSets>? subjectQuestionSets;
  String? createdAt;
  bool? isArchived;
  bool? isActive;

  ModelQuestionSetData({
    this.id,
    this.name,
    this.course,
    this.code,
    this.subjectQuestionSets,
    this.createdAt,
    this.isArchived,
    this.isActive,
  });

  ModelQuestionSetData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    course = json['course'];
    code = json['code'];
    if (json['subject_question_sets'] != null) {
      subjectQuestionSets = <SubjectQuestionSets>[];
      json['subject_question_sets'].forEach((v) {
        subjectQuestionSets!.add(SubjectQuestionSets.fromJson(v));
      });
    }
    createdAt = json['created_at'];
    isArchived = json['is_archived'];
    isActive = json['is_active'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['course'] = course;
    data['code'] = code;
    if (subjectQuestionSets != null) {
      data['subject_question_sets'] =
          subjectQuestionSets!.map((v) => v.toJson()).toList();
    }
    data['created_at'] = createdAt;
    data['is_archived'] = isArchived;
    data['is_active'] = isActive;
    return data;
  }
}

class SubjectQuestionSets {
  int? id;
  int? subject;
  String? name;
  List<Question>? question;
  bool? isActive;
  String? createdAt;

  SubjectQuestionSets({
    this.id,
    this.subject,
    this.name,
    this.question,
    this.isActive,
    this.createdAt,
  });

  SubjectQuestionSets.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    subject = json['subject'];
    name = json['name'];
    if (json['question'] != null) {
      question = <Question>[];
      json['question'].forEach((v) {
        question!.add(Question.fromJson(v));
      });
    }
    isActive = json['is_active'];
    createdAt = json['created_at'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['subject'] = subject;
    data['name'] = name;
    if (question != null) {
      data['question'] = question!.map((v) => v.toJson()).toList();
    }
    data['is_active'] = isActive;
    data['created_at'] = createdAt;
    return data;
  }
}

class Question {
  int? id;
  Parent? parent;
  String? questionText;
  String? questionImage;
  int? subject;
  List<Options>? options;
  Solution? solution;
  int? selectedValue;

  Question({
    this.id,
    this.parent,
    this.questionText,
    this.questionImage,
    this.subject,
    this.options,
    this.solution,
    this.selectedValue,
  });

  Question.fromJson(Map<String, dynamic> json) {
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
