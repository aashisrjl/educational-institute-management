import 'dart:developer';
import 'dart:io';

import 'package:device_info_plus/device_info_plus.dart';
import 'package:flutter/material.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/main.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class GenericPermissionHandler {
  Future<void> requestPermission({required PermissionType type}) async {
    switch (type) {
      case PermissionType.notificationPermission:
        var notificationsPlugin = FlutterLocalNotificationsPlugin();
        await _requestNotificationPermission(
          notificationsPlugin: notificationsPlugin,
        );
        break;
      case PermissionType.cameraPermission:
        var status = await Permission.camera.request();
        if (status.isDenied) {
          showAnimatedDialogBox(
            NavigationService.navigatorKey.currentContext!,
            child: Row(
              children: [
                const Flexible(
                  child: GenericText(
                    text:
                        'You need to enable camera to update user informations.',
                  ),
                ),
                SizedBox(
                  width: 10.w,
                ),
                CustomSVGPicture.asset(
                  SvgConstants.informationIcon,
                  color: ColorConstants.redTextColor,
                ),
              ],
            ),
            confirmText: 'Open Settings',
            onPressed: () async {
              await openAppSettings();
            },
          );
          break;
        } else if (status.isGranted) {
          break;
        } else if (status.isPermanentlyDenied) {
          showAnimatedDialogBox(
            NavigationService.navigatorKey.currentContext!,
            child: Row(
              children: [
                const Flexible(
                  child: GenericText(
                    text:
                        'You need to enable camera to update user informations.',
                  ),
                ),
                SizedBox(
                  width: 10.w,
                ),
                CustomSVGPicture.asset(
                  SvgConstants.informationIcon,
                  color: ColorConstants.redTextColor,
                ),
              ],
            ),
            confirmText: 'Open Settings',
            onPressed: () async {
              await openAppSettings();
            },
          );
        }
        break;
      case PermissionType.storage:
        requestStorage();
        break;
      default:
    }
  }

  Future<void> _requestNotificationPermission({
    required FlutterLocalNotificationsPlugin notificationsPlugin,
  }) async {
    if (Platform.isIOS || Platform.isMacOS) {
      await notificationsPlugin
          .resolvePlatformSpecificImplementation<
              IOSFlutterLocalNotificationsPlugin>()
          ?.requestPermissions(
            alert: true,
            badge: true,
            sound: true,
          );
      await notificationsPlugin
          .resolvePlatformSpecificImplementation<
              MacOSFlutterLocalNotificationsPlugin>()
          ?.requestPermissions(
            alert: true,
            badge: true,
            sound: true,
          );
    } else if (Platform.isAndroid) {
      notificationsPlugin.resolvePlatformSpecificImplementation<
              AndroidFlutterLocalNotificationsPlugin>();

      var status = await getNotificationPermissionStatus();

      if (status == false) {
        showAnimatedDialogBox(
          NavigationService.navigatorKey.currentContext!,
          child: Row(
            children: [
              const Flexible(
                child: GenericText(
                  text: 'You need to enable notifications to receive updates.',
                ),
              ),
              SizedBox(
                width: 10.w,
              ),
              CustomSVGPicture.asset(
                SvgConstants.informationIcon,
                color: ColorConstants.redTextColor,
              ),
            ],
          ),
          confirmText: 'Open Settings',
          onPressed: () async {
            await openAppSettings();
          },
        );
      }
    }
  }

  Future<bool> checkStoragePermission() async {
    bool hasPermission = false;

    if (Platform.isIOS) {
      hasPermission = true;
    } else if (Platform.isAndroid) {
      var deviceInfo = await DeviceInfoPlugin().androidInfo;
      var androidVersion = deviceInfo.version.sdkInt;

      if (androidVersion >= 30) {
        hasPermission = true;
      } else {
        Permission permission = Permission.storage;
        var status = await permission.status;
        hasPermission = status == PermissionStatus.granted;
      }
    }

    return hasPermission;
  }

  Future<bool> checkCameraPermission() async {
    bool hasPermission = false;

    var status = await getCameraPermissionStatus();

    hasPermission = status == PermissionStatus.granted ||
        status == PermissionStatus.limited;

    return hasPermission;
  }

  Future<PermissionStatus> getCameraPermissionStatus() async {
    Permission permission = Permission.camera;
    var status = await permission.status;

    return status;
  }

  Future<bool> getNotificationPermissionStatus() async {
    Permission permission = Permission.notification;
    await permission.request();
    var status = await permission.status;
    log("The notification permission ====> $status");
    return status != PermissionStatus.denied;
  }

  Future<bool> requestStorage() async {
    var hasPermission = await checkStoragePermission();

    if (hasPermission) return true;
    log("Checking storage ===> $hasPermission");
    var status = await Permission.storage.request();

    if (status.isDenied || status.isPermanentlyDenied) {
      Future.delayed(
        const Duration(milliseconds: 600),
        () {
          log("Checking storage denied ===> $hasPermission");
          showAnimatedDialogBox(
            NavigationService.navigatorKey.currentContext!,
            child: Row(
              children: [
                const Flexible(
                  child: GenericText(
                    text: 'You need to enable storage to download admit card',
                  ),
                ),
                SizedBox(
                  width: 10.w,
                ),
                CustomSVGPicture.asset(
                  SvgConstants.informationIcon,
                  color: ColorConstants.redTextColor,
                ),
              ],
            ),
            confirmText: 'Open Settings',
            onPressed: () async {
              await openAppSettings();
            },
          );
        },
      );
    } else if (status.isGranted) {
      return true;
    }

    return status == PermissionStatus.granted ||
        status == PermissionStatus.limited;
  }
}

enum PermissionType {
  cameraPermission,
  notificationPermission,
  storage,
}
