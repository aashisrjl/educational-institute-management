class CourseModel {
  String? message;
  List<CourseData>? data;
  bool? success;

  CourseModel({this.message, this.data, this.success});

  CourseModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <CourseData>[];
      json['data'].forEach((v) {
        data!.add(CourseData.fromJson(v));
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

class CourseData {
  int? id;
  String? name;
  String? description;
  int? service;
  CourseInfo? courseInfo;
  bool? isActive;
  String? createdAt;
  bool? isDownloaded;
  String? code;
  String? thumbnail;

  CourseData({
    this.id,
    this.name,
    this.description,
    this.service,
    this.courseInfo,
    this.isActive,
    this.createdAt,
    this.isDownloaded = false,
    this.code,
    this.thumbnail,
  });

  CourseData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    description = json['description'];
    service = json['service'];
    courseInfo = json['course_info'] != null
        ? CourseInfo.fromJson(json['course_info'])
        : null;
    isActive = json['is_active'];
    createdAt = json['created_at'];
    code = json['code'];
    thumbnail = json['thumbnail'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['description'] = description;
    data['service'] = service;
    if (courseInfo != null) {
      data['course_info'] = courseInfo!.toJson();
    }
    data['is_active'] = isActive;
    data['created_at'] = createdAt;
    data['code'] = code;
    data['thumbnail'] = thumbnail;
    return data;
  }
}

class CourseInfo {
  String? deductionMark;
  String? timeLimit;
  int? totalQuestions;
  int? timeLimitInSeconds;
  CourseInfo({this.deductionMark, this.timeLimit, this.totalQuestions});

  CourseInfo.fromJson(Map<String, dynamic> json) {
    deductionMark = json['deduction_mark'];
    timeLimit = json['time_limit'];
    timeLimitInSeconds = json['time_limit_in_seconds'];
    totalQuestions = json['total_questions'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['deduction_mark'] = deductionMark;
    data['time_limit'] = timeLimit;
    data['total_questions'] = totalQuestions;
    data['time_limit_in_seconds'] = timeLimitInSeconds;
    return data;
  }
}
