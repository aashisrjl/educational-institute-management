import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/form_extension.dart';
import 'package:sikai/src/auth/reset_password/screen/reset_password_screen.dart';
import 'package:sikai/src/menus/change_password/controller/change_password_controller.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/password_notification.dart';
import 'package:sikai/utils/validator.dart';

class ChangePasswordScreen extends StatefulWidget {
  const ChangePasswordScreen({
    super.key,
    this.email,
    this.otp,
    this.isReset = false,
  });
  final String? otp;
  final String? email;
  final bool? isReset;

  @override
  State<ChangePasswordScreen> createState() => _ChangePasswordScreenState();
}

class _ChangePasswordScreenState extends State<ChangePasswordScreen> {
  late final ChangePasswordController changePasswordController;
  TextEditingController oldPasswordController = TextEditingController();
  TextEditingController newPasswordController = TextEditingController();
  TextEditingController confirmPasswordController = TextEditingController();
  final _formKey = GlobalKey<FormState>();

  @override
  void initState() {
    super.initState();
    changePasswordController = Get.put(ChangePasswordController());
    oldPasswordController.addListener(() {
      setState(() {});
    });
    newPasswordController.addListener(() {
      setState(() {});
    });
    confirmPasswordController.addListener(() {
      setState(() {});
    });
  }

  @override
  void dispose() {
    oldPasswordController.dispose();
    newPasswordController.dispose();
    confirmPasswordController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Change Password',
      child: Form(
        key: _formKey,
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Visibility(
                visible: !widget.isReset!,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    GenericTextField(
                      obscureText: true,
                      textController: oldPasswordController,
                      hintText: 'Old Password',
                      hasPreffix: true,
                      preffixIcon: SvgConstants.passwordIcon,
                      isPasswordField: true,
                      validate: (value) => Validation().validateSetOldPassword(
                        value,
                        context,
                      ),
                    ),
                    SizedBox(height: 24.h),
                  ],
                ),
              ),
              GenericTextField(
                obscureText: true,
                textController: newPasswordController,
                hintText: 'New Password',
                hasPreffix: true,
                preffixIcon: SvgConstants.passwordIcon,
                isPasswordField: true,
                validate: (value) => Validation().validateSetPassword(
                  value,
                  context,
                ),
              ),
              SizedBox(height: 24.h),
              GenericTextField(
                obscureText: true,
                textController: confirmPasswordController,
                hintText: 'Confirm Password',
                hasPreffix: true,
                preffixIcon: SvgConstants.passwordIcon,
                isPasswordField: true,
                validate: (value) => Validation().validateConfirmPassword(
                  context,
                  confirmPassword: value,
                  newPassword: newPasswordController.text,
                ),
              ),
              SizedBox(height: 16.h),
              Visibility(
                visible: !widget.isReset!,
                child: GestureDetector(
                  child: Text(
                    'Forgot the password?',
                    style: getMediumStyle(
                      color: ColorConstants.primaryColor,
                      fontSize: 12,
                      hasLineHeight: false,
                    ),
                  ),
                  onTap: () async {
                    navigate(
                      context,
                      const ResetPasswordScreen(isLoggedIn: true),
                    );
                  },
                ),
              ),
              SizedBox(height: 16.h),
              const PasswordNoteWidget(),
              SizedBox(height: 24.h),
              GenericButton(
                buttonTitle: 'Change Password',
                buttonColor: widget.isReset!
                    ? null
                    : (oldPasswordController.text.isEmpty ||
                            newPasswordController.text.isEmpty ||
                            confirmPasswordController.text.isEmpty)
                        ? ColorConstants.primaryColor.withOpacity(
                            0.5,
                          )
                        : null,
                borderColor: widget.isReset!
                    ? null
                    : (oldPasswordController.text.isEmpty ||
                            newPasswordController.text.isEmpty ||
                            confirmPasswordController.text.isEmpty)
                        ? ColorConstants.primaryColor.withOpacity(
                            0,
                          )
                        : null,
                onPressed: () async {
                  if (_formKey.currentState!.saveAndValidate()) {
                    changePasswordController.changePassword(
                      context,
                      oldPasswordController.text,
                      newPasswordController.text,
                      confirmPasswordController.text,
                      widget.otp,
                      widget.email,
                      isReset: widget.isReset ?? false,
                    );
                  }
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}
