import 'dart:async';

import 'package:get/get.dart';
import 'package:internet_connection_checker/internet_connection_checker.dart';

class ConnectivityCheckerController extends GetxController
    with StateMixin<bool?> {
  var isConnected = true.obs;

  @override
  void onClose() {
    Get.delete<ConnectivityCheckerController>();
    super.onClose();
  }

  Future<bool> checkInternetConnection() async {
    try {
      isConnected.value =
          await InternetConnectionChecker.instance.hasConnection;
      return isConnected.value;
    } catch (ex) {
      isConnected.value = false;
      return false;
    }
  }
}
