import 'dart:developer';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/assessment_api.dart';
import 'package:sikai/api/exam_api.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/model/exam_attempt_model.dart';
import 'package:sikai/src/dashboard/quiz/model/exam_question_attempt.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/take_quiz_screen.dart';
import 'package:sikai/src/dashboard/quiz/widgets/exam_error_widget.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/navigation_util.dart';

class QuizCountDownController extends GetxController
    with StateMixin<AdmissionTest> {
  Rxn<AdmissionTest> admissionTest = Rxn();

  final _assessmentAi = AssessmentApi();
  final _examApi = ExamApi();
  final _hiveHelper = HiveHelper.instance;

  int canTakeExam(ExamData examData) {
    try {
      var startDateTime =
          DateTime.parse("${examData.date} ${examData.startTime}");
      var endDateTime = DateTime.parse("${examData.date} ${examData.endTime}");
      var currentDateTime = DateTime.now();

      if (currentDateTime.isAfter(endDateTime)) {
        return -1;
      } else if (currentDateTime.isBefore(startDateTime)) {
        return 1;
      } else {
        return 0;
      }
    } catch (e) {
      // Handle invalid date or time format
      return -2;
    }
  }

  //Call to start Exam
  getDataForExam(BuildContext context, ExamData examData) {
    WidgetsBinding.instance.addPostFrameCallback((timeStamp) async {
      try {
        var examStatus = canTakeExam(examData);

        if (examStatus == -2) {
          throw "Invalid Date Time";
        }

        if (examStatus > 0) {
          change(null, status: RxStatus.error(ExamErrorType.notStarted));
          return;
        } else if (examStatus < 0) {
          change(null, status: RxStatus.error(ExamErrorType.completed));
          return;
        }

        change(null, status: RxStatus.loading());

        admissionTest.value = examData.admissionTest;

        admissionTest.value?.section = await fetchAssementSection(
            admissionTestId: admissionTest.value!.id!,
            questionSetId: examData.examSets!.first.questionSet!);
        await fetchAllExamQuestion(
            questionSetId: examData.examSets!.first.questionSet!);
        await updateQuestions(examData);

        var examAttempt = await attemptExamRequest(
          examId: examData.id!,
        );

        if (examAttempt.runtimeType != CustomException &&
            (examAttempt as ExamAttemptModel).submissionTime != null) {
          change(null, status: RxStatus.error(ExamErrorType.attempted));
          var data =
              await _hiveHelper.readData(key: HiveConstants.examHiveData);
          if (data?['exam_attempt_id'] == examAttempt.id) {
            _hiveHelper.deleteData(key: HiveConstants.examHiveData);
          }
          return;
        }
        examAttempt.examDetails = examData;
        navigateReplacement(
          context,
          TakeQuizScreen(
            title: examData.name!,
            examData: examData,
            examAttemptId: examAttempt.id,
            quizType: QuizType.exam,
          ),
        );
      } on CustomException catch (e) {
        change(null, status: RxStatus.error(e.message));
      } catch (e) {
        change(null, status: RxStatus.error());
      }
    });
  }

  //Call to start Mock Test
  getDatForMockTest(BuildContext context, ExamData examData) {
    WidgetsBinding.instance.addPostFrameCallback((timeStamp) async {
      try {
        change(null, status: RxStatus.loading());

        admissionTest.value = examData.admissionTest;

        admissionTest.value?.section = await fetchAssementSection(
            admissionTestId: admissionTest.value!.id!,
            questionSetId: examData.examSets!.first.questionSet!);
        await fetchAllMockQuestion(
            examSetId: examData.examSets!.first.questionSet!);
        await updateQuestions(examData, getAttemptedQuestion: false);
        navigateReplacement(
          context,
          TakeQuizScreen(
            title: examData.name!,
            examData: examData,
            quizType: QuizType.mockTest,
          ),
        );
      } on CustomException catch (_) {
        change(null, status: RxStatus.error());
      } catch (e) {
        change(null, status: RxStatus.error());
      }
    });
  }

  fetchAllExamQuestion({required int questionSetId}) async {
    try {
      for (var section in admissionTest.value?.section ?? []) {
        var questionData = await fetchExamQuestion(
            questionSetId: questionSetId, sectionId: section.id!);
        if (questionData.runtimeType == CustomException) {
          throw questionData;
        }
        section.questions = questionData;
      }
    } on CustomException catch (_) {
      rethrow;
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchAllMockQuestion({required int examSetId}) async {
    try {
      for (var section in admissionTest.value?.section ?? []) {
        var questionData = await fetchMockQuestion(
            questionSetId: examSetId, sectionId: section.id!);
        if (questionData.runtimeType == CustomException) {
          throw questionData;
        }
        section.questions = questionData;
      }
    } on CustomException catch (e) {
      log(e.message);

      rethrow;
    } catch (e) {
      log(e.toString());
      return getCustomException(e);
    }
  }

  Future<void> updateQuestions(ExamData examData,
      {bool getAttemptedQuestion = true}) async {
    try {
      var attemptedQuestions = getAttemptedQuestion
          ? await fetchAttemptedQuestions(examData.id!)
              as List<ExamQuestionAttemptModel>
          : <ExamQuestionAttemptModel>[];
      var index = 0;
      for (var section in admissionTest.value!.section!) {
        for (var question in section.questions!) {
          if ((question.hasChild ?? false) &&
              (question.children != null && question.children!.isNotEmpty)) {
            var isQuestionAttempted = true;
            for (var subQuestion in question.children!) {
              index++;
              subQuestion.index = index;
              var attemptedQuestion = attemptedQuestions.firstWhereOrNull(
                (element) =>
                    subQuestion.id != null &&
                    element.question == subQuestion.id,
              );

              if (attemptedQuestion != null) {
                subQuestion.selectedAnswer = subQuestion.questionAnswerOptions!
                    .firstWhereOrNull((element) =>
                        element.id == attemptedQuestion.answerOption);
              } else {
                isQuestionAttempted = false;
              }
            }

            if (isQuestionAttempted) {
              question.selectedAnswer = QuestionAnswerOptions();
            }
          } else {
            index++;
            question.index = index;

            var attemptedQuestion = attemptedQuestions.firstWhereOrNull(
              (element) =>
                  question.id != null && element.question == question.id,
            );

            if (attemptedQuestion != null) {
              question.selectedAnswer = question.questionAnswerOptions!
                  .firstWhereOrNull((element) =>
                      element.id == attemptedQuestion.answerOption);
            }
          }
        }
      }
    } on CustomException catch (_) {
      rethrow;
    } catch (e) {
      throw getCustomException(e);
    }
  }

  fetchAssementSection(
      {required int admissionTestId, required int questionSetId}) async {
    try {
      var response = await _assessmentAi.fetchExamSection(
          admissionTestId: admissionTestId, questionSetId: questionSetId);

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        var section = List.from(response.data["data"])
            .map((e) => ExamSection.fromJson(e))
            .toList();
        return section;
      }
    } on CustomException catch (_) {
      rethrow;
    } catch (e) {
      throw getCustomException(e);
    }
  }

  fetchExamQuestion({
    required int questionSetId,
    required int sectionId,
    String? nextPageUrl,
  }) async {
    try {
      List<QuestionModel> allQuestions = [];
      var response = await _assessmentAi.fetchExamQuestions(
          questionSetId: questionSetId,
          sectionId: sectionId,
          nextPageUrl: nextPageUrl);

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        allQuestions = QuestionModel.questionsFromJson(response.data["data"]);
        if (response.data['next'] != null) {
          var question = await fetchExamQuestion(
              questionSetId: questionSetId,
              sectionId: sectionId,
              nextPageUrl: response.data['next']);
          if (question.runtimeType == CustomException) throw question;
          allQuestions.addAll(question);
        }

        return allQuestions;
      }
    } on CustomException catch (e) {
      return e;
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchMockQuestion({
    required int questionSetId,
    required int sectionId,
    String? nextPageUrl,
  }) async {
    try {
      List<QuestionModel> allQuestions = [];
      var response = await _assessmentAi.fetchMockQuestions(
          questionSetId: questionSetId,
          sectionId: sectionId,
          nextPageUrl: nextPageUrl);

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        allQuestions = List.from(response.data["data"])
            .map((e) => QuestionModel.fromJson(e))
            .toList();
        if (response.data['next'] != null) {
          var question = await fetchMockQuestion(
              questionSetId: questionSetId,
              sectionId: sectionId,
              nextPageUrl: response.data['next']);
          if (question.runtimeType == CustomException) throw question;
          allQuestions.addAll(question);
        }

        return allQuestions;
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchAttemptedQuestions(int examId) async {
    try {
      var response = await _examApi.fetchSavedAnswers(examId: examId);

      if (response.runtimeType != CustomException) {
        var examAttempList =
            ExamQuestionAttemptModel.listFromJson(response.data['data']);
        return examAttempList;
      } else {
        throw response;
      }
    } on CustomException catch (e) {
      if (e.message == "No Data to show") {
        return <ExamQuestionAttemptModel>[];
      } else {
        return e;
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  attemptExamRequest({
    required int examId,
  }) async {
    try {
      var response = await _examApi.postExamAttempt(examId: examId);

      if (response.runtimeType != CustomException) {
        var examAttemptDetails =
            ExamAttemptModel.fromJson(response.data['data']);
        return examAttemptDetails;
      } else {
        throw response;
      }
    } on CustomException catch (e) {
      var message = e.message;
      if (message == "Cannot create an exam attempt, Exam already submitted!") {
        throw getCustomException("attempted");
      }
      throw getCustomException(e);
    } catch (e) {
      throw getCustomException(e);
    }
  }
}
