// ignore_for_file: use_build_context_synchronously

import 'dart:async';

import 'package:flutter/services.dart';
import 'package:flutter_spinkit/flutter_spinkit.dart';
import 'package:get/get.dart';
import 'package:package_info_plus/package_info_plus.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/main.dart';
import 'package:sikai/services/push_notification_service.dart';
import 'package:sikai/src/auth/login/controller/login_controller.dart';
import 'package:sikai/src/auth/login/screen/login_screen.dart';
import 'package:sikai/src/dashboard/screens/dashboard_screen.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/src/onboarding/screens/onboarding_screen.dart';
import 'package:sikai/src/splash/controller/persistance_controller.dart';
import 'package:sikai/src/splash/controller/version_controller.dart';
import 'package:sikai/src/splash/widget/loading_painter.dart';
import 'package:sikai/utils/custom_app_update_dialog.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/secure_storage_client.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  late final PersistanceController persistanceController;
  late final LoginController loginController;
  late final VersionContoller versionContoller;
  late final ProfileController _profileController;
  var secureClient = SecureClient.instance;

  @override
  void initState() {
    super.initState();
    Get.put(PushNotificationService()).registerNotification();
    persistanceController = Get.put(PersistanceController());
    loginController = Get.put(LoginController());
    versionContoller = Get.put(VersionContoller());
    _profileController = Get.put(ProfileController());
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      var needUpdate = await shouldUpdateApp(
        NavigationService.navigatorKey.currentState!.context,
      );

      PackageInfo packageInfo = await PackageInfo.fromPlatform();

      if (needUpdate != null) {
        if (context.mounted) {
          await appUpdateDialogBox(
            context,
            appName: packageInfo.appName,
            isHardUpdate: needUpdate,
            onCancel: () {
              timer();
            },
          );
        }
      } else {
        timer();
      }
    });
  }

  timer() async {
    await persistanceController.persistance();

    Timer(const Duration(seconds: 2), () async {
      var isPersistant = persistanceController.persistanceData;
      if (isPersistant.length > 2 &&
          isPersistant[SecureConstants.tokenKey] != null &&
          isPersistant[SecureConstants.refreshTokenKey] != null &&
          isPersistant[SecureConstants.loggedInStatusKey].toString() ==
              'true') {
        await _profileController.profile();
        // await _aboutUsMediaController.fetchAboutUs();
        // await _aboutUsController.fetchAboutUs();
        // await _contactusController.fetchContactUs();
        navigateAndRemoveAll(context, const DashboardScreen());
      } else {
        // await secureClient.deleteSecureValue(key: SecureConstants.remebermeKey);
        // await secureClient.deleteSecureValue(key: SecureConstants.usernameKey);

        var data = await secureClient.getSecureValue(
          key: SecureConstants.onboardingKey,
        );
        if (data == null && mounted) {
          navigateAndRemoveAll(
            context,
            const OnboardingScreen(),
          );
        } else if (mounted && data?.toLowerCase() == 'true') {
          navigateAndRemoveAll(
            context,
            const LoginScreen(),
          );
        } else {
          navigateAndRemoveAll(
            context,
            const OnboardingScreen(),
          );
        }
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: const SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: Colors.transparent,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      child: Scaffold(
        // hasToolbarHeight: true,
        // hasAppbar: true,
        backgroundColor: ColorConstants.backgroundColor,
        bottomNavigationBar: SizedBox(
          height: 40.h,
          child: Align(
            alignment: Alignment.bottomCenter,
            child: versionContoller.obx(
              (state) => Padding(
                padding: EdgeInsets.only(bottom: 10.0.h),
                child: GenericText(
                  text: 'Version $state',
                  fontSize: 14,
                  textColor: ColorConstants.blackColor.withOpacity(
                    0.64,
                  ),
                ),
              ),
            ),
          ),
        ),
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Center(
                child: Image.asset(
                  PngConstants.sikaaiLogoTransparentPng,
                  height: 74.h,
                  width: 236.w,
                ),
              ),
              SizedBox(
                height: 24.h,
              ),
              // const SplashLoading(),
              SpinKitFadingCircle(
                color: ColorConstants.primaryColor,
                size: 40.w,
              )
            ],
          ),
        ),
      ),
    );
  }
}

class SplashLoading extends StatefulWidget {
  const SplashLoading({
    super.key,
  });

  @override
  State<SplashLoading> createState() => _SplashLoadingState();
}

class _SplashLoadingState extends State<SplashLoading>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;

  @override
  void initState() {
    _controller = AnimationController(
      value: 0,
      duration: const Duration(milliseconds: 5000),
      vsync: this,
    )..repeat();
    super.initState();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ColoredBox(
      color: Colors.red,
      child: RotationTransition(
        turns: Tween(begin: 0.0, end: 1.0).animate(_controller),
        child: CustomPaint(
          painter: LoadingPainter(),
          // foregroundPainter: ForegroundPainter(),
          // size: Size(80.w, 80.w),
          child: Container(),
        ),
      ),
    );
  }
}
