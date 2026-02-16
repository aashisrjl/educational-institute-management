// ignore_for_file: avoid_dynamic_calls, use_build_context_synchronously

import 'package:get/get.dart';
import 'package:get/get_rx/get_rx.dart';
import 'package:sikai/api/login_api.dart';
import 'package:sikai/api/verify_otp_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/src/auth/reset_password/screen/mobile_verfication_screen.dart';
import 'package:sikai/src/dashboard/screens/dashboard_screen.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/secure_storage_client.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/sikaai_client.dart';
import 'package:sikai/utils/svg_pictures.dart';

class LoginController extends GetxController {
  // late final SikaaiClient _sikaaiClient;
  bool isLoading = false.obs();
  ValueNotifier<bool> recaptchaValidate = ValueNotifier<bool>(false);
  late final ProfileController _profileController;

  // late final AboutUsMediaController _aboutUsMediaController;
  // late final AboutUsController _aboutUsController;
  // late final ContactusController _contactusController;
  final _secureClient = SecureClient.instance;

  @override
  void onInit() {
    super.onInit();
    // _sikaaiClient = Get.put(SikaaiClient());
    _profileController = Get.put(ProfileController());
    // _aboutUsMediaController = Get.put(AboutUsMediaController());
    // _aboutUsController = Get.put(AboutUsController());
    // _contactusController = Get.put(ContactusController());
  }

  login(
    BuildContext context,
    String email,
    String password, {
    bool persistance = false,
  }) async {
    await showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        func: () async {
          var response = await LoginApi().login(
            email,
            password,
          );
          if (response.runtimeType != CustomException) {
            response = await _profileController.profile();

            return response;
          } else {
            CustomException customException = response;
            if (customException.message.contains('not activated')) {
              Future.delayed(const Duration(milliseconds: 600)).then(
                (value) => showAnimatedDialogBox(
                  context,
                  child: AnimatedDialogBox(
                    title: 'Verification',
                    svgIcon: SvgConstants.warningIcon,
                    svgColor: ColorConstants.primaryColor,
                    isSuccess: false,
                    children: [
                      GenericText(
                        text:
                            'This email is not verified yet, please verify OTP sent to your email or phone number to continue.',
                        textColor: ColorConstants.greyColor27,
                        fontSize: 14.sp,
                        textAlign: TextAlign.center,
                      ),
                      SizedBox(height: 16.h),
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.center,
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Expanded(
                            child: GenericButton(
                              buttonTitle: 'Verify',
                              buttonHeight: 40.h,
                              fontSize: 16.sp,
                              isSemiBold: true,
                              textColor: ColorConstants.whiteColor,
                              onPressed: () async {
                                Navigator.pop(context);
                                await showCustomDialog(
                                  context,
                                  widget: ShowAlertDialogBox(
                                    func: () async {
                                      var response =
                                          await VerifyOtpApi().resendOtp(email);
                                      if (response.runtimeType ==
                                          CustomException) {
                                        CustomException customException =
                                            response;
                                        if (customException.message.contains(
                                          'Request was throttled',
                                        )) {
                                          Future.delayed(
                                            const Duration(
                                              milliseconds: 600,
                                            ),
                                          ).then(
                                            (value) => showAnimatedDialogBox(
                                              context,
                                              hasDefaultActionButtons: false,
                                              child: AnimatedDialogBox(
                                                title: 'Failure',
                                                isSuccess: false,
                                                children: [
                                                  GenericText(
                                                    text:
                                                        'Verification attempt failed because of too many attemps, Please wait for a few minutes before attempting again ',
                                                    textColor: ColorConstants
                                                        .greyColor27,
                                                    fontSize: 14.sp,
                                                    textAlign: TextAlign.center,
                                                  ),
                                                  SizedBox(height: 16.h),
                                                  Row(
                                                    children: [
                                                      Expanded(
                                                        child: GenericButton(
                                                          buttonTitle: 'Close',
                                                          buttonHeight: 40.h,
                                                          fontSize: 16.sp,
                                                          onPressed: () {
                                                            Navigator.pop(
                                                              context,
                                                            );
                                                          },
                                                        ),
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                              ),
                                            ),
                                          );
                                          return null;
                                        }
                                        return response;
                                      } else {
                                        Future.delayed(
                                          const Duration(
                                            milliseconds: 600,
                                          ),
                                        ).then(
                                          (value) => showAnimatedDialogBox(
                                            context,
                                            child: AnimatedDialogBox(
                                              title: 'Verification Email',
                                              children: [
                                                GenericText(
                                                  text:
                                                      'A verification email has been sent to $email. Please follow the instructions in the email to verify your account.',
                                                  textColor: ColorConstants
                                                      .greyColor27,
                                                  fontSize: 14.sp,
                                                  textAlign: TextAlign.center,
                                                ),
                                                SizedBox(height: 16.h),
                                                Row(
                                                  children: [
                                                    Expanded(
                                                      child: GenericButton(
                                                        buttonTitle: 'Okay',
                                                        buttonHeight: 40.h,
                                                        fontSize: 16.sp,
                                                        onPressed: () {
                                                          Navigator.pop(
                                                            context,
                                                          );
                                                          navigate(
                                                            context,
                                                            MobileVerificationScreen(
                                                              email: email,
                                                              verificationType:
                                                                  OtpVerificationType
                                                                      .verifyUser,
                                                            ),
                                                          );
                                                        },
                                                      ),
                                                    ),
                                                  ],
                                                ),
                                              ],
                                            ),
                                            hasOutlinePadding: true,
                                            hasDefaultActionButtons: false,
                                          ),
                                        );

                                        return null;
                                      }
                                    },
                                    title: '',
                                  ),
                                );
                              },
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                  hasOutlinePadding: true,
                  hasDefaultActionButtons: false,
                ),
              );
              return null;
            } else {
              CustomException genericException = CustomException(
                'Username or Password is incorrect.',
              );

              return genericException;
            }
          }
        },
        secondFunc: () async {
          if (persistance) {
            await _secureClient.writeSecureValue(
              key: SecureConstants.usernameKey,
              value: email,
            );
            await _secureClient.writeSecureValue(
              key: SecureConstants.remebermeKey,
              value: 'true',
            );
            await _secureClient.writeSecureValue(
              key: SecureConstants.tokenKey,
              value: SikaaiClient.token,
            );
            await _secureClient.writeSecureValue(
              key: SecureConstants.refreshTokenKey,
              value: SikaaiClient.refresh,
            );

            await _secureClient.writeSecureValue(
              key: SecureConstants.loggedInStatusKey,
              value: 'true',
            );
          } else {
            await _secureClient.writeSecureValue(
              key: SecureConstants.remebermeKey,
              value: 'false',
            );
            await _secureClient.deleteSecureValue(
              key: SecureConstants.tokenKey,
            );
            await _secureClient.writeSecureValue(
              key: SecureConstants.loggedInStatusKey,
              value: 'false',
            );
          }

          await navigateAndRemoveAll(
            context,
            const DashboardScreen(),
          );
        },
        title: '',
        isLogin: true,
      ),
    );
  }
}

class AnimatedDialogBox extends StatelessWidget {
  final String title;
  final List<Widget>? children;
  final bool isSuccess;
  final String? svgIcon;
  final Color? svgColor;

  const AnimatedDialogBox({
    super.key,
    required this.title,
    this.isSuccess = true,
    this.children,
    this.svgIcon,
    this.svgColor,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        CustomSVGPicture.asset(
          svgIcon ??
              (isSuccess ? SvgConstants.successIcon : SvgConstants.failureIcon),
          height: 50.w,
          width: 50.w,
          color: svgColor ??
              (isSuccess
                  ? ColorConstants.greenTextColor
                  : ColorConstants.redColor),
        ),
        SizedBox(height: 12.h),
        GenericText(
          text: title,
          textColor: ColorConstants.greyColor27,
          fontSize: 16.sp,
          isBold: true,
          hasLineHeight: false,
        ),
        SizedBox(height: 5.h),
        Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          mainAxisSize: MainAxisSize.min,
          children: children ?? [],
        ),
      ],
    );
  }
}
