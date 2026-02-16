import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/reset_password/controller/reset_password_controller.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/validator.dart';
import 'package:sikai/extension/form_extension.dart';

class ResetPasswordScreen extends StatefulWidget {
  final bool isLoggedIn;
  const ResetPasswordScreen({
    super.key,
    this.isLoggedIn = false,
  });

  @override
  State<ResetPasswordScreen> createState() => _ResetPasswordScreenState();
}

class _ResetPasswordScreenState extends State<ResetPasswordScreen> {
  late final ResetPasswordController _resetPasswordController;
  final TextEditingController emailController = TextEditingController();
  late final ProfileController _profileController;
  @override
  void initState() {
    super.initState();
    _resetPasswordController = Get.put(ResetPasswordController());
    _profileController = Get.find();
    emailController.text = widget.isLoggedIn
        ? _profileController.profileModel.value.data?.email ?? ''
        : '';
  }

  final _formKey = GlobalKey<FormState>();

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: widget.isLoggedIn ? 'Forgot Password' : null,
      willPopScope: () async {
        Get.delete<ResetPasswordController>();
        return Future.value(true);
      },
      getxController: () {
        Get.delete<ResetPasswordController>();
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      hasToolbarHeight: widget.isLoggedIn ? false : true,
      child: Form(
        key: _formKey,
        child: Column(
          children: [
            Visibility(
              visible: !widget.isLoggedIn,
              child: Column(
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
                  Align(
                    alignment: Alignment.centerLeft,
                    child: GenericText(
                      text: 'Reset Password',
                      isSemiBold: true,
                      fontSize: 26.sp,
                      hasLineHeight: false,
                      textColor: ColorConstants.blackColor,
                    ),
                  ),
                ],
              ),
            ),
            SizedBox(height: 32.h),
            GenericTextField(
              keyboardType: TextInputType.emailAddress,
              textController: emailController,
              hasPreffix: true,
              preffixIcon: SvgConstants.emailIcon,
              hintText: 'Email',
              validate: (value) => Validation().validateEmail(value, context),
            ),
            SizedBox(height: 24.h),
            MaterialButton(
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8.r),
              ),
              highlightElevation: 0.0,
              hoverElevation: 0.0,
              height: 50.h,
              splashColor: Colors.transparent,
              hoverColor: Colors.transparent,
              highlightColor: Colors.transparent,
              minWidth: double.infinity,
              onPressed: () {
                FocusScope.of(context).unfocus();
                if (_formKey.currentState!.saveAndValidate()) {
                  _resetPasswordController.resetPassword(
                    context,
                    emailController.text,
                  );
                }
              },
              color: ColorConstants.primaryColor,
              child: const GenericText(
                text: 'Send',
                isSemiBold: true,
                fontSize: 16,
                textColor: ColorConstants.whiteColor,
                hasLineHeight: false,
              ),
            ),
            SizedBox(height: 16.h),
          ],
        ),
      ),
    );
  }
}
