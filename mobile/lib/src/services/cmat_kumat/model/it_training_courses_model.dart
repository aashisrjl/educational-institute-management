class ITTrainingCoursesModel {
  String? message;
  List<ITTrainingCoursesModelData>? data;
  bool? success;

  ITTrainingCoursesModel({this.message, this.data, this.success});

  ITTrainingCoursesModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <ITTrainingCoursesModelData>[];
      json['data'].forEach((v) {
        data!.add(ITTrainingCoursesModelData.fromJson(v));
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

class ITTrainingCoursesModelData {
  int? id;
  String? name;
  String? code;
  String? description;
  int? service;
  String? courseLink;
  bool? isActive;
  String? createdAt;

  ITTrainingCoursesModelData({
    this.id,
    this.name,
    this.code,
    this.description,
    this.service,
    this.courseLink,
    this.isActive,
    this.createdAt,
  });

  ITTrainingCoursesModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    code = json['code'];
    description = json['description'];
    service = json['service'];
    courseLink = json['course_link'];
    isActive = json['is_active'];
    createdAt = json['created_at'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['code'] = code;
    data['description'] = description;
    data['service'] = service;
    data['course_link'] = courseLink;
    data['is_active'] = isActive;
    data['created_at'] = createdAt;
    return data;
  }
}
