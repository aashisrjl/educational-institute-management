// ignore_for_file: avoid_dynamic_calls
import 'package:get/get.dart';
import 'package:sikai/api/signup_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/login/controller/login_controller.dart';
import 'package:sikai/src/auth/reset_password/screen/mobile_verfication_screen.dart';
import 'package:sikai/src/auth/signup/controller/signup_form_controller.dart';
import 'package:sikai/src/auth/signup/model/signup_model.dart';
import 'package:sikai/src/menus/privacy_policy/screen/privacy_policy_screen.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/show_loading.dart';

class SignupController extends GetxController {
  var isLoading = false.obs;
  var signupModel = SignupModel().obs;
  late final SignupFormController signupFormController;

  @override
  void onInit() {
    super.onInit();
    signupFormController = Get.put(SignupFormController());
  }

  signupController(BuildContext context,) async {
    var agreed = await navigate(
      context,
      const PrivacyPolicyScreen(
        isForSignup: true,
      ),);

    if (agreed != true) return;
    await showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        func: () async {
          var response = await SignupApi().signup(
            signupFormController.signupFormModel.value,
          );
          if (response.runtimeType != CustomException) {
            if (response.statusCode! >= 200 && response.statusCode! < 300) {
              if (response.data != null) {
                signupModel.value = SignupModel.fromJson(response.data);
              } else {
                isLoading.value = false;
              }
            } else {
              isLoading.value = false;
            }
          }
          return response;
        },
        secondFunc: () async {
          showAnimatedDialogBox(
            context,
            hasDefaultActionButtons: false,
            child: AnimatedDialogBox(
              title: 'Registration',
              isSuccess: true,
              children: [
                GenericText(
                  text:
                  // 'A verification email has been successfully send to ${signupModel.value.data?.first.user?.email ?? 'your account'}. Please follow the instruction received to complete your signup.',
                  "A verification code has been sent successfully to ${signupModel
                      .value.data?.user?.email ??
                      "your email"}. Please continue to complete your signup",
                  textColor: ColorConstants.greyColor27,
                  fontSize: 14.sp,
                  textAlign: TextAlign.center,
                ),
                SizedBox(height: 16.h),
                Row(
                  children: [
                    Expanded(
                      child: GenericButton(
                        buttonTitle: 'Continue',
                        buttonHeight: 40.h,
                        fontSize: 16.sp,
                        onPressed: () {
                          Navigator.pop(
                            context,
                          );
                          navigateAndRemoveAll(
                              context,
                              MobileVerificationScreen(
                                email: signupModel.value.data!.user!.email!,
                                verificationType:
                                OtpVerificationType.verifyUser,
                                otp: signupModel.value.data?.college ?? "",
                              ));
                          Get.delete<SignupController>();
                          Get.delete<SignupFormController>();
                        },
                      ),
                    ),
                  ],
                ),
              ],
            ),
          );
        },
        title: '',
        isLogin: true,
      ),
    );
  }
}
