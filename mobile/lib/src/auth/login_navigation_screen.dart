import 'package:flutter/services.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/login/screen/login_screen.dart';
import 'package:sikai/src/auth/signup/screen/signup_screen.dart';
import 'package:sikai/src/auth/widgets/stacked_background_widget.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';

class LoginNavigationScreen extends StatelessWidget {
  const LoginNavigationScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: ColorConstants.whiteColor,
      appBar: AppBar(
        backgroundColor: ColorConstants.primaryColor,
        elevation: 0,
        systemOverlayStyle: SystemUiOverlayStyle.light.copyWith(
          statusBarColor: ColorConstants.primaryColor,
        ),
        toolbarHeight: 0,
      ),
      body: PopScope(
        canPop: false,
        onPopInvoked: (didPop) {
          showAnimatedDialogBox(
            context,
            child: GenericText(
              text: 'Are you sure you want to exit?',
              textColor: ColorConstants.greyColor27,
              fontSize: 14.sp,
            ),
            cancelText: 'Cancel',
            confirmText: 'Exit',
            cancelTextColor: ColorConstants.redTextColor,
            onPressed: () async {
              Navigator.pop(context);
              SystemChannels.platform.invokeMethod('SystemNavigator.pop');
            },
          );
        },
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            SizedBox(
              height: 140.h,
              child: const StackedBackground(),
            ),
            const Spacer(),
            Image.asset(
              PngConstants.sikaaiLogoPng,
              width: 236.w,
              height: 74.h,
            ),
            SizedBox(
              height: 97.h,
            ),
            Padding(
              padding: EdgeInsets.symmetric(horizontal: 20.w),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  GenericText(
                    text: 'Don’t have an account?',
                    fontSize: 16.sp,
                    textColor: ColorConstants.greyColor18,
                    isMedium: true,
                  ),
                  SizedBox(
                    height: 16.h,
                  ),
                  GenericButton(
                    buttonTitle: 'Register'.toUpperCase(),
                    onPressed: () {
                      navigateReplacement(context, const SignupScreen());
                    },
                    fontSize: 16.sp,
                    isSemiBold: true,
                  ),
                  SizedBox(
                    height: 16.h,
                  ),
                  GenericButton(
                    buttonTitle: 'Login'.toUpperCase(),
                    onPressed: () {
                      navigateReplacement(context, const LoginScreen());
                    },
                    buttonColor: ColorConstants.lightPrimaryColor,
                    textColor: ColorConstants.primaryColor,
                    fontSize: 16.sp,
                    isSemiBold: true,
                  ),
                ],
              ),
            ),
            const Spacer(),
            RotatedBox(
              quarterTurns: 2,
              child: SizedBox(
                height: 140.h,
                child: const StackedBackground(),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
