import 'dart:developer';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:get/get.dart';
import 'package:sikai/api/notification_repo.dart';
import 'package:sikai/services/notification_service.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class PushNotificationService extends GetxController {
  late final FirebaseMessaging messaging;

  String? _fcmToken;
  final NotificationRepo _notificationRepo = NotificationRepo();

  String get fcmToken => _fcmToken ?? "";

  @override
  void onInit() async {
    await Firebase.initializeApp();
    super.onInit();
  }

  Future<void> registerNotification() async {
    messaging = FirebaseMessaging.instance;

    messaging.getToken().then((value) async {
      log("FCM Token ============> $value");
      if (value != null) {
        _fcmToken = value;
      }
    });

    NotificationSettings settings = await messaging.requestPermission(
      alert: true,
      badge: true,
      provisional: false,
      sound: true,
    );

    if (settings.authorizationStatus == AuthorizationStatus.authorized) {
      FirebaseMessaging.onMessage.listen(_firebaseMessagingForegroundHandler);
      FirebaseMessaging.onBackgroundMessage(
          _firebaseMessagingBackgroundHandler);
    }
  }

  Future<void> _firebaseMessagingBackgroundHandler(
      RemoteMessage message) async {
    log("Notification Background received ${message.notification?.toMap().toString()}");
  }

  Future<void> _firebaseMessagingForegroundHandler(
      RemoteMessage message) async {
    log("Notification Foreground received ${message.notification?.toMap().toString()}");
    NotificationService().showNotification(
      isFromBackground: false,
      title: message.notification?.title ?? "Saral Pathshala",
      body: message.notification?.body,
    );
  }

  updateToken() async {
    try {
      var profileController = Get.isRegistered<ProfileController>()
          ? Get.find<ProfileController>()
          : null;
      if (profileController == null) return;

      var response = await _notificationRepo.registerNotificationDevice(
        token: fcmToken,
        userId: profileController.profileModel.value.data?.user ?? 0,
      );

      debugPrint(
          "The response for update notification is success ===> ${response is! CustomException}");
    } catch (e) {
      debugPrint(e.toString());
    }
  }

  Future<void> subscribeTopic(List<String> topics, [bool saveTopic = false]) async {
    var response =
        await NotificationRepo().subscribeTopics(fcmToken: fcmToken, topics: topics);

    if (response == true) {
      log("Successfully unsubscribed");
    } else {
      log(" Filed to unsubscribed");
    }
  }

  Future<void> unsubscribeTopic(List<String> topics, [bool saveTopic = false]) async {
    var response =
       await  NotificationRepo().unsubscribeTopics(fcmToken: fcmToken, topics: topics);

    if (response == true) {
      log("Successfully unsubscribed");
    } else {
      log(" Filed to unsubscribed");
    }
  }
}
