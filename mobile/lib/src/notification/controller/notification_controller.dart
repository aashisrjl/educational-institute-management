import 'dart:developer';

import 'package:get/get.dart';
import 'package:sikai/api/notification_repo.dart';
import 'package:sikai/src/notification/model/notification_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class NotificationController extends GetxController
    with StateMixin<List<NotificationModel>> {
  RxList<NotificationModel> notificatios = RxList();
  final NotificationRepo _notificationRepo = NotificationRepo();

  getNotifications() async {
    try {
      change(null, status: RxStatus.loading());
      notificatios.clear();

      var response = await _notificationRepo.fetchNotifications();

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        notificatios.addAll(
          NotificationModel.listFromJson(response.data['data']),
        );
        change(notificatios, status: RxStatus.success());
      }
    } on CustomException catch (e) {
      log(e.message);
      if (e.message == "No Data to Show") {
        change(null, status: RxStatus.empty());
      } else {
        change(null, status: RxStatus.empty());
      }
      return e;
    } catch (e) {
      log(e.toString());
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
