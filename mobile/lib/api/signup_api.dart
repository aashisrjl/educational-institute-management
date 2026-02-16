import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/auth/signup/model/signup_form_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class SignupApi {
  final _sikaaiClient = SikaaiClient.instance;
  signup(
    SignupFormModel signupFormModel,
  ) async {
    Map signupBody = signupFormModel.toJson();
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.registration,
        parameter: signupBody,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
  
}
