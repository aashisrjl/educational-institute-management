import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ResendVerificationEmailApi {
  final _sikaaiClient = SikaaiClient.instance;

  resendVerificationEmail(
    String email,
  ) async {
    Map verificationEmailBody = {
      'email': email,
    };

    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.sendVerficationEmail,
        parameter: verificationEmailBody,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
