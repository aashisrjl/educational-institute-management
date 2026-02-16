import 'package:sikai/src/dashboard/exams/model/exam_model.dart';

class ExamAttemptModel {
  int? id;
  ExamData? examDetails;
  UserDetails? userDetails;
  String? submissionTime;
  String? createdAt;

  ExamAttemptModel(
      {this.id,
      this.examDetails,
      this.userDetails,
      this.submissionTime,
      this.createdAt});

  ExamAttemptModel.fromJson(Map<String, dynamic> json) {
    if (json['id'] != null) {
      id = json['id'];
    } else if (json["exam_attempt_id"] != null) {
      id = json["exam_attempt_id"];
    }

    examDetails = json['exam_details'] != null
        ? ExamData.fromJson(json['exam_details'])
        : null;
    userDetails = json['user_details'] != null
        ? UserDetails.fromJson(json['user_details'])
        : null;
    submissionTime = json['submission_time'];
    createdAt = json['created_at'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    if (examDetails != null) {
      data['exam_details'] = examDetails!.toJson();
    }
    if (userDetails != null) {
      data['user_details'] = userDetails!.toJson();
    }
    data['submission_time'] = submissionTime;
    data['created_at'] = createdAt;
    return data;
  }
}

class UserDetails {
  String? email;

  UserDetails({this.email});

  UserDetails.fromJson(Map<String, dynamic> json) {
    email = json['email'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['email'] = email;
    return data;
  }
}
