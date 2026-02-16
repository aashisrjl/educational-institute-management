class ForumModel {
  String? message;
  ForumData? data;
  bool? success;

  ForumModel({this.message, this.data, this.success});

  ForumModel.fromJson(Map<String, dynamic> json) {
    message = json['message'];
    data = json['data'] != null ? ForumData.fromJson(json['data']) : null;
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
}

class ForumData {
  int? count;
  int? pageCount;
  String? next;
  String? previous;
  List<ForumResults>? results;

  ForumData({
    this.count,
    this.pageCount,
    this.next,
    this.previous,
    this.results,
  });

  ForumData.fromJson(Map<String, dynamic> json) {
    count = json['count'];
    pageCount = json['page_count'];
    next = json['next'];
    previous = json['previous'];
    if (json['results'] != null) {
      results = <ForumResults>[];
      json['results'].forEach((v) {
        results!.add(ForumResults.fromJson(v));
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

class ForumResults {
  int? id;
  String? questionText;
  String? questionImage;
  String? code;
  int? createdBy;
  String? createdAt;
  int? totalComments;
  bool? isAdminComment;
  bool? isDeleted;
  bool? isLocked;
  bool? isActive;
  String? fullName;
  String? profilePicture;

  ForumResults({
    this.id,
    this.questionText,
    this.questionImage,
    this.code,
    this.createdBy,
    this.createdAt,
    this.totalComments,
    this.isAdminComment,
    this.isDeleted,
    this.isLocked,
    this.isActive,
    this.fullName,
    this.profilePicture,
  });

  ForumResults.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    questionText = json['question_text'];
    questionImage = json['question_image'];
    code = json['code'];
    createdBy = json['created_by'];
    createdAt = json['created_at'];
    totalComments = json['total_comments'];
    isAdminComment = json['is_admin_comment'];
    isDeleted = json['is_deleted'];
    isLocked = json['is_locked'];
    isActive = json['is_active'];
    fullName = json['full_name'];
    profilePicture = json['profile_picture'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['question_text'] = questionText;
    data['question_image'] = questionImage;
    data['code'] = code;
    data['created_by'] = createdBy;
    data['created_at'] = createdAt;
    data['total_comments'] = totalComments;
    data['is_admin_comment'] = isAdminComment;
    data['is_deleted'] = isDeleted;
    data['is_locked'] = isLocked;
    data['is_active'] = isActive;
    data['full_name'] = fullName;
    data['profile_picture'] = profilePicture;
    return data;
  }
}
