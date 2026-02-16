import 'package:flutter/gestures.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/font_constants.dart';
import 'package:sikai/common/generic_welcome_navigation_widget.dart';
import 'package:sikai/common/image_constants.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/extension/form_extension.dart';
import 'package:sikai/src/auth/login/controller/login_controller.dart';
import 'package:sikai/src/auth/reset_password/screen/reset_password_screen.dart';
import 'package:sikai/src/auth/signup/screen/signup_screen.dart';
import 'package:sikai/src/auth/widgets/recaptcha_view.dart';
import 'package:sikai/src/onboarding/widgets/custom_check_box.dart';
import 'package:sikai/src/splash/controller/persistance_controller.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/validator.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final TextEditingController passwordController = TextEditingController();
  final TextEditingController emailController = TextEditingController();
  late final LoginController _loginController;
  late final PersistanceController _persistanceController;

  // late final ProfileController _profileController;
  final _formKey = GlobalKey<FormState>();
  bool persistance = false;

  @override
  void initState() {
    super.initState();
    _loginController = Get.put(LoginController());
    _persistanceController = Get.put(PersistanceController());
    _persistanceController.persistance();
    _loginController.recaptchaValidate.value = false;

    // _profileController = Get.put(ProfileController());
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      backgroundColor: ColorConstants.whiteColor,
      child: PopScope(
        canPop: false,
        onPopInvoked: (didPop) async {
          await navigateToWelcomeSheet(context);
        },
        child: SafeArea(
          child: SingleChildScrollView(
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SizedBox(
                    height: 10.h,
                  ),
                  const WelcomeScreenNavigationWidget(),
                  SizedBox(
                    // height: 79.h,
                    height: 40.h,
                  ),
                  Image.asset(
                    PngConstants.sikaaiLogoPng,
                    height: 45.h,
                    width: 142.w,
                  ),
                  SizedBox(
                    height: 32.h,
                  ),
                  SizedBox(
                    width: 320.w,
                    child: const GenericText(
                      text: 'Login to your account',
                      isSemiBold: true,
                      fontSize: 26,
                      hasLineHeight: false,
                      textColor: ColorConstants.blackColor,
                    ),
                  ),
                  SizedBox(height: 25.h),
                  // const CustomTextField(
                  //   title: 'Email',
                  //   prefixIcon: SvgConstants.emailIcon,
                  // ),

                  _persistanceController.obx(
                    (state) {
                      bool isRemembered = getRememberMe(
                        state,
                      );
                      if (isRemembered) {
                        emailController.text =
                            state?[SecureConstants.usernameKey] ?? '';
                        persistance = isRemembered;
                      }
                      return Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          GenericTextField(
                            keyboardType: TextInputType.emailAddress,
                            keyboardAction: TextInputAction.next,
                            textController: emailController,
                            hasPreffix: true,
                            preffixIcon: SvgConstants.emailIcon,
                            hintText: 'Email',
                            validate: (value) =>
                                Validation().validateEmail(value, context),
                          ),
                          SizedBox(height: 25.h),
                          GenericTextField(
                            obscureText: true,
                            keyboardType: TextInputType.visiblePassword,
                            textController: passwordController,
                            hasPreffix: true,
                            preffixIcon: SvgConstants.passwordIcon,
                            hintText: 'Password',
                            isPasswordField: true,
                            validate: (value) =>
                                Validation().validatePassword(value, context),
                          ),
                        ],
                      );
                    },
                  ),

                  SizedBox(height: 25.h),

                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      _persistanceController.obx(
                        (state) => CustomCheckBox(
                          initialValue: getRememberMe(
                            state,
                          ),
                          title: 'Remember me',
                          onChanged: (value) {
                            persistance = value ?? false;
                          },
                        ),
                      ),
                      const Spacer(),
                      GestureDetector(
                        child: Text(
                          'Forgot the password?',
                          style: getSemiBoldStyle(
                            color: ColorConstants.primaryColor,
                            fontSize: 13,
                          ),
                        ),
                        onTap: () async {
                          navigate(
                            context,
                            const ResetPasswordScreen(),
                          );
                        },
                      ),
                    ],
                  ),
                  SizedBox(height: 50.h),
                  RecaptchaView(
                    recaptchaValidate: _loginController.recaptchaValidate,
                  ),
                  SizedBox(
                    height: 16.h,
                  ),
                  ValueListenableBuilder(
                    valueListenable: _loginController.recaptchaValidate,
                    builder: (context, value, child) => GenericButton(
                      isdisabled: !_loginController.recaptchaValidate.value,
                      buttonTitle: 'Login',
                      onPressed: () async {
                        if (_formKey.currentState!.saveAndValidate()) {
                          _loginController.login(
                            context,
                            emailController.text,
                            passwordController.text,
                            persistance: persistance,
                          );
                        }
                      },
                    ),
                  ),
                  SizedBox(
                    height: 16.h,
                  ),
                  Visibility(
                    visible: false,
                    child: Center(
                      child: RichText(
                        text: TextSpan(
                          children: [
                            TextSpan(
                              text: 'Don’t have an account ? ',
                              style: getMediumStyle(
                                fontSize: 12,
                                color: ColorConstants.greyTextColor65,
                              ),
                            ),
                            TextSpan(
                              text: 'Signup',
                              style: getMediumStyle(
                                fontSize: 12,
                                color: ColorConstants.primaryColor,
                              ),
                              recognizer: TapGestureRecognizer()
                                ..onTap = () => navigateReplacement(
                                      context,
                                      const SignupScreen(),
                                    ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                  SizedBox(height: 25.h),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

bool getRememberMe(Map<String, dynamic>? state) {
  if (state == null) {
    return false;
  } else if (state.isEmpty) {
    return false;
  } else {
    if (state[SecureConstants.remebermeKey].toString().toLowerCase() ==
        'true') {
      return true;
    } else {
      return false;
    }
  }
}

class CustomTextField extends StatefulWidget {
  final String? title;
  final String? prefixIcon;
  final bool? obscureText;
  final String? suffixIcon;
  final String? Function(String?)? validator;

  const CustomTextField({
    super.key,
    this.title,
    this.prefixIcon,
    this.obscureText = false,
    this.suffixIcon,
    this.validator,
  });

  @override
  State<CustomTextField> createState() => _CustomTextFieldState();
}

class _CustomTextFieldState extends State<CustomTextField> {
  bool isObscure = false;

  @override
  void initState() {
    super.initState();
    WidgetsFlutterBinding.ensureInitialized();
    Future.delayed(Duration.zero).then((value) {
      setState(() {
        isObscure = widget.obscureText!;
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(8.r),
        border: Border.all(color: ColorConstants.greyBorderColor),
        color: ColorConstants.textBoxColor,
      ),
      child: TextFormField(
        validator: widget.validator,
        obscureText: isObscure,
        decoration: InputDecoration(
          suffixIcon: widget.obscureText! != false
              ? SizedBox(
                  width: 19.2.w,
                  height: 14.4.h,
                  child: InkWell(
                    onTap: () {
                      setState(() {
                        isObscure = !isObscure;
                      });
                    },
                    child: Center(
                      child: Icon(
                        isObscure
                            ? Icons.visibility_off_outlined
                            : Icons.visibility,
                        color: ColorConstants.primaryColor,
                      ),
                    ),
                  ),
                )
              : const SizedBox.shrink(),
          prefixIcon: widget.prefixIcon != null
              ? SizedBox(
                  width: 19.2.w,
                  height: 14.4.h,
                  child: Center(
                    child: CustomSVGPicture.asset(
                      widget.prefixIcon!,
                    ),
                  ),
                )
              : const SizedBox.shrink(),
          fillColor: ColorConstants.textBoxColor,
          hintText: widget.title ?? '',
          hintStyle: getRegularStyle(color: ColorConstants.greyTextColor65),
          errorBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(6.r),
            borderSide: const BorderSide(
              color: Colors.red,
            ),
          ),
          focusedBorder: InputBorder.none,
          enabledBorder: InputBorder.none,
          disabledBorder: InputBorder.none,
        ),
      ),
    );
  }
}
