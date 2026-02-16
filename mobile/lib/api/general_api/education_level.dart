import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class EducationLevelApi {
  final _sikaaiClient = SikaaiClient.instance;

  getEducationLevel() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.get,
        url: Urls.educationLevel,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data['data'].isNotEmpty) {
          return response;
        } else {
          throw "No Data to Show";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
