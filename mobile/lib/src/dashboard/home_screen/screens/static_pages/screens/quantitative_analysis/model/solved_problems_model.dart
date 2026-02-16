class SolvedProblemsModel {
  int? id;
  List<SolvedProblemsModelData>? data;

  SolvedProblemsModel({this.id, this.data});

  SolvedProblemsModel.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    if (json['data'] != null) {
      data = <SolvedProblemsModelData>[];
      json['data'].forEach((v) {
        data!.add(SolvedProblemsModelData.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class SolvedProblemsModelData {
  int? id;
  String? title;
  List<ProblemList>? problemList;

  SolvedProblemsModelData({this.id, this.title, this.problemList});

  SolvedProblemsModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    if (json['problem_list'] != null) {
      problemList = <ProblemList>[];
      json['problem_list'].forEach((v) {
        problemList!.add(ProblemList.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    if (problemList != null) {
      data['problem_list'] = problemList!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class ProblemList {
  int? id;
  int? type;
  String? question;
  String? questionImage;
  List<Options>? options;
  String? solutionImage;
  String? solution;

  ProblemList({
    this.id,
    this.type,
    this.question,
    this.questionImage,
    this.options,
    this.solutionImage,
    this.solution,
  });

  ProblemList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    type = json['type'];
    question = json['question'];
    questionImage = json['question_image'];
    if (json['options'] != null) {
      options = <Options>[];
      json['options'].forEach((v) {
        options!.add(Options.fromJson(v));
      });
    }
    solutionImage = json['solution_image'];
    solution = json['solution'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['type'] = type;
    data['question'] = question;
    data['question_image'] = questionImage;
    if (options != null) {
      data['options'] = options!.map((v) => v.toJson()).toList();
    }
    data['solution_image'] = solutionImage;
    data['solution'] = solution;
    return data;
  }
}

class Options {
  int? id;
  String? optionText;
  String? optionImage;

  Options({this.id, this.optionText, this.optionImage});

  Options.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    optionText = json['option_text'];
    optionImage = json['option_image'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['option_text'] = optionText;
    data['option_image'] = optionImage;
    return data;
  }
}
