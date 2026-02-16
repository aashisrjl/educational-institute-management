import 'package:get/get.dart';
import 'package:sikai/api/verify_email_api.dart';
import 'package:sikai/api/verify_otp_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/reset_password/screen/mobile_verfication_screen.dart';
import 'package:sikai/src/services/cmat_kumat/controller/timer_controller.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ResetPasswordController extends GetxController {
  var isLoading = false.obs;
  resetPassword(
    BuildContext context,
    String email,
  ) async {
    await showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        isLogin: true,
        func: () async {
          var response = await RestPasswordApi().resetPassword(email);
          if (response.runtimeType != CustomException) {
            isLoading.value = false;
            return response;
          }
          return response;
        },
        secondFunc: () async {
          showAnimatedDialogBox(
            context,
            child: Column(
              children: [
                CustomSVGPicture.asset(
                  SvgConstants.successIcon,
                  height: 50.w,
                  width: 50.w,
                  color: ColorConstants.primaryColor,
                ),
                SizedBox(height: 12.h),
                GenericText(
                  text: 'OTP Verification',
                  textColor: ColorConstants.greyColor27,
                  fontSize: 16.sp,
                  isSemiBold: true,
                  hasLineHeight: false,
                ),
                SizedBox(height: 12.h),
                Center(
                  child: GenericText(
                    text:
                        'We have sent a verification OTP to your email. Follow the instruction in email to reset your password.',
                    textColor: ColorConstants.greyColor27,
                    fontSize: 14.sp,
                  ),
                ),
                SizedBox(height: 16.h),
                Row(
                  children: [
                    const Spacer(),
                    GenericButton(
                      buttonTitle: 'Verify OTP   ',
                      buttonHeight: 40.h,
                      buttonWidth: 150.w,
                      fontSize: 16.sp,
                      textColor: ColorConstants.whiteColor,
                      onPressed: () {
                        Navigator.pop(context);
                        navigate(
                          context,
                          MobileVerificationScreen(
                            email: email,
                            verificationType:
                                OtpVerificationType.forgetPassword,
                          ),
                        );
                      },
                    ),
                    const Spacer(),
                  ],
                ),
              ],
            ),
            hasOutlinePadding: true,
            hasDefaultActionButtons: false,
          );
        },
        title: '',
      ),
    );
  }

  resendResetPassword(
    BuildContext context,
    String email,
    TimerController timerController,
  ) async {
    await showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        isLogin: true,
        func: () async {
          var response = await VerifyOtpApi().resendOtp(email);
          if (response.runtimeType != CustomException) {
            isLoading.value = false;
            return response;
          }
          return response;
        },
        secondFunc: () async {
          showAnimatedDialogBox(
            context,
            child: Column(
              children: [
                CustomSVGPicture.asset(
                  SvgConstants.successIcon,
                  height: 50.w,
                  width: 50.w,
                  color: ColorConstants.primaryColor,
                ),
                SizedBox(height: 12.h),
                GenericText(
                  text: 'OTP Verification',
                  textColor: ColorConstants.greyColor27,
                  fontSize: 16.sp,
                  isSemiBold: true,
                  hasLineHeight: false,
                ),
                SizedBox(height: 12.h),
                GenericText(
                  text: 'We have sent a verification OTP to your email.',
                  textColor: ColorConstants.greyColor27,
                  fontSize: 14.sp,
                ),
                SizedBox(height: 16.h),
                Row(
                  children: [
                    const Expanded(
                      child: SizedBox(),
                    ),
                    Expanded(
                      child: GenericButton(
                        buttonTitle: 'Close',
                        buttonHeight: 40.h,
                        fontSize: 16.sp,
                        textColor: ColorConstants.whiteColor,
                        onPressed: () async {
                          timerController.startOtpTimer(120);
                          Navigator.pop(context);
                        },
                      ),
                    ),
                    const Expanded(
                      child: SizedBox(),
                    ),
                  ],
                ),
              ],
            ),
            hasOutlinePadding: true,
            hasDefaultActionButtons: false,
          );
        },
        title: '',
      ),
    );
  }
}
