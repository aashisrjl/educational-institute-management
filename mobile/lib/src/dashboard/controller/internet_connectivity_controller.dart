import 'dart:io';

import 'package:get/get.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class InternetConnectivityController extends GetxController
    with StateMixin<bool> {
  var faqModel = false.obs;
  @override
  void onInit() {
    super.onInit();
    _hasConnectivity();
  }

  @override
  void onClose() {
    Get.delete<InternetConnectivityController>();
    super.onClose();
  }

  _hasConnectivity() async {
    try {
      change(null, status: RxStatus.loading());
      var response = await InternetAddress.lookup('www.google.com');

      if (response.isNotEmpty) {
        change(true, status: RxStatus.success());
      } else {
        change(false, status: RxStatus.success());
      }

      return response.isNotEmpty;
    } on SocketException catch (e) {
      change(false, status: RxStatus.success());
      return getCustomException(e);
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
