import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/theme.dart';
import 'package:sikai/services/my_http_overrides.dart';
import 'package:sikai/services/push_notification_service.dart';
import 'package:sikai/src/splash/screen/splash_screen.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/scroll_behaviour.dart';
import 'package:device_preview/device_preview.dart';

// @pragma('vm:entry-point')
// void callBackDispacherBackground() {
//   log('Backgorund work manager executed', name: 'callBackDispacherBackground');
//   Workmanager().executeTask((taskName, inputData) async {
//     var secureClient = SecureClient.instance;
//     String? latestUsage = await secureClient.getSecureValue(
//       key: SecureConstants.latestUsageKey,
//     );
//     bool shouldSendNotification = shouldSendLocalMessage(value: latestUsage);
//     if (!kDebugMode && latestUsage != null && shouldSendNotification) {
//       await secureClient.writeSecureValue(
//         value: DateTime.now().toString(),
//         key: SecureConstants.latestUsageKey,
//       );
//       var notificationService = NotificationService();
//       log(
//         'Backgorund work manager executed in release',
//         name: 'callBackDispacherBackground',
//       );
//       await notificationService.showNotification(
//         title: 'Hello, this is Saral Shikshya',
//         body: 'Make sure to use the learning application, as always.',
//         isFromBackground: true,
//       );

//       log(
//         'workmanager called ${DateTime.now().toString()}',
//         name: 'Workmanager',
//       );
//     }
//     return Future.value(true);
//   });
// }

// bool shouldSendLocalMessage({String? value}) {
//   if (value == null) {
//     return false;
//   } else if (value.isEmpty) {
//     return false;
//   } else {
//     try {
//       DateTime currentDate = DateTime.now();
//       var latestDate = DateTime.parse(value);
//       var days = currentDate.difference(latestDate).inDays;
//       if (days == 2) {
//         return true;
//       } else {
//         return false;
//       }
//     } catch (e) {
//       return false;
//     }
//   }
// }

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  HiveHelper hiveHelper = Get.put(HiveHelper.instance);
  await hiveHelper.initializeHive();
  Get.put(PushNotificationService());

  // Work Manager
  // if (!Platform.isIOS && !Platform.isMacOS) {
  //   await Workmanager().initialize(
  //     callBackDispacherBackground,
  //     isInDebugMode: kDebugMode,
  //   );
  //   await Workmanager().registerPeriodicTask(
  //     'work_manager_tasks',
  //     'work_backgournd_tasks',
  //     frequency: const Duration(hours: 6),
  //     initialDelay: const Duration(seconds: 20),
  //     constraints: Constraints(
  //       networkType: NetworkType.not_required,
  //     ),
  //   );
  // }

  //Override Handshake error for Test
  //Don't enable for release due to security concerns
  if (kDebugMode) {
    HttpOverrides.global = MyHttpOverrides();
  }

  runApp(
    DevicePreview(
      enabled: !kReleaseMode,
      builder: (context) => const MyApp(),
    ),
  );
}

class MyApp extends StatefulWidget {
  const MyApp({super.key, this.widget});

  final Widget? widget;

  @override
  State<MyApp> createState() => _MyAppState();
}

class _MyAppState extends State<MyApp> {
  @override
  Widget build(BuildContext context) {
    SystemChrome.setPreferredOrientations(
      [DeviceOrientation.portraitUp, DeviceOrientation.portraitDown],
    );
    return LayoutBuilder(
      builder: (context, constraints) {
        return ScreenUtilInit(
          builder: (context, child) => child!,
          designSize: const Size(390, 878),
          minTextAdapt: true,
          splitScreenMode: true,
          child: MaterialApp(
            builder: (context, child) {
              return ScrollConfiguration(
                behavior: MyBehavior(),
                child: DevicePreview.appBuilder(context, child),
              );
            },
            navigatorKey: NavigationService.navigatorKey,
            debugShowCheckedModeBanner: false,
            title: 'Saral Pathshala',
            theme: getBasicTheme(),
            home: widget.widget ?? const SplashScreen(),
            locale: DevicePreview.locale(context),
          ),
        );
      },
    );
  }
}

class NavigationService {
  static GlobalKey<NavigatorState> navigatorKey = GlobalKey<NavigatorState>();
}
