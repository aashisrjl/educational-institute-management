class AboutUsModel {
  String? message;
  List<AboutUsData>? data;
  bool? success;

  AboutUsModel({this.message, this.data, this.success});

  AboutUsModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <AboutUsData>[];
      json['data'].forEach((v) {
        data!.add(AboutUsData.fromJson(v));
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

class AboutUsData {
  int? id;
  String? heading;
  String? subHeading;
  String? description;
  String? createdAt;

  AboutUsData({
    this.id,
    this.heading,
    this.subHeading,
    this.description,
    this.createdAt,
  });

  AboutUsData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    heading = json['heading'];
    subHeading = json['sub_heading'];
    description = json['description'];
    createdAt = json['created_at'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['heading'] = heading;
    data['sub_heading'] = subHeading;
    data['description'] = description;
    data['created_at'] = createdAt;
    return data;
  }
}
