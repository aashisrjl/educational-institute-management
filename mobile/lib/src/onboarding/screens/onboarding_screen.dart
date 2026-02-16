import 'package:expandable_page_view/expandable_page_view.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/font_constants.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/src/auth/permission_screen.dart';
import 'package:sikai/src/onboarding/constants/onboarding_data.dart';
import 'package:sikai/src/onboarding/widgets/custom_progress_button.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/secure_storage_client.dart';
import 'package:sikai/utils/svg_pictures.dart';

class OnboardingScreen extends StatefulWidget {
  const OnboardingScreen({super.key});

  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen>
    with SingleTickerProviderStateMixin {
  PageController pageController = PageController();
  Animation<double>? _progressAnimation;
  AnimationController? _progressAnimcontroller;
  double? growStepWidth, beginWidth, endWidth = 0.0;
  var secureClient = SecureClient.instance;

  @override
  void initState() {
    super.initState();

    _progressAnimcontroller = AnimationController(
      duration: const Duration(milliseconds: 200),
      vsync: this,
    );

    _progressAnimation = Tween<double>(begin: beginWidth, end: endWidth)
        .animate(_progressAnimcontroller!);

    _setForwardAnimation(1);
  }

  _setReverseAnimation(int curPageIndex) {
    setState(() {
      growStepWidth = 1 / OnboardingData.onboardingData.length;
      beginWidth = (growStepWidth! * (curPageIndex + 1)).abs();
      endWidth = (growStepWidth! * (curPageIndex)).abs();

      _progressAnimation = Tween<double>(begin: beginWidth, end: endWidth)
          .animate(_progressAnimcontroller!);
    });

    _progressAnimcontroller?.forward();
  }

  _setForwardAnimation(int curPageIndex) {
    setState(() {
      growStepWidth = 1 / OnboardingData.onboardingData.length;
      beginWidth = growStepWidth! * (curPageIndex - 1);
      endWidth = growStepWidth! * curPageIndex;

      _progressAnimation = Tween<double>(begin: beginWidth, end: endWidth)
          .animate(_progressAnimcontroller!);
    });

    _progressAnimcontroller?.forward();
  }

  @override
  void dispose() {
    pageController.dispose();
    _progressAnimcontroller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: const SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: Colors.transparent,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      child: Scaffold(
        backgroundColor: ColorConstants.backgroundColor,
        body: SafeArea(
          child: Center(
            child: Padding(
              padding: EdgeInsets.symmetric(horizontal: 30.w),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  ExpandablePageView.builder(
                    itemBuilder: (BuildContext context, int index) {
                      return Column(
                        children: [
                          CustomSVGPicture.asset(
                            OnboardingData.onboardingData[index]['image']!,
                            height: 249.h,
                            width: 254.w,
                          ),
                          SizedBox(
                            height: 64.h,
                          ),
                          Text(
                            OnboardingData.onboardingData[index]['text']!,
                            style: getSemiBoldStyle(
                              fontSize: 24.sp,
                              hasLineHeight: false,
                            ),
                            textAlign: TextAlign.center,
                          )
                        ],
                      );
                    },
                    controller: pageController,
                    itemCount: OnboardingData.onboardingData.length,
                    onPageChanged: (value) {
                      _progressAnimcontroller?.reset();

                      if (value.toDouble() >= pageController.page!.toDouble()) {
                        _setForwardAnimation(value + 1);
                      } else {
                        _setReverseAnimation(value + 1);
                      }
                    },
                  ),
                  SizedBox(
                    height: 76.h,
                  ),
                  AnimatedProgressButton(
                    height: 100.h,
                    strokeWidth: 30.r,
                    animation: _progressAnimation,
                    onPressed: () async {
                      if (pageController.page !=
                          OnboardingData.onboardingData.length - 1) {
                        pageController.nextPage(
                          duration: const Duration(milliseconds: 500),
                          curve: Curves.easeInOut,
                        );
                      } else {
                        await secureClient.writeSecureValue(
                          value: 'true',
                          key: SecureConstants.onboardingKey,
                        );
                        if (mounted) {
                          navigateReplacement(
                            context,
                            PermissionScreen(),
                          );
                        }
                      }
                    },
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
