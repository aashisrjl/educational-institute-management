import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class LoginApi {
  final _sikaaiClient = SikaaiClient.instance;
  login(String email, String password) async {
    Map loginBody = {
      'email': email,
      'password': password,
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.login,
        parameter: loginBody,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          SikaaiClient.token = response.data['data']['access'];
          SikaaiClient.refresh = response.data['data']['refresh'];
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


  refresh(String refreshToken) async {
    Map loginBody = {
      "refresh": refreshToken
    };
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.login,
        parameter: loginBody,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          SikaaiClient.token = response.data['data']['access'];
          SikaaiClient.refresh = response.data['data']['refresh'];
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
