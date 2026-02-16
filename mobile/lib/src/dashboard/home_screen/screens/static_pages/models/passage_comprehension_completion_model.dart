class PassageComprehensionCompletionModel {
  bool? success;
  int? id;
  List<PassageComprehensionCompletionDataModel>? data;

  PassageComprehensionCompletionModel({this.success, this.id, this.data});

  PassageComprehensionCompletionModel.fromJson(
    Map<String, dynamic> json,
  ) {
    success = json['success'];
    id = json['id'];
    if (json['data'] != null) {
      data = <PassageComprehensionCompletionDataModel>[];
      json['data'].forEach((v) {
        data!.add(PassageComprehensionCompletionDataModel.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['success'] = success;
    data['id'] = id;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class PassageComprehensionCompletionDataModel {
  String? description;
  List<PassageList>? passageList;

  PassageComprehensionCompletionDataModel({this.description, this.passageList});

  PassageComprehensionCompletionDataModel.fromJson(Map<String, dynamic> json) {
    description = json['description'];
    if (json['passage_list'] != null) {
      passageList = <PassageList>[];
      json['passage_list'].forEach((v) {
        passageList!.add(PassageList.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['description'] = description;
    if (passageList != null) {
      data['passage_list'] = passageList!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class PassageList {
  int? id;
  String? passage;
  String? description;
  List<Questions>? questions;

  PassageList({this.id, this.passage, this.description, this.questions});

  PassageList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    passage = json['passage'];
    description = json['description'];
    if (json['questions'] != null) {
      questions = <Questions>[];
      json['questions'].forEach((v) {
        questions!.add(Questions.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['passage'] = passage;
    data['description'] = description;
    if (questions != null) {
      data['questions'] = questions!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Questions {
  int? id;
  String? title;
  int? answerId;
  String? explanation;
  List<Options>? options;

  Questions({
    this.id,
    this.title,
    this.answerId,
    this.explanation,
    this.options,
  });

  Questions.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    answerId = json['answer_id'];
    explanation = json['explanation'];
    if (json['options'] != null) {
      options = <Options>[];
      json['options'].forEach((v) {
        options!.add(Options.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    data['answer_id'] = answerId;
    data['explanation'] = explanation;
    if (options != null) {
      data['options'] = options!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Options {
  int? id;
  String? optionText;

  Options({this.id, this.optionText});

  Options.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    optionText = json['option_text'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['option_text'] = optionText;
    return data;
  }
}
