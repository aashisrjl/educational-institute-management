import 'dart:async';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/exam_api.dart';
import 'package:sikai/api/notification_repo.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/constants.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/model/notification_topic.dart';
import 'package:sikai/extension/string_extebsion.dart';
import 'package:sikai/services/push_notification_service.dart';
import 'package:sikai/src/dashboard/quiz/model/exam_attempt_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/quiz_instruction_screen.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class DashboardController extends GetxController {
  RxInt tabIndex = 0.obs;
  PageController pageController = PageController();
  List<NotificationTopic> notificationTopics = [];
  final pushNotificationService = Get.put(PushNotificationService());

  final HiveHelper _hiveHelper = HiveHelper.instance;
  final ExamApi _examApi = ExamApi();
  ExamAttemptModel? examAttemptDetails;
  Map<String, dynamic>? examStateData;
  RxBool reconnectExamAvailable = RxBool(false);

  @override
  void onInit() {
    pushNotificationService.updateToken();
    subscribeToNotifications();
    super.onInit();
  }

  subscribeToNotifications() async {
    await getNotificationTopics();
    var topics = notificationTopics
        .map(
          (e) => e.topic!,
        )
        .toList();
    pushNotificationService.subscribeTopic(topics);
  }

  Future<void> getNotificationTopics() async {
    var response = await NotificationRepo().fetchTopics();

    if (response.runtimeType == List<NotificationTopic>) {
      notificationTopics.clear();
      notificationTopics.addAll(response);
    }
  }

  void changeTabIndex(int index) {
    tabIndex.value = index;
    pageController.jumpToPage(index);
    update();
  }

  checkForDisconnectedExam(BuildContext context,
      {bool showReconnectDialog = true}) async {
    await fetchExamStateDate();
    if (examStateData != null && examStateData!.isNotEmpty) {
      await fetchExamAttemptDetails();
      // ignore: use_build_context_synchronously
      checkExamValidity(context, showReconnectDialog: showReconnectDialog);
    }
  }

  fetchExamStateDate() async {
    examStateData = await _hiveHelper.readData(key: HiveConstants.examHiveData);
  }

  fetchExamAttemptDetails() async {
    try {
      if (examStateData == null || (examStateData ?? {}).isEmpty) return;
      var response = await _examApi.fetchExamAttemptDetails(
        examAttemptId: examStateData!['exam_attempt_id'],
      );

      if (response.runtimeType != CustomException) {
        examAttemptDetails = ExamAttemptModel.fromJson(response.data['data']);
      } else {
        throw response;
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  checkExamValidity(BuildContext context, {bool showReconnectDialog = true}) {
    if (examAttemptDetails == null) return;
    var currentTime = DateTime.now();
    var endTime =
        "${examAttemptDetails!.examDetails!.date} ${examAttemptDetails!.examDetails!.endTime}"
            .toDate();
    if (currentTime.compareTo(endTime) < 0 &&
        examAttemptDetails?.submissionTime == null) {
      reconnectExamAvailable.value = true;
      if (showReconnectDialog) _showExamReconnection(context);
    }
  }

  _showExamReconnection(BuildContext context) {
    showAnimatedDialogBox(
      context,
      hasOutlinePadding: true,
      hasDefaultActionButtons: false,
      barrierDismissable: false,
      transitionDuration: Constants.fadeInDurationInMilliseconds,
      child: PopScope(
        canPop: false,
        child: Column(
          children: [
            CustomSVGPicture.asset(
              SvgConstants.examination,
              height: 164.h,
            ),
            GenericText(
              text:
                  "It seems you had lost connections while giving exam , Do you want reconnect ?",
              textColor: ColorConstants.greyColor27,
              fontSize: 14.sp,
              textAlign: TextAlign.center,
            ),
            SizedBox(
              height: 12.h,
            ),
            GenericButton(
              buttonTitle: "Reconnect",
              onPressed: () {
                Navigator.of(context).pop();
                reconnectExamAvailable.value = false;
                recoonectExam(context);
              },
            )
          ],
        ),
      ),
    );
  }

  recoonectExam(BuildContext context) async {
    reconnectExamAvailable.value = false;
    navigate(
      context,
      QuizInstructionScreen(
        title: examAttemptDetails!.examDetails!.name!,
        examData: examAttemptDetails!.examDetails!,
        quizType: QuizType.exam,
      ),
    );
  }
}
