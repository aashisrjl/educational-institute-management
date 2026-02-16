class QuizChaptersModel {
  String? message;
  List<QuizChaptersDataModel>? data;
  bool? success;

  QuizChaptersModel({this.message, this.data, this.success});

  QuizChaptersModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <QuizChaptersDataModel>[];
      json['data'].forEach((v) {
        data!.add(QuizChaptersDataModel.fromJson(v));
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

class QuizChaptersDataModel {
  int? id;
  String? chapter;
  String? chapterIcon;

  QuizChaptersDataModel({
    this.id,
    this.chapter,
    this.chapterIcon,
  });

  QuizChaptersDataModel.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    chapter = json['chapter'];
    chapterIcon = json['chapter_icon'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['chapter'] = chapter;
    data['chapter_icon'] = chapterIcon;
    return data;
  }
}
