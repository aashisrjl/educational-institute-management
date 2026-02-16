import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/service_form_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/form_extension.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/validator.dart';

class GetConnectedWidget extends StatefulWidget {
  final int serviceId;
  const GetConnectedWidget({
    super.key,
    required this.serviceId,
  });

  @override
  State<GetConnectedWidget> createState() => _GetConnectedWidgetState();
}

class _GetConnectedWidgetState extends State<GetConnectedWidget> {
  TextEditingController nameController = TextEditingController();
  TextEditingController emailController = TextEditingController();
  TextEditingController addressController = TextEditingController();
  TextEditingController phoneController = TextEditingController();
  TextEditingController collegeController = TextEditingController();
  TextEditingController messageController = TextEditingController();
  late ProfileController profileController;
  final GlobalKey<FormState> _formKey = GlobalKey<FormState>();

  @override
  void initState() {
    super.initState();
    profileController = Get.find();
    nameController.text =
        profileController.profileModel.value.data?.fullName ?? 'N/a';
    addressController.text =
        profileController.profileModel.value.data?.address ?? 'N/a';
    phoneController.text =
        profileController.profileModel.value.data?.phoneNumber ?? 'N/a';
    // collegeController.text =
    //     profileController.profileModel.value.data?.college ?? 'N/a';
    emailController.text =
        profileController.profileModel.value.data?.email ?? 'N/a';
    _focus.addListener(_onFocusChange);
  }

  bool _shouldValidate = false;
  final FocusNode _focus = FocusNode();

  @override
  void dispose() {
    super.dispose();
    _focus.removeListener(_onFocusChange);
    _focus.dispose();
  }

  void _onFocusChange() {
    _shouldValidate = false;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: EdgeInsets.all(20.w),
      color: ColorConstants.lightPrimaryColor,
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const GenericText(
              text: 'Get Connected With Us',
              textColor: ColorConstants.primaryColor,
              isSemiBold: true,
              fontSize: 14,
            ),
            SizedBox(height: 24.h),
            GenericTextField(
              readOnly: true,
              hasPreffix: true,
              textController: nameController,
              hintText: 'Full Name',
              preffixIcon: SvgConstants.userIcon,
              // validate: (value) => Validation().validateName(value, context),
            ),
            SizedBox(height: 24.h),
            GenericTextField(
              readOnly: true,
              hasPreffix: true,
              textController: emailController,
              hintText: 'Email',
              // validate: (value) => Validation().validateEmail(value, context),
              preffixIcon: SvgConstants.emailIcon,
            ),
            SizedBox(height: 24.h),
            GenericTextField(
              readOnly: true,
              hasPreffix: true,
              textController: addressController,
              hintText: 'Address',
              preffixIcon: SvgConstants.userIcon,
              // validate: (value) =>
              //     Validation().validate(value, context, title: 'Address'),
            ),
            SizedBox(height: 24.h),
            GenericTextField(
              hasPreffix: true,
              textController: phoneController,
              hintText: 'Phone Number',
              preffixIcon: SvgConstants.phoneIcon,
              maxLength: 10,
              validate: (value) => Validation().validateMobile(
                value,
                context,
              ),
            ),
            SizedBox(height: 24.h),
            GenericTextField(
              readOnly: true,
              hasPreffix: true,
              textController: collegeController,
              hintText: 'College',
              preffixIcon: SvgConstants.universityIcon,
              // validate: (value) =>
              //     Validation().validate(value, context, title: 'College'),
            ),
            SizedBox(height: 24.h),
            GenericTextField(
              focusNode: _focus,
              // hasPreffix: true,
              textController: messageController,
              hintText: 'Your message here..',
              // preffixIcon: SvgConstants.messageIcon,
              validate: (value) {
                return _shouldValidate
                    ? Validation().validate(value, context, title: 'Message')
                    : null;
              },
              minLines: 6,
            ),
            SizedBox(height: 24.h),
            GenericButton(
              buttonTitle: 'Submit',
              onPressed: () async {
                _shouldValidate = true;
                if (_formKey.currentState!.saveAndValidate()) {
                  await showCustomDialog(
                    context,
                    widget: ShowAlertDialogBox(
                      func: () async {
                        FocusScope.of(context).unfocus();

                        var response = await ServiceFormApi().sendServiceForm(
                          phoneController.text,
                          messageController.text,
                          widget.serviceId.toString(),
                        );
                        if (response.runtimeType != CustomException) {
                          _shouldValidate = false;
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
                              const GenericText(
                                text:
                                    'Thank-you for getting in touch with us. We will send you an email within 2 days',
                                textColor: ColorConstants.greyColor27,
                                fontSize: 14,
                              )
                            ],
                          ),
                          cancelText: 'Close',
                          cancelBorderColor: ColorConstants.primaryColor,
                          cancelButtonColor: ColorConstants.primaryColor,
                          cancelTextColor: ColorConstants.whiteColor,
                          hasOutlinePadding: true,
                        );

                        // if (context.mounted) {
                        //   Navigator.pop(context);
                        // }
                        messageController.clear();
                        _shouldValidate = false;
                      },
                      isLogin: true,
                      title: '',
                    ),
                  );
                }
              },
            ),
          ],
        ),
      ),
    );
  }
}
