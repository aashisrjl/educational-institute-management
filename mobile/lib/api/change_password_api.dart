import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ChangePasswordApi {
  final _sikaaiClient = SikaaiClient.instance;
  changePasswordApi(
    String oldPassword,
    String newPassword,
    String confirmPassword,
  ) async {
    Map passwordBody = {
      'old_password': oldPassword,
      'new_password': newPassword,
      'confirm_new_password': confirmPassword,
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.changePassword,
        parameter: passwordBody,
      );

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  resetPasswordApi(
    String otp,
    String email,
    String oldPassword,
    String newPassword,
    String confirmPassword,
  ) async {
    Map passwordBody = {
      'new_password': newPassword,
      'confirm_new_password': confirmPassword,
      'email': email,
      'otp': otp,
    };

    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.resetForgotPasswirdApi,
        parameter: passwordBody,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
