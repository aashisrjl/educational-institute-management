import 'package:get/get.dart';
import 'package:pin_code_fields/pin_code_fields.dart';
import 'package:sikai/api/verify_otp_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/generic_welcome_navigation_widget.dart';
import 'package:sikai/extension/form_extension.dart';
import 'package:sikai/src/auth/login/screen/login_screen.dart';
import 'package:sikai/src/auth/reset_password/controller/reset_password_controller.dart';
import 'package:sikai/src/menus/change_password/screen/change_password_screen.dart';
import 'package:sikai/src/services/cmat_kumat/controller/timer_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/validator.dart';

class MobileVerificationScreen extends StatefulWidget {
  final String email;
  final OtpVerificationType verificationType;

  final String? otp; //To be removed in Live

  const MobileVerificationScreen({
    required this.email,
    required this.verificationType,
    this.otp,
    Key? key,
  }) : super(key: key);

  @override
  State<MobileVerificationScreen> createState() =>
      _MobileVerificationScreenState();
}

class _MobileVerificationScreenState extends State<MobileVerificationScreen> {
  final TextEditingController otpController = TextEditingController();
  late final ResetPasswordController _resetPasswordController;
  late TimerController timerController;
  final _formKey = GlobalKey<FormState>();
  @override
  void initState() {
    super.initState();
    otpController.text = widget.otp ?? "";
    timerController = Get.put(
      TimerController(
        context: context,
      ),
    );
    _resetPasswordController = Get.put(ResetPasswordController());
    timerController.startOtpTimer(120);
  }

  @override
  void dispose() {
    Get.delete<TimerController>();
    Get.delete<ResetPasswordController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: GenericScaffold(
        willPopScope: () {
          Get.delete<TimerController>();
          Get.delete<ResetPasswordController>();
          if (!Navigator.of(context).canPop()) {
            navigateAndRemoveAll(
              context,
              const LoginScreen(),
            );
          }
          return Future.value(true);
        },
        hasToolbarHeight: true,
        getxController: () {
          Get.delete<TimerController>();
          Get.delete<ResetPasswordController>();
          if (context.mounted) {
            Navigator.pop(context);
          }
        },
        child: SingleChildScrollView(
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SizedBox(height: 20.h),
                GestureDetector(
                  onTap: () {
                    if (Navigator.of(context).canPop()) {
                      Navigator.pop(context);
                    } else {
                      navigateToWelcomeSheet(context);
                    }
                  },
                  child: Align(
                    alignment: Alignment.centerLeft,
                    child: Icon(
                      Icons.adaptive.arrow_back,
                    ),
                  ),
                ),
                SizedBox(height: 36.h),
                Align(
                  alignment: Alignment.centerLeft,
                  child: GenericText(
                    text: 'Enter OTP',
                    isSemiBold: true,
                    fontSize: 26.sp,
                    hasLineHeight: false,
                  ),
                ),
                SizedBox(
                  height: 25.h,
                ),
                GenericText(
                  text: 'Code has been sent to ${widget.email}',
                  fontSize: 14.sp,
                ),
                SizedBox(
                  height: 20.h,
                ),
                Center(
                  child: CustomSVGPicture.asset(
                    SvgConstants.otpIcon,
                    width: 244.w,
                  ),
                ),
                SizedBox(
                  height: 15.h,
                ),
                Padding(
                  padding: EdgeInsets.symmetric(
                    horizontal: 20.w,
                  ),
                  child: PinCodeTextField(
                    appContext: context,
                    length: 6,
                    enableActiveFill: true,
                    obscureText: false,
                    animationType: AnimationType.fade,
                    animationCurve: Curves.easeInOut,
                    animationDuration: const Duration(milliseconds: 300),
                    validator: (v) =>
                        Validation().validateOTP(v.toString(), context),
                    pinTheme: PinTheme(
                      activeColor: ColorConstants.pinFiledColor,
                      inactiveColor: ColorConstants.pinFiledColor,
                      selectedColor: ColorConstants.pinFiledColor,
                      activeFillColor: ColorConstants.pinFiledColor,
                      selectedFillColor: ColorConstants.pinFiledColor,
                      inactiveFillColor: ColorConstants.pinFiledColor,
                      shape: PinCodeFieldShape.box,
                      borderRadius: BorderRadius.circular(10),
                      fieldHeight: 50.w,
                      fieldWidth: 50.w,
                    ),
                    cursorColor: Colors.black,
                    controller: otpController,
                    keyboardType: TextInputType.number,
                    enablePinAutofill: true,
                    onCompleted: (v) {},
                    onChanged: (value) {
                      debugPrint(value);
                    },
                    beforeTextPaste: (text) {
                      //if you return true then it will show the paste confirmation dialog. Otherwise if false, then nothing will happen.
                      //but you can show anything you want here, like your pop up saying wrong paste format or etc
                      return true;
                    },
                  ),
                ),
                SizedBox(height: 20.h),
                GenericButton(
                  buttonTitle: 'Verify OTP',
                  onPressed: () async {
                    if (_formKey.currentState!.saveAndValidate()) {
                      await showCustomDialog(
                        context,
                        widget: ShowAlertDialogBox(
                          isLogin: false,
                          autoDismiss: false,
                          func: () async {
                            var response = VerifyOtpApi().verifyOtp(
                              otpController.text,
                              widget.email,
                            );

                            return response;
                          },
                          successWidget: Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              CustomSVGPicture.asset(
                                SvgConstants.userVerified,
                                height: 200.h,
                                width: 200.h,
                              ),
                              SizedBox(
                                height: 16.h,
                              ),
                              const GenericText(
                                text: "Succesfully Verified",
                                fontSize: 16,
                                isBold: true,
                                textColor: ColorConstants.greenTextColor,
                              ),
                              SizedBox(
                                height: 16.h,
                              ),
                              GenericButton(
                                buttonTitle: widget.verificationType ==
                                        OtpVerificationType.verifyUser
                                    ? "Login"
                                    : "Continue",
                                onPressed: () {
                                  if (widget.verificationType ==
                                      OtpVerificationType.forgetPassword) {
                                    navigate(
                                      context,
                                      ChangePasswordScreen(
                                        email: widget.email,
                                        otp: otpController.text,
                                        isReset: true,
                                      ),
                                    );
                                  } else if (widget.verificationType ==
                                      OtpVerificationType.verifyUser) {
                                    navigateAndRemoveAll(
                                        context, const LoginScreen());
                                  } else {
                                    navigate(
                                      context,
                                      ChangePasswordScreen(
                                        email: widget.email,
                                        otp: otpController.text,
                                        isReset: true,
                                      ),
                                    );
                                  }
                                },
                              ),
                            ],
                          ),
                          failureWidget: Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              CustomSVGPicture.asset(
                                SvgConstants.verificationFail,
                                height: 200.h,
                                width: 200.h,
                              ),
                              SizedBox(
                                height: 16.h,
                              ),
                              const GenericText(
                                text: "Verification Failed",
                                fontSize: 16,
                                isBold: true,
                                textColor: ColorConstants.redTextColor,
                              ),
                              SizedBox(
                                height: 16.h,
                              ),
                              GenericButton(
                                buttonTitle: "Try Again",
                                onPressed: () {
                                  Navigator.pop(context);
                                  otpController.clear();
                                },
                              ),
                            ],
                          ),
                          title: '',
                        ),
                      );
                    }
                  },
                ),
                SizedBox(
                  height: 16.h,
                ),
                SizedBox(
                  height: 25.h,
                ),
                Align(
                  alignment: Alignment.bottomCenter,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      timerController.obx(
                        (state) => InkWell(
                          onTap: state.toString().trim() == '00:00'
                              ? () {
                                  _resetPasswordController.resendResetPassword(
                                    context,
                                    widget.email,
                                    timerController,
                                  );
                                }
                              : null,
                          child: Wrap(
                            alignment: WrapAlignment.center,
                            children: [
                              CustomSVGPicture.asset(
                                SvgConstants.refreshIcon,
                                width: 11.636.w,
                              ),
                              SizedBox(
                                width: 8.w,
                              ),
                              GenericText(
                                text: 'Re-send OTP ',
                                fontSize: 13.sp,
                                textColor: state.toString().trim() == '00:00'
                                    ? ColorConstants.primaryColor
                                    : ColorConstants.greyTextColor52,
                                isSemiBold: state.toString().trim() == '00:00'
                                    ? true
                                    : false,
                                hasLineHeight: false,
                              ),
                              Center(
                                child: RichText(
                                  text: TextSpan(
                                    children: [
                                      TextSpan(
                                        text: '( ',
                                        style:
                                            state.toString().trim() == '00:00'
                                                ? getSemiBoldStyle(
                                                    fontSize: 13.sp,
                                                    color: ColorConstants
                                                        .greyTextColor65,
                                                    hasLineHeight: false,
                                                  )
                                                : getMediumStyle(
                                                    fontSize: 13.sp,
                                                    color: ColorConstants
                                                        .greyTextColor52,
                                                    hasLineHeight: false,
                                                  ),
                                      ),
                                      TextSpan(
                                        text: state,
                                        style: state.toString().trim() ==
                                                '00:00'
                                            ? getSemiBoldStyle(
                                                fontSize: 13.sp,
                                                color: ColorConstants
                                                    .greyTextColor65,
                                                hasLineHeight: false,
                                              )
                                            : getMediumStyle(
                                                fontSize: 13.sp,
                                                color:
                                                    ColorConstants.redTextColor,
                                                hasLineHeight: false,
                                              ),
                                      ),
                                      TextSpan(
                                        text: ' )',
                                        style:
                                            state.toString().trim() == '00:00'
                                                ? getSemiBoldStyle(
                                                    fontSize: 13.sp,
                                                    color: ColorConstants
                                                        .greyTextColor65,
                                                    hasLineHeight: false,
                                                  )
                                                : getMediumStyle(
                                                    fontSize: 13.sp,
                                                    color: ColorConstants
                                                        .greyTextColor52,
                                                    hasLineHeight: false,
                                                  ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                        onLoading: Center(
                          child: LoadingAnimationWidget.loadingAnimation(
                            color: ColorConstants.primaryColor,
                            size: 15.h,
                          ),
                        ),
                        onError: (error) => const Center(
                          child: GenericText(
                            text: 'Ops!! Something Went Wrong.',
                            fontSize: 16,
                            isMedium: true,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

enum OtpVerificationType {
  forgetPassword,
  verifyUser;
}
