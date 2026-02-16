import 'package:get/get.dart';
import 'package:package_info_plus/package_info_plus.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class VersionContoller extends GetxController with StateMixin<String> {
  var sikaaiVersion = ''.obs;
  @override
  void onInit() {
    super.onInit();
    version();
  }

  version() async {
    PackageInfo packageInfo = await PackageInfo.fromPlatform();
    try {
      change(null, status: RxStatus.loading());
      String verisonPackages = packageInfo.version.toString();
      sikaaiVersion.value = verisonPackages;
      change(verisonPackages, status: RxStatus.success());
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
