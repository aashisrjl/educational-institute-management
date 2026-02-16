import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ForumQuestionApi {
  final _sikaaiClient = SikaaiClient.instance;
  forumQuestionApi(
    String questionText,
  ) async {
    Map questionBody = {
      'title': 'No Title',
      'tags': [],
      'question_text': questionText,
      // 'question_image': 'string'
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: '${Urls.forum}/',
        parameter: questionBody,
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
