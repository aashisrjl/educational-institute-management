

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/exam_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/constants.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/src/auth/login/controller/login_controller.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/screens/exam_submission_screen.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/show_loading.dart';

class TakeQuizController extends GetxController {
  final _profileController = Get.find<ProfileController>();
  final _examApi = ExamApi();
  final _hiveHelper = HiveHelper.instance;

  saveQuestionAttempt({
    required int examId,
    required int questionId,
    required int answerId,
  }) async {
    try {
      var userId = _profileController.profileModel.value.data!.user!;
      var response = await _examApi.saveExamQuestionAttempt(
        examId: examId,
        userId: userId,
        questionId: questionId,
        answerOptionId: answerId,
      );

      if (response.runtimeType == CustomException) {
        throw response;
      }
    } catch (_) {}
  }

  saveLocalExamState({
    required int examId,
    required int currentTabIndex,
    required int currentQuestionsIndex,
    required int? examAttemptId,
    int? currentSubQuestionIndex,
  }) async {
    var data = {
      "exam_id": examId,
      "exam_attempt_id": examAttemptId,
      "tab_index": currentTabIndex,
      "question_index": currentQuestionsIndex,
      "sub_question_index": currentSubQuestionIndex,
    };

    await _hiveHelper.writeData(data, key: HiveConstants.examHiveData);
  }

  Future<Map<String, dynamic>?> fetchLocalExamState() async {
    var data = await _hiveHelper.readData(key: HiveConstants.examHiveData);
    return data;
  }

  deleteLocalExamState() async {
    await _hiveHelper.deleteData(key: HiveConstants.examHiveData);
  }

  submitExam(BuildContext ctx,
      {required int examAttemptId, required ExamData examData}) {
    showCustomDialog(
      ctx,
      widget: ShowAlertDialogBox(
        func: () async {
          try {
            var response =
                await _examApi.submitExam(examAttempId: examAttemptId);

            if (response.runtimeType != CustomException) {
              Future.delayed(const Duration(milliseconds: 600)).then((value) {
                deleteLocalExamState();
                navigateReplacement(
                  ctx,
                  ExamSubmissionScreen(
                    examData: examData,
                  ),
                );
              });
              return null;
            } else {
              throw response.message ?? "Server Error";
            }
          } catch (_) {
            Future.delayed(
              const Duration(milliseconds: 600),
            ).then(
              (value) => showAnimatedDialogBox(
                ctx,
                hasOutlinePadding: true,
                hasDefaultActionButtons: false,
                barrierDismissable: false,
                transitionDuration: Constants.fadeInDurationInMilliseconds,
                child: PopScope(
                  canPop: false,
                  child: AnimatedDialogBox(
                    title: "Submission Failed",
                    isSuccess: false,
                    svgIcon: SvgConstants.warningIcon,
                    svgColor: ColorConstants.redBorderColor,
                    children: [
                      GenericText(
                        text:
                            "We couldn't submit your exam due to a network error. Please check your connection and try again. If the problem persists, contact support.",
                        textColor: ColorConstants.greyColor27,
                        fontSize: 14.sp,
                        textAlign: TextAlign.center,
                      ),
                      SizedBox(
                        height: 12.h,
                      ),
                      GenericButton(
                        buttonTitle: "Try Again",
                        onPressed: () {
                          Navigator.of(ctx).pop();
                          submitExam(ctx,
                              examAttemptId: examAttemptId, examData: examData);
                        },
                      )
                    ],
                  ),
                ),
              ),
            );
            return null;
          }
        },
        title: "Submiting",
        autoDismiss: false,
      ),
    );
  }
}
