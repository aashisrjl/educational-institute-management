import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/change_password/screen/change_password_screen.dart';
import 'package:sikai/src/menus/contact_us/screen/contact_us.dart';
import 'package:sikai/src/menus/privacy_policy/screen/privacy_policy_screen.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/src/menus/profile/screen/profile_screen.dart';
import 'package:sikai/src/menus/widget/menus_tile.dart';
import 'package:sikai/src/onboarding/widgets/custom_circular_avatar.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/logout_helper.dart';
import 'package:sikai/utils/navigation_util.dart';

import '../../../utils/animated_dialog_box.dart';

class MenusScreen extends StatelessWidget {
  const MenusScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // VersionContoller versionContoller = Get.find();
    ProfileController profileController = Get.find();
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: const SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: ColorConstants.primaryColor,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      child: Scaffold(
        backgroundColor: ColorConstants.primaryColor,
        body: Column(
          children: [
            Container(
              padding: EdgeInsets.only(
                top: MediaQuery.of(context).padding.top + 10.h,
                left: 20.w,
                right: 20.w,
                bottom: 20.h,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const GenericText(
                    text: 'Menu',
                    isMedium: true,
                    fontSize: 16,
                    textColor: ColorConstants.whiteColor,
                  ),
                  SizedBox(height: 24.h),
                  Obx(
                    () {
                      return Row(
                        children: [
                          Hero(
                            tag: 'image',
                            flightShuttleBuilder: (
                              BuildContext flightContext,
                              Animation<double> animation,
                              HeroFlightDirection flightDirection,
                              BuildContext fromHeroContext,
                              BuildContext toHeroContext,
                            ) =>
                                Material(
                              type: MaterialType.transparency,
                              child: toHeroContext.widget,
                            ),
                            child: CustomCircularAvatar(
                              backGroundColor: ColorConstants.primaryColor40,
                              image: profileController.profileModel.value.data
                                      ?.profilePicture ??
                                  profileController
                                      .profileModel.value.data?.fullName?[0] ??
                                  'N/a',
                              type: profileController.profileModel.value.data
                                          ?.profilePicture !=
                                      null
                                  ? null
                                  : null,
                              onTap: () {
                                navigate(context, const ProfileScreen());
                              },
                              width: 65.r,
                              padding: 0,
                              name: profileController
                                      .profileModel.value.data?.fullName?[0] ??
                                  'N/a',
                            ),
                          ),
                          SizedBox(width: 8.w),
                          Column(
                            mainAxisSize: MainAxisSize.min,
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              GenericText(
                                text: profileController
                                        .profileModel.value.data?.fullName ??
                                    'N/a',
                                isMedium: true,
                                fontSize: 16.sp,
                                textColor: ColorConstants.whiteColor,
                              ),
                              SizedBox(
                                height: 4.h,
                              ),
                              SizedBox(
                                width: 260.w,
                                child: GenericText(
                                  text: profileController
                                          .profileModel.value.data?.email ??
                                      'N/a',
                                  fontSize: 14.sp,
                                  textColor: ColorConstants.whiteColor,
                                  hasOverflow: true,
                                ),
                              ),
                              // SizedBox(
                              //   height: 5.h,
                              // ),
                              // versionContoller.obx(
                              //   (state) => GenericText(
                              //     text: 'Version: $state',
                              //     textColor: ColorConstants.whiteColor,
                              //     fontSize: 12.sp,
                              //     hasLineHeight: false,
                              //   ),
                              // )
                            ],
                          ),
                        ],
                      );
                    },
                  ),
                ],
              ),
            ),
            Expanded(
              child: DecoratedBox(
                decoration: BoxDecoration(
                  color: ColorConstants.whiteColor,
                  borderRadius: BorderRadius.only(
                    topLeft: Radius.circular(6.r),
                    topRight: Radius.circular(6.r),
                  ),
                ),
                child: SingleChildScrollView(
                  child: Padding(
                    padding: EdgeInsets.symmetric(horizontal: 20.w),
                    child: Column(
                      children: [
                        MenusTile(
                          svgIcon: SvgConstants.profileIcon,
                          title: 'Edit Profile',
                          onPressed: () {
                            navigate(context, const ProfileScreen());
                          },
                        ),

                        MenusTile(
                          svgIcon: SvgConstants.lockIcon,
                          title: 'Change Password',
                          onPressed: () {
                            navigate(context, const ChangePasswordScreen());
                          },
                        ),
                        // MenusTile(
                        //   svgIcon: SvgConstants.informationIcon,
                        //   title: 'About Us',
                        //   onPressed: () {
                        //     navigate(context, const AboutUsScreen());
                        //   },
                        // ),
                        // MenusTile(
                        //   svgIcon: SvgConstants.downloadIcon,
                        //   title: 'Downloads',
                        //   onPressed: () {
                        //     navigate(context, const DownloadCmatKumatScreen());
                        //   },
                        // ),
                        // MenusTile(
                        //   svgIcon: SvgConstants.eventIcon,
                        //   title: 'Events',
                        //   onPressed: () {
                        //     navigate(context, const EventsScreen());
                        //   },
                        // ),
                        // MenusTile(
                        //   svgIcon: SvgConstants.faqIcon,
                        //   title: 'FAQs',
                        //   onPressed: () {
                        //     navigate(context, const FaqScreen());
                        //   },
                        // ),

                        MenusTile(
                          svgIcon: SvgConstants.contactIcon,
                          title: 'Contact Us',
                          onPressed: () {
                            navigate(context, const ContactUs());
                          },
                        ),

                        MenusTile(
                          svgIcon: SvgConstants.privacyPolicyIcon,
                          title: 'Privacy Policy',
                          onPressed: () {
                            navigate(context, const PrivacyPolicyScreen());
                          },
                        ),
                        // MenusTile(
                        //   svgIcon: SvgConstants.appVersionIcon,
                        //   title: 'App Version',
                        //   suffixWidget: const SizedBox.shrink(),
                        //   onPressed: () {
                        //     showAnimatedDialogBox(
                        //       context,
                        //       child: Center(
                        //         child: versionContoller.obx(
                        //           (state) => GenericText(
                        //             text: 'Version $state',
                        //             textColor: ColorConstants.primaryColor,
                        //             fontSize: 16,
                        //             isSemiBold: true,
                        //           ),
                        //         ),
                        //       ),
                        //       hasDefaultActionButtons: true,
                        //       cancelText: 'Ok',
                        //       cancelTextColor: ColorConstants.whiteColor,
                        //       cancelButtonColor: ColorConstants.primaryColor,
                        //       cancelBorderColor: ColorConstants.primaryColor,
                        //     );
                        //   },
                        // ),
                        MenusTile(
                          svgIcon: SvgConstants.logoutIcon,
                          iconColor: ColorConstants.redIconColorShade2,
                          title: 'Logout',
                          titleColor: ColorConstants.redIconColorShade2,
                          suffixWidget: const SizedBox.shrink(),
                          onPressed: () {
                            LogoutHelper().showLogoutDialog(context);
                          },
                        ),
                        MenusTile(
                          svgIcon: SvgConstants.profileDelete,
                          iconColor: ColorConstants.redIconColorShade2,
                          title: 'Delete Account',
                          titleColor: ColorConstants.redIconColorShade2,
                          suffixWidget: const SizedBox.shrink(),
                          onPressed: () {
                            showAccountDeleteConfirmation(context);
                          },
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  showAccountDeleteConfirmation(BuildContext context) {
    showAnimatedDialogBox(
      context,
      hasOutlinePadding: true,
      child: GenericText(
        text:
            'Are you sure you want to delete your account? This action cannot be undone.',
        textColor: ColorConstants.greyColor27,
        fontSize: 14.sp,
      ),
      cancelText: 'Cancel',
      confirmText: 'Delete',
      cancelTextColor: ColorConstants.redTextColor,
      onPressed: () async {
        Navigator.of(context).pop();
        Get.put(ProfileController()).deleteProfile(context);
      },
    );
  }
}
