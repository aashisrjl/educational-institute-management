import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class AppVersionApi {
  final _sikaaiClient = SikaaiClient.instance;
  getAppVersion(
      {required String currentVersion, required String platform}) async {
    try {
      var response = await _sikaaiClient.request(
        queryParameters: {
          "current_version": currentVersion,
          "platform": platform
        },
        requestType: RequestType.get,
        url: Urls.appUpdateApi,
      );

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
