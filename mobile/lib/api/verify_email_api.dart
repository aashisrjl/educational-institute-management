import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class RestPasswordApi {
  final _sikaaiClient = SikaaiClient.instance;
  resetPassword(
    String email,
  ) async {
    Map signupBody = {'email': email};
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.resetPassword,
        parameter: signupBody,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
