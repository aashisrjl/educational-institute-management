import 'dart:developer';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:package_info_plus/package_info_plus.dart';
import 'package:sikai/api/app_version_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/login/model/appversion_model.dart';
import 'package:sikai/src/splash/screen/splash_screen.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/logout_helper.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/url_launcher.dart';

Future<void> appUpdateDialogBox(
  BuildContext context, {
  required String appName,
  required bool isHardUpdate,
  required VoidCallback onCancel,
}) async {
  Future.delayed(const Duration(seconds: 1)).then((value) {
    showAnimatedDialogBox(
      context,
      barrierDismissable: isHardUpdate,
      hasDefaultActionButtons: false,
      child: PopScope(
        canPop: !isHardUpdate,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            GenericText(
              text: 'Update $appName?',
              hasLineHeight: false,
              textColor: ColorConstants.greyTextColor36,
              fontSize: 16.sp,
              isSemiBold: true,
            ),
            SizedBox(
              height: 16.h,
            ),
            GenericText(
              text:
                  '$appName recommends that you update to the latest version. You can now update to the latest version from your app store directly.',
              hasLineHeight: false,
              textColor: ColorConstants.greyTextColor2,
              fontSize: 13.sp,
            ),
            SizedBox(
              height: 10.h,
            ),
            Row(
              children: [
                Expanded(
                  child: isHardUpdate
                      ? const SizedBox()
                      : GenericButton(
                          buttonTitle: 'No thanks',
                          onPressed: () {
                            Navigator.pop(context);
                            onCancel.call();
                          },
                          buttonColor: Colors.transparent,
                          borderColor: Colors.transparent,
                          textColor: ColorConstants.greenTextColor,
                        ),
                ),
                SizedBox(
                  width: 5.w,
                ),
                Expanded(
                  child: GenericButton(
                    buttonHeight: 35.h,
                    buttonTitle: 'Update',
                    borderColor: ColorConstants.greenTextColor,
                    buttonColor: ColorConstants.greenTextColor,
                    onPressed: () async {
                      await launchAppStore();
                      await Future.delayed(const Duration(milliseconds: 1500),
                          () async {
                        await LogoutHelper().logout(context);
                        navigateAndRemoveAll(context, const SplashScreen());
                      });
                    },
                  ),
                )
              ],
            ),
            const Divider(),
            if (Platform.isAndroid) ...[
              Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  CustomSVGPicture.asset(
                    SvgConstants.playStore,
                    width: 24.r,
                  ),
                  SizedBox(
                    width: 10.w,
                  ),
                  GenericText(
                    text: 'Google Play Store',
                    fontSize: 18.sp,
                    textColor: ColorConstants.greyTextColor36,
                    hasLineHeight: false,
                    isMedium: true,
                  ),
                ],
              )
            ] else ...[
              Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  CustomSVGPicture.asset(
                    SvgConstants.appStore,
                    width: 24.r,
                  ),
                  SizedBox(
                    width: 10.w,
                  ),
                  GenericText(
                    text: 'App Store',
                    fontSize: 18.sp,
                    textColor: ColorConstants.greyTextColor36,
                    hasLineHeight: false,
                    isMedium: true,
                  ),
                ],
              )
            ]
          ],
        ),
      ),
    );
  });
}

Future<bool?> shouldUpdateApp(BuildContext context) async {
  try {
    PackageInfo packageInfo = await PackageInfo.fromPlatform();

    final versionNumber = packageInfo.buildNumber;
    final platform = Platform.isAndroid ? "android" : "IOS";

    log("The app version ===> $versionNumber");

    var response = await AppVersionApi().getAppVersion(
      currentVersion: versionNumber,
      platform: platform,
    );
    var appVersionModel = AppVersionModel.fromJson(response.data);

    switch (appVersionModel.update) {
      case UpdateType.hardUpdate:
        return true;
      case UpdateType.softUpdate:
        return false;
      case UpdateType.notRequired:
        return null;
      default:
        return null;
    }
  } catch (e) {
    debugPrint(e.toString());
    return null;
  }
}
