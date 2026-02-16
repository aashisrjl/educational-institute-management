
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/services/notification_service.dart';
import 'package:sikai/services/permission_service.dart';
import 'package:sikai/src/auth/login_navigation_screen.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/secure_storage_client.dart';
import 'package:sikai/utils/svg_pictures.dart';

class PermissionScreen extends StatelessWidget {
  final Widget? gotToScreen;

  PermissionScreen({super.key, this.gotToScreen});

  final secureClient = SecureClient.instance;

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      bottomWidget: Padding(
        padding: EdgeInsets.symmetric(
          horizontal: 20.w,
          vertical: 10.h,
        ),
        child: Row(
          children: [
            GenericButton(
              buttonWidth: 165.w,
              buttonTitle: 'Cancel',
              borderColor: Colors.transparent,
              buttonColor: ColorConstants.redColor8,
              textColor: ColorConstants.redColor,
              onPressed: () async {
                var secureClient = SecureClient.instance;
                await secureClient.writeSecureValue(
                  value: 'false',
                  key: SecureConstants.onboardingKey,
                );
                if (context.mounted) {
                  navigateAndRemoveAll(
                    context,
                    const LoginNavigationScreen(),
                  );
                }
              },
            ),
            const Spacer(),
            GenericButton(
              buttonWidth: 165.w,
              buttonTitle: 'Allow',
              onPressed: () async {
                try {
                  var secureClient = SecureClient.instance;
                  var notificationsPlugin = FlutterLocalNotificationsPlugin();
                  await NotificationService().requestPermissions(
                    notificationsPlugin: notificationsPlugin,
                  );
                  await GenericPermissionHandler()
                      .requestPermission(type: PermissionType.cameraPermission);
                  await GenericPermissionHandler().requestStorage();
                  await secureClient.writeSecureValue(
                    value: 'false',
                    key: SecureConstants.onboardingKey,
                  );
                } catch (e) {
                  debugPrint(e.toString());
                }
                if (context.mounted) {
                  if (gotToScreen != null) {
                    navigateAndRemoveAll(context, gotToScreen!);
                  } else {
                    await secureClient.writeSecureValue(
                      value: 'true',
                      key: SecureConstants.onboardingKey,
                    );
                    navigateAndRemoveAll(
                        context, const LoginNavigationScreen());
                  }
                }
              },
            ),
          ],
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SizedBox(height: 85.h),
          Center(
            child: Image.asset(
              PngConstants.sikaaiLogoPng,
              height: 52.h,
            ),
          ),
          SizedBox(height: 24.h),
          const GenericText(
            text: 'Dear User',
            isSemiBold: true,
            fontSize: 16,
            textColor: ColorConstants.primaryColor,
            hasLineHeight: false,
          ),
          SizedBox(height: 8.h),
          const GenericText(
            text:
                'Please provide us with following permissions for seamless application process.',
            fontSize: 14,
            textColor: ColorConstants.greyTextColor36,
          ),
          SizedBox(height: 32.h),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              CustomSVGPicture.asset(SvgConstants.cameraIcon,
                  height: 20.h, color: ColorConstants.primaryColor),
              SizedBox(width: 8.w),
              const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  GenericText(
                    text: 'Camera',
                    isMedium: true,
                    fontSize: 14,
                    hasLineHeight: false,
                  ),
                  GenericText(
                    text: '- Camera access for pictures',
                    textColor: ColorConstants.greyTextColor36,
                    hasLineHeight: false,
                  ),
                ],
              ),
            ],
          ),
          SizedBox(height: 16.h),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              CustomSVGPicture.asset(SvgConstants.mediaIcon,
                  height: 20.h, color: ColorConstants.primaryColor),
              SizedBox(width: 8.w),
              const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  GenericText(
                    text: 'Media',
                    isMedium: true,
                    fontSize: 14,
                    hasLineHeight: false,
                  ),
                  GenericText(
                    text: '- For storing app data',
                    textColor: ColorConstants.greyTextColor36,
                    hasLineHeight: false,
                  ),
                ],
              ),
            ],
          ),
          SizedBox(height: 16.h),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              CustomSVGPicture.asset(
                SvgConstants.notificationIcon,
                height: 20.h,
                color: ColorConstants.primaryColor,
              ),
              SizedBox(width: 8.w),
              const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  GenericText(
                    text: 'Notification',
                    isMedium: true,
                    fontSize: 14,
                    hasLineHeight: false,
                  ),
                  GenericText(
                    text: '- Notification access for in-app changes',
                    textColor: ColorConstants.greyTextColor36,
                    hasLineHeight: false,
                  ),
                ],
              ),
            ],
          ),
        ],
      ),
    );
  }
}
