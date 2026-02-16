import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/assessment_api.dart';
import 'package:sikai/api/mock_test_api.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/quiz_instruction_screen.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/navigation_util.dart';

class MockTestController extends GetxController
    with StateMixin<List<ExamData>> {
  final MockTestApi _mockTestApi = MockTestApi();
  final _assessmentAi = AssessmentApi();

  RxList<ExamData> mocktests = RxList();

  getMockTestsByEL([String? query]) async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _mockTestApi.fetchMockTestByEL(query);
      mocktests.clear();
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        mocktests.value = ExamData.listFromJson(response.data['data']);
        change(mocktests, status: RxStatus.success());
      }
    } on CustomException catch (e) {
      if (e.message == "No Data to show") {
        change(null, status: RxStatus.empty());
      } else {
        change(null, status: RxStatus.error());
      }
    }
  }

  applyForTest(BuildContext context, {required ExamData examData}) async {
    navigate(
      context,
      QuizInstructionScreen(
          quizType: QuizType.mockTest,
          title: examData.name ?? "Mock Test",
          examData: examData),
    );
  }

  fetchAssementSection({required ExamData examData}) async {
    try {
      var response = await _assessmentAi.fetchExamSection(
          admissionTestId: examData.admissionTest!.id!,
          questionSetId: examData.examSets!.first.questionSet!);

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        var section = List.from(response.data["data"])
            .map((e) => ExamSection.fromJson(e))
            .toList();
        examData.admissionTest!.section = section;
        return response;
      }
    } on CustomException catch (e) {
      return e;
    } catch (e) {
      return getCustomException(e);
    }
  }

  // _applyForTest(BuildContext context, {required ExamData examData}) async {
  //   showAnimatedDialogBox(
  //     context,
  //     hasDefaultActionButtons: false,
  //     child: QuizStartScreen(
  //       examData: examData,
  //       onConfirm: () {
  //         navigate(
  //           context,
  //           QuizInstructionScreen(
  //             title: examData.name ?? "Mock Test",
  //             examData: examData,
  //             quizType: QuizType.mockTest,
  //           ),
  //         );
  //       },
  //     ),
  //   );
  // }
}
