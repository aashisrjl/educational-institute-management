import '../../../utils/posted_date_time.dart';

class ForumCommentsModel {
  String message;
  List<IndividualCommentModel> data;
  bool success;

  ForumCommentsModel({
    required this.message,
    required this.data,
    required this.success,
  });

  factory ForumCommentsModel.fromJson(Map<String, dynamic> json) =>
      ForumCommentsModel(
        message: json["message"],
        data: List<IndividualCommentModel>.from(
            json["data"].map((x) => IndividualCommentModel.fromJson(x))),
        success: json["success"],
      );

  Map<String, dynamic> toJson() => {
        "message": message,
        "data": List<dynamic>.from(data.map((x) => x.toJson())),
        "success": success,
      };
}

class IndividualCommentModel {
  int? id;
  String? textContent;
  bool? isPinnedComment;
  int? createdBy;
  int? parent;
  List<IndividualCommentModel>? replies;
  String? createdAt;
  String? fullName;
  String? image;
  int? likeCount;
  bool? hasLiked;
  bool? editable;
  String? profilePicture;

  IndividualCommentModel({
    required this.id,
    required this.textContent,
    required this.isPinnedComment,
    required this.createdBy,
    required this.parent,
    required this.replies,
    required this.createdAt,
    required this.fullName,
    required this.image,
    required this.likeCount,
    required this.hasLiked,
    required this.editable,
    required this.profilePicture,
  });

  factory IndividualCommentModel.fromJson(Map<String, dynamic> json) =>
      IndividualCommentModel(
        id: json["id"],
        textContent: json["text_content"],
        isPinnedComment: json["is_pinned_comment"],
        createdBy: json["created_by"],
        parent: json["parent"],
        replies: IndividualCommentModel.forumListFromJson(json["replies"]),
        createdAt: PostedDateTime().timeAgo(json["created_at"]),
        fullName: json["full_name"],
        image: json["image"],
        likeCount: json["like_count"],
        hasLiked: json["has_liked"],
        editable: json["editable"],
        profilePicture: json["profile_picture"],
      );

  Map<String, dynamic> toJson() => {
        "id": id,
        "text_content": textContent,
        "is_pinned_comment": isPinnedComment,
        "created_by": createdBy,
        "parent": parent,
        "replies": replies == null
            ? []
            : List<dynamic>.from(replies!.map((x) => x.toJson())),
        "created_at": createdAt,
        "full_name": fullName,
        "image": image,
        "like_count": likeCount,
        "has_liked": hasLiked,
        "editable": editable,
        "profile_picture": profilePicture,
      };

  static List<IndividualCommentModel> forumListFromJson(Object? listJson) =>
      listJson is List
          ? List<IndividualCommentModel>.from(
              listJson.map(
                (json) => IndividualCommentModel.fromJson(json),
              ),
            )
          : [];
}
