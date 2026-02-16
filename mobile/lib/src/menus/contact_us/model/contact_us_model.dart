class ContactusModel {
  String? message;
  List<ContactusData>? data;
  bool? success;

  ContactusModel({
    this.message,
    this.data,
    this.success,
  });

  ContactusModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <ContactusData>[];
      json['data'].forEach((v) {
        data!.add(ContactusData.fromJson(v));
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

class ContactusData {
  int? id;
  String? heading;
  String? description;
  String? createdAt;

  ContactusData({this.id, this.heading, this.description, this.createdAt});

  ContactusData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    heading = json['heading'];
    description = json['description'];
    createdAt = json['created_at'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['heading'] = heading;
    data['description'] = description;
    data['created_at'] = createdAt;
    return data;
  }
}
