import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/extension/string_extebsion.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class AssessmentApi {
  final _sikaaiClient = SikaaiClient.instance;

  fetchExamQuestions(
      {required int questionSetId,
      required int sectionId,
      String? nextPageUrl}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: nextPageUrl ??
            Urls.getExamQuestionUrl(
              questionSetId: questionSetId,
              sectionId: sectionId,
            ),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data['data'].isNotEmpty) {
          return response;
        } else {
          throw "No data found";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchMockQuestions(
      {required int questionSetId,
      required int sectionId,
      String? nextPageUrl}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: nextPageUrl ??
            Urls.getMockQuestionUrl(
              questionSetId: questionSetId,
              sectionId: sectionId,
            ),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data['data'].isNotEmpty) {
          return response;
        } else {
          throw "No data found";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchExamSection(
      {required int admissionTestId, required int questionSetId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.assessmentSectionUrl.replaceMultiple({
          "admission_test_id": admissionTestId.toString(),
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
