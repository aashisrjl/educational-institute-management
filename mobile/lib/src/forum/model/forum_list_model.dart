import 'package:sikai/utils/posted_date_time.dart';

class ForumListModel {
  String message;
  Data data;
  bool success;

  ForumListModel({
    required this.message,
    required this.data,
    required this.success,
  });

  factory ForumListModel.fromJson(Map<String, dynamic> json) => ForumListModel(
        message: json["message"],
        data: Data.fromJson(json["data"]),
        success: json["success"],
      );

  Map<String, dynamic> toJson() => {
        "message": message,
        "data": data.toJson(),
        "success": success,
      };
}

class Data {
  int count;
  int pageCount;
  String? next;
  String? previous;
  List<ForumModel> results;

  Data({
    required this.count,
    required this.pageCount,
    required this.next,
    required this.previous,
    required this.results,
  });

  factory Data.fromJson(Map<String, dynamic> json) => Data(
        count: json["count"],
        pageCount: json["page_count"],
        next: json["next"],
        previous: json["previous"],
        results: ForumModel.forumListFromJson(json["data"]["results"]),
      );

  Map<String, dynamic> toJson() => {
        "count": count,
        "page_count": pageCount,
        "next": next,
        "previous": previous,
        "results": List<dynamic>.from(results.map((x) => x.toJson())),
      };
}

class ForumModel {
  int? id;
  String? questionText;
  String? image;
  String? code;
  int? createdBy;
  String? createdAt;
  int? totalComments;
  bool? isDeleted;
  bool? isLocked;
  bool? isActive;
  String? fullName;
  String? entityType;
  int? likeCount;
  bool? hasLiked;
  int? bookmarkId;
  bool? editable;
  String? profilePicture;

  ForumModel({
    required this.id,
    required this.questionText,
    required this.image,
    required this.code,
    required this.createdBy,
    required this.createdAt,
    required this.totalComments,
    required this.isDeleted,
    required this.isLocked,
    required this.isActive,
    required this.fullName,
    required this.entityType,
    required this.likeCount,
    required this.hasLiked,
    required this.bookmarkId,
    required this.editable,
    required this.profilePicture,
  });

  factory ForumModel.fromJson(Map<String, dynamic> json) => ForumModel(
        id: json["id"],
        questionText: json["question_text"],
        image: json["image"],
        code: json["code"],
        createdBy: json["created_by"],
        createdAt: PostedDateTime().timeAgo(json["created_at"]),
        totalComments: json["total_comments"],
        isDeleted: json["is_deleted"],
        isLocked: json["is_locked"],
        isActive: json["is_active"],
        fullName: json["full_name"],
        entityType: json["entity_type"],
        likeCount: json["like_count"],
        hasLiked: json["has_liked"],
        bookmarkId: json["bookmark_id"],
        editable: json["editable"],
        profilePicture: json["profile_picture"],
      );

  Map<String, dynamic> toJson() => {
        "id": id,
        "question_text": questionText,
        "image": image,
        "code": code,
        "created_by": createdBy,
        "created_at": createdAt,
        "total_comments": totalComments,
        "is_deleted": isDeleted,
        "is_locked": isLocked,
        "is_active": isActive,
        "full_name": fullName,
        "entity_type": entityType,
        "like_count": likeCount,
        "has_liked": hasLiked,
        "bookmark_id": bookmarkId,
        "editable": editable,
        "profile_picture": profilePicture,
      };

  static List<ForumModel> forumListFromJson(Object? listJson) =>
      listJson is List
          ? List<ForumModel>.from(
              listJson.map(
                (json) => ForumModel.fromJson(json),
              ),
            )
          : [];
}


