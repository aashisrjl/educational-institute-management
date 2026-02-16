import 'package:sikai/src/dashboard/quiz/model/question_model.dart';

class BookmarkModel {
  int? id;
  int? user;
  QuestionModel? questionDetail;

  BookmarkModel({
    this.id,
    this.user,
    this.questionDetail,
  });

  BookmarkModel.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    user = json['user'];
    if (json['question_detail'] != null) {
      questionDetail = QuestionModel.fromJson(json["question_detail"]);
    }
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['user'] = user;
    data['question_detail'] = questionDetail;
    return data;
  }

  static List<BookmarkModel> bookmarksFromJson(Object? listJson) =>
      listJson is List
          ? List<BookmarkModel>.from(
        listJson.map(
              (json) => BookmarkModel.fromJson(json),
        ),
      )
          : [];
}
