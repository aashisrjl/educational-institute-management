class ModuleModel {
  String? message;
  List<ModuleData>? data;
  bool? success;

  ModuleModel({this.message, this.data, this.success});

  ModuleModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <ModuleData>[];
      json['data'].forEach((v) {
        data!.add(ModuleData.fromJson(v));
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

class ModuleData {
  int? id;
  String? name;
  String? description;
  int? course;

  ModuleData({this.id, this.name, this.description, this.course});

  ModuleData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    description = json['description'];
    course = json['course'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['description'] = description;
    data['course'] = course;
    return data;
  }
}
