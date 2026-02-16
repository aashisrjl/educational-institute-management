import 'package:get/get.dart';

extension GetxFindOrPutExtension on GetInterface {
   T findOrPut<T extends GetxController>(T instance) {
    if (Get.isRegistered<T>()) {
      return Get.find<T>();
    } else {
      return Get.put<T>(instance);
    }
  }
}
