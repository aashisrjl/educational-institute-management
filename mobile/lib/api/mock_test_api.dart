import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class MockTestApi {
  final _sikaaiClient = SikaaiClient.instance;

  fetchMockTestByEL([String? query]) async {
    try {
      Map<String, dynamic> queryParameters = {};

      if (query != null) {
        queryParameters['name'] = query;
      }

      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.mockTestByEL,
        queryParameters: query != null ? queryParameters : null,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data["data"] != null && response.data['data'].isNotEmpty) {
          return response;
        } else {
          throw "No Data to show";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
