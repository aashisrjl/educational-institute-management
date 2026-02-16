import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class RefreshTokenApi {
  final _sikaaiClient = SikaaiClient.instance;
  refreshTokenApi() async {
    Map refreshBody = {
      'refresh': SikaaiClient.refresh,
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.refreshToken,
        parameter: refreshBody,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          SikaaiClient.token = response.data['data']['access'];
          // SikaaiClient.token = response.data['data'][0]['refresh'];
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
