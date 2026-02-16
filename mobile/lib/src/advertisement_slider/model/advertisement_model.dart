class AdvertisementModel {
  String? message;
  List<AdvertisementData>? data;
  bool? success;

  AdvertisementModel({this.message, this.data, this.success});

  AdvertisementModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <AdvertisementData>[];
      json['data'].forEach((v) {
        data!.add(AdvertisementData.fromJson(v));
      });
    }
    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    data['success'] = success;
    return data;
  }
}

class AdvertisementData {
  int? id;
  String? name;
  String? adType;
  String? description;
  String? banner;
  String? adLink;
  bool? displayStatus;
  List<int>? page;

  AdvertisementData({
    this.id,
    this.name,
    this.adType,
    this.description,
    this.banner,
    this.adLink,
    this.displayStatus,
    this.page,
  });

  AdvertisementData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    adType = json['ad_type'];
    description = json['description'];
    banner = json['banner'];
    adLink = json['ad_link'];
    displayStatus = json['display_status'];
    page = json['page'].cast<int>();
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['ad_type'] = adType;
    data['description'] = description;
    data['banner'] = banner;
    data['ad_link'] = adLink;
    data['display_status'] = displayStatus;
    data['page'] = page;
    return data;
  }
}
