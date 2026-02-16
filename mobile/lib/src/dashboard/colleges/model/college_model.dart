class CollegeModel {
  String? message;
  CollegeModelData? data;
  bool? success;

  CollegeModel({this.message, this.data, this.success});

  CollegeModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    data =
        json['data'] != null ? CollegeModelData.fromJson(json['data']) : null;
    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    Map<String, dynamic> data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data!.toJson();
    }
    data['success'] = success;
    return data;
  }
}

class CollegeModelData {
  int? count;
  int? pageCount;
  String? next;
  String? previous;
  List<Results>? results;

  CollegeModelData({
    this.count,
    this.pageCount,
    this.next,
    this.previous,
    this.results,
  });

  CollegeModelData.fromJson(Map<String, dynamic> json) {
    count = json['count'];
    pageCount = json['page_count'];
    next = json['next'];
    previous = json['previous'];
    if (json['results'] != null) {
      results = <Results>[];
      json['results'].forEach((v) {
        results!.add(Results.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['count'] = count;
    data['page_count'] = pageCount;
    data['next'] = next;
    data['previous'] = previous;
    if (results != null) {
      data['results'] = results!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class Results {
  int? id;
  String? collegeName;
  int? collegeId;
  int? sequenceNumber;
  String? url;
  String? address;

  Results({
    this.id,
    this.collegeName,
    this.collegeId,
    this.sequenceNumber,
    this.url,
    this.address,
  });

  Results.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    collegeName = json['college_name'];
    collegeId = json['college_id'];
    sequenceNumber = json['sequence_number'];
    url = json['url'];
    address = json['address'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['college_name'] = collegeName;
    data['college_id'] = collegeId;
    data['sequence_number'] = sequenceNumber;
    data['url'] = url;
    data['address'] = address;
    return data;
  }
}
