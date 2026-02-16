import 'package:get/get.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/secure_storage_client.dart';
import 'package:sikai/utils/sikaai_client.dart';

class PersistanceController extends GetxController
    with StateMixin<Map<String, dynamic>> {
  var persistanceData = <String, dynamic>{}.obs;
  late final SecureClient _secureClient;

  @override
  void onInit() {
    super.onInit();
    _secureClient = Get.put(SecureClient.instance);
  }

  persistance() async {
    var username =
        await _secureClient.getSecureValue(key: SecureConstants.usernameKey);
    var token =
        await _secureClient.getSecureValue(key: SecureConstants.tokenKey);
    var refreshToken = await _secureClient.getSecureValue(
        key: SecureConstants.refreshTokenKey);
    var rememberMe =
        await _secureClient.getSecureValue(key: SecureConstants.remebermeKey);
    var loggedInStatus = await _secureClient.getSecureValue(
      key: SecureConstants.loggedInStatusKey,
    );
    var hasPersistance = <String, dynamic>{};
    if (username != null && username.isNotEmpty) {
      hasPersistance[SecureConstants.usernameKey] = username;
    }
    if (token != null && token.isNotEmpty) {
      hasPersistance[SecureConstants.tokenKey] = token;
      SikaaiClient.token = token;
    }
    if (refreshToken != null && refreshToken.isNotEmpty) {
      hasPersistance[SecureConstants.refreshTokenKey] = refreshToken;
      SikaaiClient.refresh = refreshToken;
    }
    if (loggedInStatus != null && loggedInStatus.isNotEmpty) {
      hasPersistance[SecureConstants.loggedInStatusKey] = loggedInStatus;
    } else {
      hasPersistance[SecureConstants.loggedInStatusKey] = 'false';
    }
    if (rememberMe != null &&
        rememberMe.isNotEmpty &&
        rememberMe.toLowerCase() == 'true') {
      hasPersistance[SecureConstants.remebermeKey] = rememberMe;
    } else {
      hasPersistance[SecureConstants.remebermeKey] = 'false';
    }

    try {
      change(null, status: RxStatus.loading());
      persistanceData.value = hasPersistance;
      change(persistanceData, status: RxStatus.success());
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
