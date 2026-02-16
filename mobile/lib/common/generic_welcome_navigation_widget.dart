import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/login_navigation_screen.dart';
import 'package:sikai/utils/custom_model_bottom_sheet.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';

class WelcomeScreenNavigationWidget extends StatelessWidget {
  const WelcomeScreenNavigationWidget({
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    return IconButton(
      padding: EdgeInsets.zero,
      constraints: const BoxConstraints(),
      style: IconButton.styleFrom(
        padding: EdgeInsets.zero,
      ),
      onPressed: () {
        navigateToWelcomeSheet(context);
      },
      icon: const Icon(
        Icons.arrow_back,
      ),
    );
  }
}

Future<dynamic> navigateToWelcomeSheet(BuildContext context) {
  return showCustomModelSheet(
    context: context,
    child: Container(
      color: ColorConstants.whiteColor,
      padding: EdgeInsets.only(
        top: 22.h,
        bottom: 10.h,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Center(
            child: Container(
              decoration: const BoxDecoration(
                color: ColorConstants.primaryColor,
                shape: BoxShape.circle,
              ),
              padding: EdgeInsets.all(15.r),
              child: Icon(
                Icons.warning_amber_rounded,
                color: ColorConstants.lightPrimaryColor,
                size: 30.r,
              ),
            ),
          ),
          SizedBox(
            height: 10.h,
          ),
          Center(
            child: GenericText(
              text: 'Go Back',
              fontSize: 18.sp,
              isSemiBold: true,
            ),
          ),
          SizedBox(
            height: 5.h,
          ),
          Center(
            child: GenericText(
              text: 'Do you want to go back to Welcome screen?',
              fontSize: 16.sp,
            ),
          ),
          SizedBox(
            height: 20.h,
          ),
          const Divider(),
          Row(
            children: [
              Expanded(
                child: GenericButton(
                  buttonHeight: 35.h,
                  fontSize: 14.sp,
                  buttonTitle: 'Cancel',
                  borderColor: ColorConstants.redButtonColor,
                  buttonColor: ColorConstants.redButtonColor,
                  textColor: ColorConstants.redTextColor,
                  onPressed: () {
                    Navigator.pop(context);
                  },
                ),
              ),
              SizedBox(
                width: 25.w,
              ),
              Expanded(
                child: GenericButton(
                  buttonHeight: 35.h,
                  fontSize: 14.sp,
                  buttonTitle: 'Go back',
                  onPressed: () {
                    navigateAndRemoveAll(
                      context,
                      const LoginNavigationScreen(),
                    );
                  },
                ),
              ),
            ],
          ),
        ],
      ),
    ),
    contentPadding: EdgeInsets.zero,
    hasTransparentBackground: false,
    hasDefaultButtons: false,
    barrierDismissible: false,
  );
}
