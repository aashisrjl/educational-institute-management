// class CommentSectionModel {
//   String? message;
//   List<CommentSectionData>? data;
//   bool? success;
//
//   CommentSectionModel({this.message, this.data, this.success});
//
//   CommentSectionModel.fromJson(Map<String, dynamic> json) {
//     message = json['message'];
//     if (json['data'] != null) {
//       data = <CommentSectionData>[];
//       json['data'].forEach((v) {
//         data!.add(CommentSectionData.fromJson(v));
//       });
//     }
//     success = json['success'];
//   }
//
//   Map<String, dynamic> toJson() {
//     var data = <String, dynamic>{};
//     data['message'] = message;
//     if (this.data != null) {
//       data['data'] = this.data!.map((v) => v.toJson()).toList();
//     }
//     data['success'] = success;
//     return data;
//   }
// }
//
// class CommentSectionData {
//   int? id;
//   String? textContent;
//   String? imageContent;
//   bool? isPinnedComment;
//   int? createdBy;
//   String? createdAt;
//   bool? isAdmin;
//
//   CommentSectionData({
//     this.id,
//     this.textContent,
//     this.imageContent,
//     this.isPinnedComment,
//     this.createdBy,
//     this.createdAt,
//     this.isAdmin,
//   });
//
//   CommentSectionData.fromJson(Map<String, dynamic> json) {
//     id = json['id'];
//     textContent = json['text_content'];
//     imageContent = json['image_content'];
//     isPinnedComment = json['is_pinned_comment'];
//     createdBy = json['created_by'];
//     createdAt = json['created_at'];
//     isAdmin = json['is_admin'];
//   }
//
//   Map<String, dynamic> toJson() {
//     var data = <String, dynamic>{};
//     data['id'] = id;
//     data['text_content'] = textContent;
//     data['image_content'] = imageContent;
//     data['is_pinned_comment'] = isPinnedComment;
//     data['created_by'] = createdBy;
//     data['created_at'] = createdAt;
//     data['is_admin'] = isAdmin;
//     return data;
//   }
// }
