import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/form_extension.dart';
import 'package:sikai/src/auth/signup/controller/signup_controller.dart';
import 'package:sikai/src/auth/signup/controller/signup_form_controller.dart';
import 'package:sikai/src/auth/signup/model/signup_form_model.dart';
import 'package:sikai/src/auth/widgets/recaptcha_view.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/password_notification.dart';
import 'package:sikai/utils/validator.dart';

class SetPasswordScreen extends StatefulWidget {
  const SetPasswordScreen({super.key});

  @override
  State<SetPasswordScreen> createState() => _SetPasswordScreenState();
}

class _SetPasswordScreenState extends State<SetPasswordScreen> {
  late final SignupFormController _signUpFormController;
  late final SignupController _signupController;
  final TextEditingController _passwordController = TextEditingController();
  final TextEditingController _confirmPasswordController =
      TextEditingController();
  final _formKey = GlobalKey<FormState>();
  final conPassFocusNode = FocusNode();

  @override
  void initState() {
    super.initState();
    _signUpFormController = Get.find();
    _signupController = Get.put(
      SignupController(),
    );
    _signUpFormController.recaptchaValidate.value = false;
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      hasToolbarHeight: true,
      child: SingleChildScrollView(
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(height: 20.h),
              GestureDetector(
                onTap: () {
                  Navigator.pop(context);
                },
                child: Align(
                  alignment: Alignment.centerLeft,
                  child: Icon(Icons.adaptive.arrow_back),
                ),
              ),
              SizedBox(height: 36.h),
              const GenericText(
                text: 'Set Password',
                isBold: true,
                fontSize: 36,
                hasLineHeight: false,
              ),
              SizedBox(height: 24.h),
              GenericTextField(
                obscureText: true,
                textController: _passwordController,
                hasPreffix: true,
                preffixIcon: SvgConstants.passwordIcon,
                hintText: 'Password',
                isPasswordField: true,
                keyboardType: TextInputType.visiblePassword,
                keyboardAction: TextInputAction.next,
                validate: (value) => Validation().validateSetPassword(
                  value,
                  context,
                ),
                onSubmit: (_) {
                  conPassFocusNode.requestFocus();
                },
              ),
              SizedBox(height: 24.h),
              GenericTextField(
                focusNode: conPassFocusNode,
                obscureText: true,
                textController: _confirmPasswordController,
                hasPreffix: true,
                preffixIcon: SvgConstants.passwordIcon,
                hintText: 'Confirm Password',
                isPasswordField: true,
                keyboardType: TextInputType.visiblePassword,
                validate: (value) => Validation().validateConfirmPassword(
                  context,
                  confirmPassword: value,
                  title: "Confirm Password",
                  newPassword: _passwordController.text,
                ),
              ),
              SizedBox(height: 24.h),
              RecaptchaView(
                recaptchaValidate: _signUpFormController.recaptchaValidate,
              ),
              ValueListenableBuilder(
                  valueListenable: _signUpFormController.recaptchaValidate,
                  builder: (context, value, child) {
                    return GenericButton(
                      isdisabled: !value,
                      buttonTitle: 'Proceed',
                      onPressed: () {
                        if (_formKey.currentState!.saveAndValidate()) {
                          SignupFormModel signupFrom = _signUpFormController
                              .signupFormModel.value
                              .copyWith(
                            user: _signUpFormController
                                .signupFormModel.value.user!
                                .copyWith(
                              confirmPassword: _confirmPasswordController.text,
                              password: _passwordController.text,
                            ),
                          );
                          _signUpFormController.fillSignUpForm(
                            context,
                            signupForm: signupFrom,
                          );
                          _signupController.signupController(context);
                        }
                      },
                    );
                  }),
              SizedBox(
                height: 16.h,
              ),
              const PasswordNoteWidget(),
            ],
          ),
        ),
      ),
    );
  }
}
