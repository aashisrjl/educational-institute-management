import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/feedback_api.dart';
import 'package:sikai/src/menus/feedback/model/feedback_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/show_loading.dart';

class FeedbackController extends GetxController
    with StateMixin<List<FeedbackModelData>> {
  var feedbackModel = FeedbackModel().obs;
  @override
  void onInit() {
    super.onInit();
    getMyFeedback();
  }

  @override
  void onClose() {
    Get.delete<FeedbackController>();
    super.onClose();
  }

  postFeedback(BuildContext context, TextEditingController content) async {
    await showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        func: () async {
          var response = await FeedbackApi().postFeedback(
            content.text,
          );
          if (response.runtimeType != CustomException) {
            await getMyFeedback();
          }
          return response;
        },
        secondFunc: () async {
          content.clear();
        },
        title: '',
      ),
    );
  }

  getMyFeedback() async {
    try {
      change(null, status: RxStatus.loading());
      var response = await FeedbackApi().getMyFeedback();
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        feedbackModel.value = FeedbackModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => FeedbackModelData.fromJson(e))
              .toList();
          change(data, status: RxStatus.success());
        } else {
          change(null, status: RxStatus.empty());
        }
        return response;
      } else {
        change(null, status: RxStatus.error());
        throw 'Server Error';
      }
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
