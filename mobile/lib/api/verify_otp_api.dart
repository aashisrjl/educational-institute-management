import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class VerifyOtpApi {
  final _sikaaiClient = SikaaiClient.instance;

  verifyOtp(
    String otp,
    String email,
  ) async {
    Map passwordBody = {
      'email': email,
      'otp': otp,
    };

    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.verifyOTPApi,
        parameter: passwordBody,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  resendOtp(String email) async {
    try {
      Map body = {"email": email};
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.resendOtp,
        parameter: body,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
