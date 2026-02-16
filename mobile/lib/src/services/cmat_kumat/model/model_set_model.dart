class ModelSetModel {
  String? message;
  ModelSetData? data;
  bool? success;

  ModelSetModel({this.message, this.data, this.success});

  ModelSetModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    data = json['data'] != null ? ModelSetData.fromJson(json['data']) : null;
    success = json['success'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['message'] = message;
    if (this.data != null) {
      data['data'] = this.data!.toJson();
    }
    data['success'] = success;
    return data;
  }

  ModelSetModel copyWith({
    String? message,
    ModelSetData? data,
    bool? success,
  }) {
    return ModelSetModel(
      message: message ?? this.message,
      data: data ?? this.data,
      success: success ?? this.success,
    );
  }
}

class ModelSetData {
  int? count;
  int? pageCount;
  String? next;
  String? previous;
  List<Results>? results;

  ModelSetData({
    this.count,
    this.pageCount,
    this.next,
    this.previous,
    this.results,
  });
  ModelSetData copyWith({
    int? count,
    int? pageCount,
    String? next,
    String? previous,
    List<Results>? results,
  }) {
    return ModelSetData(
      count: count ?? this.count,
      pageCount: pageCount ?? this.pageCount,
      next: next ?? this.next,
      previous: previous ?? this.previous,
      results: results ?? this.results,
    );
  }

  ModelSetData.fromJson(Map<String, dynamic> json) {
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
  String? name;
  int? course;
  String? code;
  bool? isArchived;
  bool? isActive;
  String? createdAt;
  bool? isDownloaded;

  Results({
    this.id,
    this.name,
    this.course,
    this.code,
    this.isActive,
    this.createdAt,
    this.isArchived,
    this.isDownloaded = false,
  });

  Results.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    name = json['name'];
    course = json['course'];
    code = json['code'];
    isArchived = json['is_archived'];
    isActive = json['is_active'];
    createdAt = json['created_at'];
    isDownloaded = json['is_downloaded'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['name'] = name;
    data['course'] = course;
    data['code'] = code;
    data['is_active'] = isActive;
    data['created_at'] = createdAt;
    data['is_archived'] = isArchived;
    data['is_downloaded'] = isDownloaded;
    return data;
  }
}
