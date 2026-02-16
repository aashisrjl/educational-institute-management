import 'dart:async';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/src/services/cmat_kumat/controller/model_set_answer_controller.dart';
import 'package:sikai/src/services/cmat_kumat/screen/model_question_set_score.dart';
import 'package:sikai/utils/navigation_util.dart';

class TimerController extends GetxController with StateMixin<String> {
  final BuildContext context;
  final _timer = '00:00'.obs;
  late final ModelSetAnswerController modelSetAnswerController;
  late Timer? _countDownTimer;
  TimerController({required this.context});
  @override
  void onInit() {
    super.onInit();
    modelSetAnswerController = Get.put(ModelSetAnswerController());
  }

  @override
  void onClose() {
    _countDownTimer?.cancel();
    Get.delete<TimerController>();
    Get.delete<ModelSetAnswerController>();
    super.onClose();
  }

  void startOtpTimer(int duration) {
    int remainingTime = duration;

    remainingTime--;
    remainingTime--;
    _countDownTimer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (remainingTime <= 0) {
        timer.cancel();
        _timer.value = '00:00';
        Get.delete<TimerController>();
      } else {
        int h, m, s;

        h = remainingTime ~/ 3600;

        m = ((remainingTime - h * 3600)) ~/ 60;

        s = remainingTime - (h * 3600) - (m * 60);

        String minuteLeft = m.toString().length < 2 ? '0$m' : m.toString();

        String secondsLeft = s.toString().length < 2 ? '0$s' : s.toString();

        String result = '$minuteLeft:$secondsLeft';

        _timer.value = result;
        remainingTime--;
      }

      change(_timer.value.toString(), status: RxStatus.success());
    });
  }

  void startTimer(
    int duration,
    double negativeMark,
  ) {
    int remainingTime = duration;

    remainingTime--;
    _countDownTimer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (remainingTime <= 0) {
        timer.cancel();
        _timer.value = '00:00:00';
        var data = (modelSetAnswerController.value);
        Get.delete<TimerController>();
        navigateReplacement(
          context,
          ModelQuestionSetScoreScreen(
            negativeMark: negativeMark,
            questionModel: data ?? [],
          ),
        );
      } else {
        int h, m, s;

        h = remainingTime ~/ 3600;

        m = ((remainingTime - h * 3600)) ~/ 60;

        s = remainingTime - (h * 3600) - (m * 60);

        String hourLeft = h.toString().length < 2 ? '0$h' : h.toString();

        String minuteLeft = m.toString().length < 2 ? '0$m' : m.toString();

        String secondsLeft = s.toString().length < 2 ? '0$s' : s.toString();

        String result = '$hourLeft:$minuteLeft:$secondsLeft';

        _timer.value = result;
        remainingTime--;
      }

      change(_timer.value.toString(), status: RxStatus.success());
    });
  }
}
