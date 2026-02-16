import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/extension/string_extebsion.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ResultsApi {
  final _sikaaiClient = SikaaiClient.instance;
  fetchResults([String? query]) async {
    try {
      Map<String, dynamic> queryParameters = {};

      if (query != null) {
        queryParameters['name'] = query;
      }

      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.resultsUrl,
        queryParameters: query != null ? queryParameters : null,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['success'] &&
            response.data['data']['exam_result'].isNotEmpty) {
          return response;
        } else {
          throw "No data to show";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchResultDetails({required int resultId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.resultDetailsUrl.replaceAll("result_id", resultId.toString()),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['success'] && response.data['data'] != null) {
          return response;
        } else {
          throw "No data to show";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchResultPreview({required int examId, required int questionSetId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.resultPreviewUrl.replaceMultiple({
          "exam_id": examId.toString(),
          "question_set_id": questionSetId.toString()
        }),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data['data'].isNotEmpty) {
          return response;
        } else {
          throw "No data to show";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
