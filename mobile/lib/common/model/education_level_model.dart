class EducationLevelModel {
  String? message;
  List<EducationLevelData>? data;
  bool? success;

  EducationLevelModel({this.message, this.data, this.success});

  EducationLevelModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <EducationLevelData>[];
      json['data'].forEach((v) {
        data!.add(EducationLevelData.fromJson(v));
      });
    }
    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    data['success'] = success;
    return data;
  }
}

class EducationLevelData {
  int? id;
  String? name;

  EducationLevelData({this.id, this.name});

  EducationLevelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    return data;
  }
}
