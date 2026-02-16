import 'dart:developer';

import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class RecaptchaRepo{

  final _sikaaiClient = SikaaiClient.instance;

  recaptcha(String token) async{

    Map body = {
      "g-recaptcha-response": token,
    };

    try{

      var response = await _sikaaiClient.request(
        requestType: RequestType.post,
        url: Urls.recaptchaUrl,
        parameter: body,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          log("Response from be   ${response.data}");
        } else {
          throw 'Server Error';
        }
      } else {
        throw 'Server Error';
      }
      return response;





    }catch (e) {
      return getCustomException(e);
    }


  }

}