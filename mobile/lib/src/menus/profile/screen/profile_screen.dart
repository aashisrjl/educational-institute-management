import 'dart:io';

import 'package:cached_network_image/cached_network_image.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/extension/form_extension.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_model_bottom_sheet.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_drop_down.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/validator.dart';

class ProfileScreen extends StatefulWidget {
  const ProfileScreen({super.key});

  @override
  State<ProfileScreen> createState() => _ProfileScreenState();
}

class _ProfileScreenState extends State<ProfileScreen> {
  TextEditingController fNameController = TextEditingController();
  TextEditingController mNameController = TextEditingController();
  TextEditingController lNameController = TextEditingController();
  TextEditingController addressController = TextEditingController();
  TextEditingController phoneController = TextEditingController();
  TextEditingController photoController = TextEditingController();
  TextEditingController emailController = TextEditingController();
  TextEditingController dobController = TextEditingController();
  TextEditingController educationController = TextEditingController();
  TextEditingController userEducationController = TextEditingController();
  TextEditingController genderController = TextEditingController();
  TextEditingController previousInstitute = TextEditingController();
  late ProfileController profileController;
  final _formKey = GlobalKey<FormState>();

  final List<DropDownItem> genderList = [
    DropDownItem(name: "Male", value: "M"),
    DropDownItem(name: "Female", value: "F"),
    DropDownItem(name: "Others", value: "O"),
  ];

  @override
  void initState() {
    super.initState();
    profileController = Get.find();
    if (profileController.educationLevels.isEmpty) {
      profileController.getEducationLevels();
    }
    // nameController.text =
    //     profileController.profileModel.value.data?.fullName ?? 'N/a';
    fNameController.text =
        profileController.profileModel.value.data?.firstName ?? "";
    mNameController.text =
        profileController.profileModel.value.data?.middleName ?? "";
    lNameController.text =
        profileController.profileModel.value.data?.lastName ?? "";
    addressController.text =
        profileController.profileModel.value.data?.address ?? '';
    phoneController.text =
        profileController.profileModel.value.data?.phoneNumber ?? '';
    genderController.text =
        profileController.profileModel.value.data?.gender ?? "";
    // universityController.text =
    //     profileController.profileModel.value.data?.college ?? '';
    photoController.text =
        profileController.profileModel.value.data?.profilePicture ?? '';
    emailController.text =
        profileController.profileModel.value.data?.email ?? '';
    dobController.text = profileController.profileModel.value.data?.dob ?? '';
    educationController.text =
        (profileController.profileModel.value.data?.educationLevel ?? '')
            .toString();
    userEducationController.text =
        (profileController.profileModel.value.data?.userEducation ?? '')
            .toString();
    previousInstitute.text =
        profileController.profileModel.value.data?.previousInstitution ?? '';
  }

  @override
  void dispose() {
    fNameController.dispose();
    mNameController.dispose();
    lNameController.dispose();
    addressController.dispose();
    phoneController.dispose();
    photoController.dispose();
    emailController.dispose();
    dobController.dispose();
    educationController.dispose();
    userEducationController.dispose();
    genderController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Edit Profile',
      bottomWidget: Padding(
        padding: EdgeInsets.symmetric(
          horizontal: 20.w,
          vertical: 44.h,
        ),
        child: GenericButton(
          buttonTitle: 'Update',
          onPressed: () {
            if (_formKey.currentState!.saveAndValidate()) {
              showAnimatedDialogBox(
                context,
                child: GenericText(
                  text: 'Are you sure you want to update your profile?',
                  textColor: ColorConstants.greyColor27,
                  fontSize: 14.sp,
                ),
                cancelText: 'No',
                confirmText: 'Yes',
                cancelTextColor: ColorConstants.redTextColor,
                onPressed: () {
                  Navigator.pop(context);
                  profileController.updateProfile(
                    context,
                    firstName: fNameController.text,
                    middleName: mNameController.text,
                    lastName: lNameController.text,
                    address: addressController.text,
                    gender: genderController.text,
                    phone: phoneController.text,
                    profileImage: photoController.text,
                    dob: dobController.text,
                    educationLevel: educationController.text,
                    userEducation: userEducationController.text,
                    previousInstitute: previousInstitute.text,
                  );
                },
              );
            }
          },
        ),
      ),
      child: SingleChildScrollView(
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              Center(
                child: InkWell(
                  onTap: () async {
                    var data = await showCustomModelSheet(
                      context: context,
                    );
                    if (data != null && data.toString().isNotEmpty) {
                      photoController.text = data.toString();
                      setState(() {});
                    }
                  },
                  child: Stack(
                    children: [
                      Hero(
                        tag: 'image',
                        child: GestureDetector(
                          onTap: photoController.text.isEmpty
                              ? () {}
                              : () {
                                  Navigator.push(
                                    context,
                                    PageRouteBuilder(
                                      opaque: false,
                                      transitionDuration:
                                          const Duration(milliseconds: 500),
                                      reverseTransitionDuration:
                                          const Duration(milliseconds: 500),
                                      barrierColor: ColorConstants.blackColor
                                          .withOpacity(0.8),
                                      transitionsBuilder: (
                                        context,
                                        animation,
                                        secondaryAnimation,
                                        child,
                                      ) =>
                                          FadeTransition(
                                        opacity: animation,
                                        child: child,
                                      ),
                                      pageBuilder: (_, __, ___) =>
                                          GestureDetector(
                                        onTap: () {
                                          Navigator.pop(context);
                                        },
                                        onDoubleTap: () {},
                                        child: Container(
                                          height: MediaQuery.of(context)
                                              .size
                                              .height,
                                          width:
                                              MediaQuery.of(context).size.width,
                                          color: Colors.transparent,
                                          child: InteractiveViewer(
                                            minScale: 0.1,
                                            maxScale: 10,
                                            child: (photoController.text
                                                    .contains(
                                              "media/profile_pictures",
                                            ))
                                                ? GenericNetwrokImage(
                                                    imageUrl:
                                                        photoController.text,
                                                    width: double.infinity,
                                                    fit: BoxFit.fitWidth,
                                                  )
                                                : Image.file(
                                                    File(photoController.text),
                                                    width: double.infinity,
                                                    fit: BoxFit.fitWidth,
                                                    errorBuilder: (
                                                      context,
                                                      error,
                                                      stacktrace,
                                                    ) {
                                                      return const GenericText(
                                                        text:
                                                            'Something went  wrong',
                                                      );
                                                    },
                                                  ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  );
                                },
                          child: CircleAvatar(
                            radius: 50.r,
                            backgroundColor: ColorConstants.primaryColor40,
                            foregroundImage: (photoController.text
                                    .contains("media/profile_pictures"))
                                ? CachedNetworkImageProvider(
                                    Urls.frontEndImageApi.replaceAll(
                                      "/image",
                                      photoController.text,
                                    ),
                                  ) as ImageProvider
                                : FileImage(
                                    File(photoController.text),
                                  ),
                            onForegroundImageError: (exception, stackTrace) {
                              GenericText(
                                textColor: ColorConstants.whiteColor,
                                fontSize: 20,
                                isMedium: true,
                                text: fNameController.text
                                    .split('')
                                    .first
                                    .toString()
                                    .toUpperCase(),
                              );
                            },
                            child: GenericText(
                              textColor: ColorConstants.whiteColor,
                              fontSize: 20,
                              isMedium: true,
                              text: fNameController.text
                                  .split('')
                                  .first
                                  .toString()
                                  .toUpperCase(),
                            ),
                          ),
                        ),
                      ),
                      Positioned(
                        right: 0,
                        bottom: 6,
                        child: Container(
                          padding: EdgeInsets.all(6.w),
                          decoration: BoxDecoration(
                            border: Border.all(
                              color: ColorConstants.whiteColor,
                              width: 2,
                            ),
                            color: ColorConstants.primaryColor,
                            shape: BoxShape.circle,
                          ),
                          child: Icon(
                            Icons.edit_rounded,
                            color: ColorConstants.whiteColor,
                            size: 12.w,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              SizedBox(
                height: 12.h,
              ),
              Text(
                "Your profile picture will be used in your\nadmit card.",
                textAlign: TextAlign.center,
                style: getRegularStyle(
                  color: ColorConstants.primaryColor80,
                  fontSize: 12.sp,
                ),
              ),
              SizedBox(height: 15.h),
              SizedBox(height: 32.h),
              GenericTextField(
                keyboardType: TextInputType.name,
                keyboardAction: TextInputAction.next,
                textController: fNameController,
                hintText: 'First Name',
                isRequired: true,
                preffixIcon: SvgConstants.userIcon,
                hasPreffix: true,
                validate: (value) => Validation().validateName(
                  value,
                  context,
                  title: "First Name",
                ),
              ),
              SizedBox(height: 32.h),
              GenericTextField(
                keyboardType: TextInputType.name,
                keyboardAction: TextInputAction.next,
                textController: mNameController,
                hintText: 'Middle Name',
                hasPreffix: true,
                preffixIcon: SvgConstants.userIcon,
                validate: (value) => Validation().validateName(
                  value,
                  context,
                  title: "Middle Name",
                  optional: true,
                ),
              ),
              SizedBox(height: 32.h),
              GenericTextField(
                keyboardType: TextInputType.name,
                keyboardAction: TextInputAction.next,
                textController: lNameController,
                hintText: 'Last Name',
                hasPreffix: true,
                isRequired: true,
                preffixIcon: SvgConstants.userIcon,
                validate: (value) => Validation()
                    .validateName(value, context, title: "Last Name"),
              ),
              SizedBox(height: 32.h),
              GenericTextField(
                keyboardType: TextInputType.emailAddress,
                keyboardAction: TextInputAction.next,
                textController: emailController,
                hintText: 'Email',
                hasPreffix: true,
                isRequired: true,
                readOnly: true,
                preffixIcon: SvgConstants.emailIcon,
                validate: (value) => Validation().validateEmail(
                  value,
                  context,
                ),
              ),
              SizedBox(height: 24.h),
              GenericTextField(
                keyboardType: TextInputType.streetAddress,
                keyboardAction: TextInputAction.next,
                textController: addressController,
                hintText: 'Address',
                hasPreffix: true,
                isRequired: true,
                preffixIcon: SvgConstants.homeIcon,
                validate: (value) => Validation().validate(
                  value,
                  context,
                  title: 'Address',
                ),
                onSubmit: (_) {
                  if (dobController.text.isNotEmpty) {
                    _pickDob();
                  }
                },
              ),
              SizedBox(height: 24.h),
              GenericDropDown(
                items: genderList,
                hintText: "Gender",
                preffixIcon: SvgConstants.genderIcon,
                isRequired: true,
                currentValue: genderController.text.isEmpty
                    ? null
                    : genderController.text,
                validate: (value) => Validation().validate(
                  value,
                  context,
                  title: "Gender",
                ),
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
                onTextFieldTap: () => _pickDob(),
                validate: (value) => Validation()
                    .validate(value, context, title: 'Date of Birth'),
              ),
              SizedBox(height: 24.h),
              GenericDropDown(
                items: profileController.educationLevels
                    .map(
                      (e) => DropDownItem(
                        name: e.name!,
                        value: e.id,
                      ),
                    )
                    .toList(),
                hintText: "Education Level",
                isRequired: true,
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
                items: profileController.educationLevels
                    .map(
                      (e) => DropDownItem(
                        name: e.name!,
                        value: e.id,
                      ),
                    )
                    .toList(),
                hintText: "Education Preference",
                isRequired: true,
                preffixIcon: SvgConstants.bookOpenIcon,
                currentValue: educationController.text.isEmpty
                    ? null
                    : int.parse(educationController.text),
                onChanged: (value) {
                  educationController.text = value.toString();
                },
              ),
              SizedBox(height: 24.h),
              GenericTextField(
                keyboardType: TextInputType.number,
                textController: phoneController,
                hintText: 'Mobile Number',
                isRequired: true,
                hasPreffix: true,
                readOnly: true,
                preffixIcon: SvgConstants.phoneIcon,
                validate: (value) => Validation().validateMobile(
                  value,
                  context,
                ),
              ),
              SizedBox(height: 24.h),
              GenericTextField(
                textController: previousInstitute,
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
            ],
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
