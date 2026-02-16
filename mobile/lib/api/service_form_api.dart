import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ServiceFormApi {
  final SikaaiClient _sikaaiClient = SikaaiClient.instance;
  sendServiceForm(
    String phoneNumber,
    String content,
    String serviceId,
  ) async {
    Map passwordBody = {
      'phone_number': phoneNumber,
      'content': content,
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.serviceForm.replaceAll('service_id', serviceId),
        parameter: passwordBody,
      );
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
