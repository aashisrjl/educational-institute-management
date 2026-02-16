class SubjectModel {
  String? message;
  List<SubjectData>? data;
  bool? success;

  SubjectModel({this.message, this.data, this.success});

  SubjectModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <SubjectData>[];
      json['data'].forEach((v) {
        data!.add(SubjectData.fromJson(v));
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

class SubjectData {
  int? id;
  String? name;
  String? description;
  int? course;
  int? totalQuestions;
  bool? isActive;
  String? createdAt;
  String? code;

  SubjectData({
    this.id,
    this.name,
    this.description,
    this.course,
    this.totalQuestions,
    this.isActive,
    this.createdAt,
  });

  SubjectData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    description = json['description'];
    course = json['course'];
    totalQuestions = json['total_questions'];
    isActive = json['is_active'];
    createdAt = json['created_at'];
    code = json['code'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['description'] = description;
    data['course'] = course;
    data['total_questions'] = totalQuestions;
    data['is_active'] = isActive;
    data['created_at'] = createdAt;
    data['code'] = code;
    return data;
  }
}
