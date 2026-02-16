class UniversitiyFacultyModel {
  String? message;
  List<UniversitiyFacultyModelData>? data;
  bool? success;

  UniversitiyFacultyModel({this.message, this.data, this.success});

  UniversitiyFacultyModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <UniversitiyFacultyModelData>[];
      json['data'].forEach((v) {
        data!.add(UniversitiyFacultyModelData.fromJson(v));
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

class UniversitiyFacultyModelData {
  int? id;
  String? name;
  String? code;
  List<Faculty>? faculty;
  int? sequenceNumber;

  UniversitiyFacultyModelData({
    this.id,
    this.name,
    this.code,
    this.faculty,
    this.sequenceNumber,
  });

  UniversitiyFacultyModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    code = json['code'];
    if (json['faculty'] != null) {
      faculty = <Faculty>[];
      json['faculty'].forEach((v) {
        faculty!.add(Faculty.fromJson(v));
      });
    }
    sequenceNumber = json['sequence_number'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['code'] = code;
    if (faculty != null) {
      data['faculty'] = faculty!.map((v) => v.toJson()).toList();
    }
    data['sequence_number'] = sequenceNumber;
    return data;
  }
}

class Faculty {
  int? id;
  String? name;
  String? code;
  String? colorCode;
  int? collegeCount;
  int? sequenceNumber;

  Faculty({
    this.id,
    this.name,
    this.code,
    this.colorCode,
    this.collegeCount,
    this.sequenceNumber,
  });

  Faculty.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    code = json['code'];
    colorCode = json['color_code'];
    collegeCount = json['college_count'];
    sequenceNumber = json['sequence_number'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['code'] = code;
    data['color_code'] = colorCode;
    data['college_count'] = collegeCount;
    data['sequence_number'] = sequenceNumber;
    return data;
  }
}
