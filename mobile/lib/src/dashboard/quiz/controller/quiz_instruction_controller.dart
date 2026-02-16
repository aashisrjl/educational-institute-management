import 'package:get/get.dart';
import 'package:sikai/api/assessment_api.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/widgets/exam_error_widget.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class QuizInstructionController extends GetxController
    with StateMixin<AdmissionTest> {
  Rxn<AdmissionTest> admissionTest = Rxn();

  final _assessmentAi = AssessmentApi();
  RxBool showBottomNav = RxBool(false);

  Future<void> getExamDetails(ExamData examData, QuizType quizType) async {
    try {
      showBottomNav.value = false;
      if (quizType == QuizType.exam) {
        var examStatus = _canTakeExam(examData);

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
      }

      change(null, status: RxStatus.loading());

      admissionTest.value = examData.admissionTest;

      admissionTest.value?.section = await _fetchAssementSection(
          admissionTestId: admissionTest.value!.id!,
          questionSetId: examData.examSets!.first.questionSet!);

      examData.admissionTest = admissionTest.value;
      change(admissionTest.value, status: RxStatus.success());
      showBottomNav.value = true;
    } catch (e) {
      change(
        null,
        status: RxStatus.error(),
      );
    }
  }

  int _canTakeExam(ExamData examData) {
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

  _fetchAssementSection(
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
}
