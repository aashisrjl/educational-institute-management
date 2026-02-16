class AboutUsMediaModel {
  String? message;
  List<AboutUsMediaData>? data;
  bool? success;

  AboutUsMediaModel({this.message, this.data, this.success});

  AboutUsMediaModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <AboutUsMediaData>[];
      json['data'].forEach((v) {
        data!.add(AboutUsMediaData.fromJson(v));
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

class AboutUsMediaData {
  int? id;
  String? heading;
  String? description;
  String? video;
  String? createdAt;

  AboutUsMediaData({
    this.id,
    this.heading,
    this.description,
    this.video,
    this.createdAt,
  });

  AboutUsMediaData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    heading = json['heading'];
    description = json['description'];
    video = json['video'];
    createdAt = json['created_at'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['heading'] = heading;
    data['description'] = description;
    data['video'] = video;
    data['created_at'] = createdAt;
    return data;
  }
}
