import 'package:flutter/gestures.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/generic_welcome_navigation_widget.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/extension/form_extension.dart';
import 'package:sikai/src/auth/login/screen/login_screen.dart';
import 'package:sikai/src/auth/set_password/set_password.dart';
import 'package:sikai/src/auth/signup/controller/signup_form_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_drop_down.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/validator.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class SignupScreen extends StatefulWidget {
  const SignupScreen({super.key});

  @override
  State<SignupScreen> createState() => _SignupScreenState();
}

class _SignupScreenState extends State<SignupScreen> {
  final TextEditingController fNameController = TextEditingController();
  final TextEditingController mNameController = TextEditingController();
  final TextEditingController lNameController = TextEditingController();
  final TextEditingController emailController = TextEditingController();
  final TextEditingController addressController = TextEditingController();
  final TextEditingController phoneController = TextEditingController();
  final TextEditingController prevInstitute = TextEditingController();
  final TextEditingController dobController = TextEditingController();
  final TextEditingController educationController = TextEditingController();
  final TextEditingController userEducationController = TextEditingController();
  final TextEditingController genderController = TextEditingController();
  final _formKey = GlobalKey<FormState>();
  late final SignupFormController _signUpFormController;

  final List<DropDownItem> genderList = [
    DropDownItem(name: "Male", value: "M"),
    DropDownItem(name: "Female", value: "F"),
    DropDownItem(name: "Others", value: "O"),
  ];

  @override
  void dispose() {
    super.dispose();
    fNameController.dispose();
    lNameController.dispose();
    emailController.dispose();
    addressController.dispose();
    phoneController.dispose();
    dobController.dispose();
    educationController.dispose();
  }

  @override
  void initState() {
    super.initState();
    _signUpFormController = Get.put(SignupFormController());
    WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
      _signUpFormController.getEducationLevels();
    });
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, result) =>
          navigateToWelcomeSheet(context),
      child: GenericScaffold(
        child: _signUpFormController.obx(
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(
                height: 30.h,
              ),
              const WelcomeScreenNavigationWidget(),
              SizedBox(
                // height: 79.h,
                height: 40.h,
              ),
              Image.asset(
                PngConstants.sikaaiLogoPng,
                height: 46.h,
                width: 145.w,
              ),
              SizedBox(height: 32.h),
              const Spacer(),
              const ErrorStateWidget(
                exception: "Connection Issue",
                exceptionMsg: "Please check your network or try again later.",
              ),
              const Spacer(),
            ],
          ),
          onError: (error) => Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(
                height: 30.h,
              ),
              const WelcomeScreenNavigationWidget(),
              SizedBox(
                // height: 79.h,
                height: 40.h,
              ),
              Image.asset(
                PngConstants.sikaaiLogoPng,
                height: 46.h,
                width: 145.w,
              ),
              SizedBox(height: 32.h),
              const Spacer(),
              const ErrorStateWidget(
                exception: "Connection Issue",
                exceptionMsg: "Please check your network or try again later.",
              ),
              const Spacer(),
            ],
          ),
          (state) => SingleChildScrollView(
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SizedBox(
                    height: 30.h,
                  ),
                  const WelcomeScreenNavigationWidget(),
                  SizedBox(
                    // height: 79.h,
                    height: 40.h,
                  ),
                  Image.asset(
                    PngConstants.sikaaiLogoPng,
                    height: 46.h,
                    width: 145.w,
                  ),
                  SizedBox(height: 32.h),
                  Text(
                    'Create your Account',
                    style: getBoldStyle(
                      fontSize: 26.sp,
                      color: ColorConstants.blackColor,
                    ),
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    keyboardType: TextInputType.name,
                    keyboardAction: TextInputAction.next,
                    textController: fNameController,
                    hintText: 'First Name',
                    isRequired: true,
                    preffixIcon: SvgConstants.userIcon,
                    hasPreffix: true,
                    validate: (value) => Validation()
                        .validateName(value, context, title: "First Name"),
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    keyboardType: TextInputType.name,
                    keyboardAction: TextInputAction.next,
                    textController: mNameController,
                    hintText: 'Middle Name',
                    preffixIcon: SvgConstants.userIcon,
                    hasPreffix: true,
                    validate: (value) => Validation().validateName(
                        value, context,
                        title: "Middle Name", optional: true),
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    keyboardType: TextInputType.name,
                    keyboardAction: TextInputAction.next,
                    textController: lNameController,
                    hintText: 'Last Name',
                    isRequired: true,
                    preffixIcon: SvgConstants.userIcon,
                    hasPreffix: true,
                    validate: (value) => Validation()
                        .validateName(value, context, title: "Last Name"),
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    keyboardType: TextInputType.emailAddress,
                    keyboardAction: TextInputAction.next,
                    textController: emailController,
                    hintText: 'Email',
                    isRequired: true,
                    preffixIcon: SvgConstants.emailIcon,
                    hasPreffix: true,
                    validate: (value) =>
                        Validation().validateEmail(value, context),
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    keyboardType: TextInputType.streetAddress,
                    keyboardAction: TextInputAction.next,
                    textController: addressController,
                    hintText: 'Address',
                    isRequired: true,
                    preffixIcon: SvgConstants.homeIcon,
                    hasPreffix: true,
                    validate: (value) =>
                        Validation().validate(value, context, title: 'Address'),
                  ),
                  SizedBox(height: 24.h),
                  GenericDropDown(
                    items: genderList,
                    hintText: "Gender",
                    isRequired: true,
                    preffixIcon: SvgConstants.genderIcon,
                    validate: (value) =>
                        Validation().validate(value, context, title: "Gender"),
                    currentValue: genderController.text.isEmpty
                        ? null
                        : genderController.text,
                    onChanged: (value) {
                      genderController.text = value ?? "";
                    },
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    textController: dobController,
                    hintText: 'Date of Birth',
                    isRequired: true,
                    preffixIcon: SvgConstants.calendarIcon,
                    hasPreffix: true,
                    readOnly: true,
                    showLabel: true,
                    onTextFieldTap: () => _pickDob(),
                    validate: (value) => Validation()
                        .validate(value, context, title: 'Date of Birth'),
                  ),
                  SizedBox(height: 24.h),
                  GenericDropDown(
                    items: _signUpFormController.educationLevels
                        .map(
                          (e) => DropDownItem(name: e.name!, value: e.id),
                        )
                        .toList(),
                    hintText: "Education Level",
                    isRequired: true,
                    validate: (value) => Validation().validate(
                      value,
                      context,
                      title: "Education Level",
                    ),
                    preffixIcon: SvgConstants.educationIcon,
                    currentValue: userEducationController.text.isEmpty
                        ? null
                        : int.parse(userEducationController.text),
                    onChanged: (value) {
                      userEducationController.text = value.toString();
                    },
                  ),
                  SizedBox(height: 24.h),
                  GenericDropDown(
                    items: _signUpFormController.educationLevels
                        .map(
                          (e) => DropDownItem(name: e.name!, value: e.id),
                        )
                        .toList(),
                    hintText: "Education Preference",
                    isRequired: true,
                    preffixIcon: SvgConstants.bookOpenIcon,
                    validate: (value) => Validation().validate(value, context,
                        title: "Education Preference"),
                    currentValue: educationController.text.isEmpty
                        ? null
                        : int.parse(educationController.text),
                    onChanged: (value) {
                      educationController.text = value.toString();
                    },
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    textController: phoneController,
                    hintText: 'Mobile Number',
                    isRequired: true,
                    preffixIcon: SvgConstants.phoneIcon,
                    maxLength: 10,
                    isNumber: true,
                    hasPreffix: true,
                    keyboardType: TextInputType.number,
                    validate: (value) =>
                        Validation().validateMobile(value, context),
                  ),
                  SizedBox(height: 24.h),
                  GenericTextField(
                    textController: prevInstitute,
                    hintText: 'Previous Institution',
                    isRequired: true,
                    preffixIcon: SvgConstants.educationIcon,
                    maxLength: 50,
                    hasPreffix: true,
                    keyboardType: TextInputType.text,
                    validate: (value) => Validation().validate(
                      value,
                      context,
                      title: "Previous Institution",
                    ),
                  ),
                  SizedBox(height: 24.h),
                  GenericButton(
                    buttonTitle: 'Continue',
                    onPressed: () async {
                      if (_formKey.currentState!.saveAndValidate()) {
                        _signUpFormController.fillSignUpForm(context,
                            firstName: fNameController.text,
                            middleName: mNameController.text,
                            lastName: lNameController.text,
                            address: addressController.text,
                            gender: genderController.text,
                            phoneNumber: phoneController.text,
                            email: emailController.text,
                            dob: dobController.text,
                            educationLevel: educationController.text,
                            userEducation: userEducationController.text,
                            previousInstitute: prevInstitute.text);
                        navigate(
                          context,
                          const SetPasswordScreen(),
                        );
                      }
                    },
                  ),
                  SizedBox(
                    height: 16.sp,
                  ),
                  Visibility(
                    visible: false,
                    child: Center(
                      child: Text.rich(
                        TextSpan(
                          text: 'Have an account already? ',
                          style: getRegularStyle(
                            color: ColorConstants.greyTextColor65,
                            fontSize: 12.sp,
                          ),
                          children: [
                            TextSpan(
                              text: 'Login',
                              style: getMediumStyle(
                                color: ColorConstants.primaryColor,
                                fontSize: 12.sp,
                              ),
                              recognizer: TapGestureRecognizer()
                                ..onTap = () => navigateReplacement(
                                      context,
                                      const LoginScreen(),
                                    ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  void _pickDob() async {
    var pickedDate = await showDatePicker(
      context: context,
      initialDate: dobController.text.isEmpty
          ? DateTime.now()
          : DateTime.parse(dobController.text.toString()),
      firstDate: DateTime(DateTime.now().year - 100, 1, 1),
      lastDate: DateTime.now(),
    );

    if (pickedDate != null) {
      dobController.text = pickedDate.yyyymmdd();
    }
  }
}
