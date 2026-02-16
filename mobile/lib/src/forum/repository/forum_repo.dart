import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:sikai/common/enums.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

import '../../../common/urls.dart';

class ForumRepo {
  final _sikaaiClient = SikaaiClient.instance;

  updateForum(
      {String? imageName,
      required String questionText,
      required int forumId,
      String? image}) async {
    try {
      String? base64Image;
      String? fileType;
      Map body = {
        "question_text": questionText,
      };
      if (image != null) {
        File file = File(image);
        fileType = image.split('.').toList().last;
        Uint8List imageBytes = await file.readAsBytes();
        base64Image = base64Encode(imageBytes);

        Map imageMap = {
          "base_64_image": "data:image/$fileType;base64,$base64Image",
          "image_name": imageName,
        };
        body.addAll(imageMap);
      }

      var response = await _sikaaiClient.request(
          parameter: body,
          requestType: RequestType.patchWithToken,
          url: Urls.updateForum.replaceAll("forum_id", "$forumId"));
      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  deleteForum({
    required int forumId,
  }) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.deleteWithToken,
        url: Urls.deleteForum.replaceAll("id", "$forumId"),
      );
      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          if (response.data["errors"][0]["message"] != null) {
            throw response.data["errors"][0]["message"];
          } else {
            throw "Server Error";
          }
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  addNewForum(
      {String? imageName, required String questionText, String? image}) async {
    try {
      String? base64Image;
      String? fileType;
      Map body = {
        "question_text": questionText,
      };
      if (image != null) {
        File file = File(image);
        fileType = image.split('.').toList().last;
        Uint8List imageBytes = await file.readAsBytes();
        base64Image = base64Encode(imageBytes);

        Map imageMap = {
          "base_64_image": "data:image/$fileType;base64,$base64Image",
          "image_name": imageName,
        };
        body.addAll(imageMap);
      }

      var response = await _sikaaiClient.request(
          parameter: body,
          requestType: RequestType.postWithToken,
          url: Urls.addNewForum);
      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  reportForum(
      {required int entityId,
      required String entityType,
      required String reportType}) async {
    try {
      Map body = {
        "report_type": reportType,
        "entity_id": entityId,
        "entity_type": entityType,
      };
      var response = await _sikaaiClient.request(
          parameter: body,
          requestType: RequestType.postWithToken,
          url: Urls.reportForum);
      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          if (response.data["errors"][0]["message"] != null) {
            throw response.data["errors"][0]["message"];
          } else {
            throw "Server Error";
          }
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  addToMyDoubts({required int entityId, required String entityType}) async {
    try {
      Map body = {
        "entity_id": entityId,
        "entity_type": entityType,
      };
      var response = await _sikaaiClient.request(
          parameter: body,
          requestType: RequestType.postWithToken,
          url: Urls.addToBookMark);
      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  likeForumOrComment(
      {required int entityId, required String entityType}) async {
    try {
      Map body = {
        "entity_id": entityId,
        "entity_type": entityType,
      };
      var response = await _sikaaiClient.request(
          parameter: body,
          requestType: RequestType.postWithToken,
          url: Urls.likeForumOrComment);
      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchAllForumList({String? nextPageUrl}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: nextPageUrl ?? Urls.fetchForumList,
      );

      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data['success'] && response.data['data'] != null) {
          return response;
        } else {
          throw response.data?['message'] ?? "Unable to fetch forum";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchForumComment({required int forumId}) async {
    try {
      var response = await _sikaaiClient.request(
          requestType: RequestType.getWithToken,
          url: Urls.fetchForumCommentsList
              .replaceAll('individualForumId', "$forumId"));

      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  writeCommentOfAForum({
    required int forumId,
    String? replyComment,
    String? image,
    required int createdBy,
    int? parent,
    bool? isPinnedComment,
    String? imageName,
  }) async {
    try {
      String? base64Image;
      String? fileType;

      if (image != null) {
        File file = File(image);

        fileType = image.split('.').toList().last;

        Uint8List imageBytes = await file.readAsBytes();
        base64Image = base64Encode(imageBytes);
      }
      Map body = {
        "text_content": replyComment,
        "is_pinned_comment": isPinnedComment ?? true,
        "createdBy": createdBy,
        "parent": parent,
      };
      Map imageMapping = {
        "base64_image": "data:image/$fileType;base64,$base64Image",
        "image_name": imageName
      };

      if (image != null) {
        body.addAll(imageMapping);
      }
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        parameter: body,
        url: Urls.fetchForumCommentsList
            .replaceAll('individualForumId', "$forumId"),
      );

      if (response.statusCode! >= 200 && response.statusCode! <= 300) {
        if (response.data["success"] && response.data["data"] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw response.data["message"];
      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
