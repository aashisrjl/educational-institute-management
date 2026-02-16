import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/main.dart';
import 'package:sikai/services/permission_service.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

@pragma('vm:entry-point')
void notificationTapBackground(NotificationResponse notificationResponse) {}

class NotificationService {
  static NotificationService? _instance;

  NotificationService._privateConstructor();

  factory NotificationService() {
    return _instance ??= NotificationService._privateConstructor();
  }

  Future<void> requestPermissions({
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

      var status =
          await GenericPermissionHandler().getNotificationPermissionStatus();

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

  Future<void> _initNotification({
    required FlutterLocalNotificationsPlugin notificationsPlugin,
  }) async {
    AndroidInitializationSettings initializationSettingsAndroid =
        const AndroidInitializationSettings('mipmap/ic_launcher');

    var initializationSettingsIOS = DarwinInitializationSettings(
      requestAlertPermission: true,
      requestBadgePermission: true,
      requestSoundPermission: true,
    );

    var initializationSettings = InitializationSettings(
      android: initializationSettingsAndroid,
      iOS: initializationSettingsIOS,
    );
    await notificationsPlugin.initialize(
      initializationSettings,
      onDidReceiveNotificationResponse: notificationTapBackground,
    );
  }

  notificationDetails({
    String? channelId,
    String? channelName,
  }) {
    return NotificationDetails(
      android: AndroidNotificationDetails(
          channelId ?? 'channelId', channelName ?? 'channelName',
          importance: Importance.max,
          visibility: NotificationVisibility.public),
      iOS: const DarwinNotificationDetails(),
    );
  }

  Future showNotification({
    int id = 1,
    String? title,
    String? body,
    String? payLoad,
    String? channelName,
    String? channelId,
    required bool isFromBackground,
  }) async {
    var notificationsPlugin = FlutterLocalNotificationsPlugin();
    await _initNotification(notificationsPlugin: notificationsPlugin);
    if (!isFromBackground) {
      await requestPermissions(notificationsPlugin: notificationsPlugin);
    }
    return notificationsPlugin.show(
      id,
      title,
      body,
      await notificationDetails(
        channelId: channelId,
        channelName: channelName,
      ),
    );
  }
}
