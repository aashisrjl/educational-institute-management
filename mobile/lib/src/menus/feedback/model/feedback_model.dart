class FeedbackModel {
  String? message;
  List<FeedbackModelData>? data;
  bool? success;

  FeedbackModel({this.message, this.data, this.success});

  FeedbackModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <FeedbackModelData>[];
      json['data'].forEach((v) {
        data!.add(FeedbackModelData.fromJson(v));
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

class FeedbackModelData {
  int? id;
  int? user;
  String? content;
  String? createdAt;

  FeedbackModelData({this.id, this.user, this.content, this.createdAt});

  FeedbackModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    user = json['user'];
    content = json['content'];
    createdAt = json['created_at'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['user'] = user;
    data['content'] = content;
    data['created_at'] = createdAt;
    return data;
  }
}
