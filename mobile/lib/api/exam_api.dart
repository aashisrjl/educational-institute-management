import 'dart:convert';
import 'dart:developer';

import 'package:flutter/material.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/src/dashboard/exams/model/exam_type_enum.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ExamApi {
  final _sikaaiClient = SikaaiClient.instance;

  fetchExamByEducationLevel(
    ExamType examType, [
    DateTimeRange? dateRange,
  ]) async {
    try {
      Map<String, dynamic> queryParameters = {};

      queryParameters['exam_type'] = examType == ExamType.online?"on":"ph";

      if (dateRange != null) {
        queryParameters['end_date'] = dateRange.end.yyyymmdd();
        queryParameters['start_date'] = dateRange.start.yyyymmdd();
      }

      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.examsByEducationLevelUrl,
        queryParameters: queryParameters,
      );
      log(json.encode(response.data));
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

  fetchUpcomingExams() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.upcommingExam,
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

  applyForExam({required int examId, required int userId}) async {
    try {
      Map body = {"user": userId, "exam": examId, "is_approved": 'pe'};

      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.applyExam,
        parameter: body,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  reapplyExam(
      {required int examId,
      required int userId,
      required int examRequestId}) async {
    try {
      Map body = {
        "user": userId,
        "exam": examId,
        "is_approved": 'pe',
        "is_active": true
      };

      var response = await _sikaaiClient.request(
        requestType: RequestType.patchWithToken,
        url: Urls.cancelExamRequest
            .replaceAll("exam_request_id", examRequestId.toString()),
        parameter: body,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  cancelExamRequest({required int examRequestId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.deleteWithToken,
        url: Urls.cancelExamRequest
            .replaceAll("exam_request_id", examRequestId.toString()),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  saveExamQuestionAttempt({
    required int examId,
    required int userId,
    required int questionId,
    required int answerOptionId,
  }) async {
    try {
      Map body = {
        "exam": examId,
        "user": userId,
        "question": questionId,
        "answer_option": answerOptionId
      };

      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.examQuestionAttempt,
        parameter: body,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null && response.data['success']) {
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchSavedAnswers({required int examId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.getexamAttemptedQuestion(examId: examId),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data.isNotEmpty) {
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

  postExamAttempt({required int examId}) async {
    try {
      var body = {"exam": examId};
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.examAttempt,
        parameter: body,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null) {
          return response;
        } else if (response.data['existing_attempt'] != null) {
          response.data['data'] = response.data['existing_attempt'];
          return response;
        } else {
          throw "Server Error";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  submitExam({
    required int examAttempId,
  }) async {
    try {
      var response = await _sikaaiClient.request(
          requestType: RequestType.patchWithToken,
          url: Urls.examAttemptDetails.replaceFirst("exam_id", "$examAttempId"),
          parameter: {
            "submission_time": DateTime.now().toString(),
          });

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data['success']) {
          return response;
        } else {
          throw response.data['message'] ?? "Server Error";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchExamAttemptDetails({required int examAttemptId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.examAttemptDetails.replaceAll(
          "exam_id",
          examAttemptId.toString(),
        ),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['success'] && response.data['data'] != null) {
          return response;
        } else {
          throw response.data['message'] ?? "No data to fetch";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchAdmitCardDetails({required int examId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.admitCardUrl.replaceAll("exam_id", examId.toString()),
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['success'] && response.data['data'] != null) {
          return response;
        } else {
          throw response.data['message'] ?? "No data to fetch";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
