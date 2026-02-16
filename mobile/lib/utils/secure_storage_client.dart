import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class SecureClient {
  late final FlutterSecureStorage _secureStorage;

  SecureClient._() {
    _secureStorage = const FlutterSecureStorage();
  }
  static final instance = SecureClient._();

  Future<bool> writeSecureValue({
    required String value,
    required String key,
  }) async {
    bool isSuccess = false;
    try {
      await _secureStorage
          .write(key: key, value: value)
          .then((value) => isSuccess = true);
    } catch (e) {
      isSuccess = false;
    }
    return isSuccess;
  }

  Future<String?> getSecureValue({
    required String key,
  }) async {
    try {
      return await _secureStorage.read(key: key);
    } catch (e) {
      return '';
    }
  }

  Future<bool> deleteSecureValue({
    required String key,
  }) async {
    bool isSuccess = false;
    try {
      await _secureStorage.delete(key: key).then((value) => isSuccess = true);
      isSuccess = true;
    } catch (e) {
      isSuccess = false;
    }
    return isSuccess;
  }

  Future<bool> deleteAllSecureValue() async {
    bool isSuccess = false;
    try {
      await _secureStorage.deleteAll().then((value) => isSuccess = true);
    } catch (e) {
      isSuccess = false;
    }
    return isSuccess;
  }
}
