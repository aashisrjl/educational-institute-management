import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class HiveHelper {
  late final Box box;
  String boxName = 'offlineSikaai';
  HiveHelper._();
  static final instance = HiveHelper._();

  Future<void> initializeHive() async {
    try {
      await Hive.initFlutter();
      if (!Hive.isBoxOpen(boxName)) box = await Hive.openBox(boxName);
    } catch (e) {
      if (kDebugMode) {
        print(e.toString());
      }
    }
  }

  Future<void> writeData(
    Map<String, dynamic> obj, {
    required String key,
  }) async {
    try {
      await box.put(
        key,
        json.encode(obj),
      );
    } catch (e) {
      throw getCustomException(e);
    }
  }

  Future<dynamic> deleteData({required String key}) async {
    try {
      if (box.isNotEmpty) {
        return await box.delete(key);
      }
    } catch (e) {
      throw getCustomException(e);
    }
  }

  Future<Map<String, dynamic>?> readData({required String key}) async {
    try {
      Map<String, dynamic> returnBox = {};
      var boxData = box.get(key);

      if (boxData != null) {
        returnBox = json.decode(boxData);
      } else {
        returnBox = {};
      }
      return returnBox;
    } catch (e) {
      throw getCustomException(e);
    }
  }

  Future<void> deleteAllHiveData() async {
    try {
      if (box.isNotEmpty) {
        await box.delete(HiveConstants.aboutUsHiveData);
        await box.delete(HiveConstants.aboutUsMediaHiveData);
        await box.delete(HiveConstants.profileHiveData);
        await box.delete(HiveConstants.cmatHiveData);
        await box.delete(HiveConstants.kumatHiveData);
        await box.delete(HiveConstants.servicesHiveData);
        await box.delete(HiveConstants.aboutUsVideoKey);
        await box.delete(HiveConstants.contactUsHiveData);
        await box.delete(HiveConstants.contactUsMapHiveData);
      }
    } catch (e) {
      throw getCustomException(e);
    }
  }
}
