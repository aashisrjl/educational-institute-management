import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class FeedbackApi {
  final _sikaaiClient = SikaaiClient.instance;
  postFeedback(String content) async {
    Map feedback = {
      'content': content,
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.postFeedback,
        parameter: feedback,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  getMyFeedback() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.myFeedbacks,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
