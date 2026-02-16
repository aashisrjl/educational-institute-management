import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ForumCommentApi {
  final _sikaaiClient = SikaaiClient.instance;

  postCommentApi(
    String id,
    String textContent,
  ) async {
    Map commentBody = {
      'text_content': textContent,
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: '${Urls.comments.replaceFirst('id', id)}/',
        parameter: commentBody,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
        } else {
          throw 'Server Error';
        }
      } else {
        throw 'Server Error';
      }
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  patchForum(
    String id,
    String questionText,
    String createdBy,
  ) async {
    Map editBody = {
      'created_by': createdBy,
      'title': 'No title',
      'tags': [],
      'question_text': questionText,
      'question_image': null,
      'is_deleted': false,
      'is_locked': false,
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.patchWithToken,
        url: Urls.forumById.replaceFirst('id', id),
        parameter: editBody,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
        } else {
          throw 'Server Error';
        }
      } else {
        throw 'Server Error';
      }
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
