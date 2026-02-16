class MapLocationModel {
  String? message;
  List<MapLocationData>? data;
  bool? success;

  MapLocationModel({
    this.message,
    this.data,
    this.success,
  });

  MapLocationModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    if (json['data'] != null) {
      data = <MapLocationData>[];
      json['data'].forEach((v) {
        data!.add(MapLocationData.fromJson(v));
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

class MapLocationData {
  int? id;
  String? longitude;
  String? latitude;

  MapLocationData({
    this.id,
    this.longitude,
    this.latitude,
  });

  MapLocationData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    longitude = json['longitude'];
    latitude = json['latitude'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['longitude'] = longitude;
    data['latitude'] = latitude;
    return data;
  }
}
