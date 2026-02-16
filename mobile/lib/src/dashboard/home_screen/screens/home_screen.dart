import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/widgets/generic_badge.dart';
import 'package:sikai/src/bookmarks/screens/bookmarks_screen.dart';
import 'package:sikai/src/dashboard/controller/dashboard_controller.dart';
import 'package:sikai/src/dashboard/exams/controller/exam_controller.dart';
import 'package:sikai/src/dashboard/home_screen/controller/home_controller.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/get_greeting.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/person_info_container.dart';
import 'package:sikai/src/dashboard/exams/widget/exam_card.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/src/menus/profile/screen/profile_screen.dart';
import 'package:sikai/src/notification/screens/notification_screen.dart';
import 'package:sikai/src/onboarding/widgets/custom_circular_avatar.dart';
import 'package:sikai/src/result/screen/result_screen.dart';
import 'package:sikai/utils/custom_loading/loading_animation.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_linear_progress_indicator.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int initialCorosoulIndex = 0;
  final HomeController homeController = Get.put(HomeController());
  late DashboardController dashboardController;
  late ProfileController profileController;

  @override
  void initState() {
    super.initState();
    dashboardController = Get.find();
    profileController = Get.find();
  }

  @override
  void dispose() {
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: const SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: Colors.white,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      child: RefreshIndicator(
        onRefresh: () async {
          await profileController.profile();
        },
        child: PopScope(
          canPop: true,
          child: Scaffold(
            backgroundColor: ColorConstants.greyBackgroundColor,
            body: Padding(
              padding: EdgeInsets.symmetric(horizontal: 20.w),
              child: Column(
                children: [
                  SizedBox(
                    // height: 64.h,
                    height: 55.h,
                  ),
                  Obx(
                    () => PersonInfoContainer(
                      text: GetGreeting().getGreeting(),
                      userName:
                          profileController.profileModel.value.data?.fullName ??
                              'N/a',
                      prefix: CustomCircularAvatar(
                        image: profileController
                                .profileModel.value.data?.profilePicture ??
                            profileController
                                .profileModel.value.data?.fullName?[0] ??
                            'N/A',
                        type: null,
                        onTap: () {
                          navigate(context, const ProfileScreen());
                        },
                        width: 39.r,
                        padding: 0,
                        name: profileController
                                .profileModel.value.data?.fullName?[0] ??
                            'N/A',
                      ),
                      suffix: Row(
                        children: [
                          IconButton(
                            onPressed: () {
                              navigate(
                                context,
                                const BookmarksScreen(),
                              );
                            },
                            icon: CustomSVGPicture.asset(
                              SvgConstants.bookmarkIcon,
                            ),
                          ),
                          GenericBadge(
                            badgeCount: 0,
                            child: IconButton(
                              onPressed: () {
                                navigate(
                                  context,
                                  const NotificationScreen(),
                                );
                              },
                              icon: CustomSVGPicture.asset(
                                SvgConstants.notificationIcon,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  SizedBox(
                    height: 24.h,
                  ),
                  Visibility(
                    visible: !profileController.isProfileCompleted(
                      profileModel: profileController.profileModel.value,
                    ),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Obx(() {
                          return !profileController.isProfileCompleted(
                            profileModel: profileController.profileModel.value,
                          )
                              ? Container(
                                  padding: EdgeInsets.symmetric(
                                    vertical: 22.h,
                                    horizontal: 16.w,
                                  ),
                                  decoration: BoxDecoration(
                                    color: ColorConstants.textBoxColor,
                                    borderRadius: BorderRadius.circular(
                                      8.r,
                                    ),
                                    boxShadow: [
                                      BoxShadow(
                                        color: ColorConstants.greyColor27
                                            .withOpacity(0.4),
                                        blurRadius: 1.r,
                                        offset: Offset.zero, // Shadow position
                                      ),
                                    ],
                                  ),
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    mainAxisAlignment:
                                        MainAxisAlignment.spaceAround,
                                    children: [
                                      GenericText(
                                        hasLineHeight: false,
                                        text: 'Complete your profile',
                                        textColor: ColorConstants.primaryColor,
                                        fontSize: 14.sp,
                                        isSemiBold: true,
                                      ),
                                      SizedBox(
                                        height: 12.5.h,
                                      ),
                                      Row(
                                        children: [
                                          Expanded(
                                            child: Column(
                                              crossAxisAlignment:
                                                  CrossAxisAlignment.start,
                                              mainAxisSize: MainAxisSize.min,
                                              children: [
                                                GenericText(
                                                  text: profileController
                                                          .profileModel
                                                          .value
                                                          .data
                                                          ?.fullName ??
                                                      "N/a",
                                                  fontSize: 12.sp,
                                                  isSemiBold: true,
                                                  hasLineHeight: false,
                                                ),
                                                SizedBox(
                                                  height: 18.h,
                                                ),
                                                CustomPaint(
                                                  painter:
                                                      LinearProgressIndicatorPainter(
                                                    profileController
                                                        .profileProgress(
                                                      profileModel:
                                                          profileController
                                                              .profileModel
                                                              .value,
                                                    ),
                                                  ),
                                                  child: Container(),
                                                ),
                                              ],
                                            ),
                                          ),
                                          SizedBox(
                                            width: 21.w,
                                          ),
                                          GenericButton(
                                            buttonWidth: 85.w,
                                            buttonTitle: 'Go to profile',
                                            onPressed: () {
                                              navigate(
                                                context,
                                                const ProfileScreen(),
                                              );
                                            },
                                          ),
                                        ],
                                      ),
                                    ],
                                  ),
                                )
                              : const SizedBox.shrink();
                        }),
                        SizedBox(
                          height: 15.h,
                        ),
                      ],
                    ),
                  ),
                  Obx(
                    () => Visibility(
                      visible: dashboardController.reconnectExamAvailable.value,
                      child: Container(
                        margin: EdgeInsets.only(bottom: 16.h),
                        decoration: BoxDecoration(
                            color: ColorConstants.backgroundColor,
                            borderRadius: BorderRadius.circular(8.r),
                            boxShadow: const [
                              BoxShadow(
                                  offset: Offset(0, 4),
                                  blurRadius: 18,
                                  spreadRadius: 0,
                                  color: ColorConstants.blackColor8)
                            ]),
                        padding: EdgeInsets.symmetric(
                          horizontal: 12.w,
                          vertical: 12.h,
                        ),
                        child: Row(
                          children: [
                            CustomSVGPicture.asset(
                              SvgConstants.examination,
                              width: 70.w,
                            ),
                            SizedBox(
                              width: 16.w,
                            ),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  GenericText(
                                    text:
                                        "It seems you had lost connections while giving exam , Do you want reconnect ?",
                                    fontSize: 12.sp,
                                  ),
                                  SizedBox(
                                    height: 12.h,
                                  ),
                                  GenericButton(
                                    buttonWidth: 105.w,
                                    buttonHeight: 32.h,
                                    buttonTitle: "Reconnect",
                                    fontSize: 14.sp,
                                    onPressed: () {
                                      dashboardController
                                          .recoonectExam(context);
                                    },
                                  ),
                                ],
                              ),
                            )
                          ],
                        ),
                      ),
                    ),
                  ),
                  Expanded(
                    child: ListView(
                      shrinkWrap: true,
                      padding: EdgeInsets.zero,
                      children: [
                        Obx(() {
                          return Column(
                            children: [
                              if (homeController.isLoading.value ||
                                  homeController.upcomingExams.isNotEmpty)
                                Row(
                                  mainAxisAlignment:
                                      MainAxisAlignment.spaceBetween,
                                  children: [
                                    const GenericText(
                                      text: "Upcoming Examination",
                                      isBold: true,
                                      fontSize: 14,
                                    ),
                                    GestureDetector(
                                      onTap: () {
                                        dashboardController.changeTabIndex(1);
                                      },
                                      child: const GenericText(
                                        text: "See All",
                                        isBold: true,
                                        fontSize: 14,
                                        textColor: ColorConstants.blackColor36,
                                      ),
                                    ),
                                  ],
                                ),
                              if (homeController.isLoading.value)
                                SizedBox(
                                  height: 240.h,
                                  child: LoadingAnimation(
                                    color: ColorConstants.primaryColor,
                                    size: 30.h,
                                  ),
                                )
                              else if (!homeController.isLoading.value &&
                                  homeController.upcomingExams.isNotEmpty)
                                SizedBox(
                                  height: 210.h,
                                  child: ListView.separated(
                                    padding: EdgeInsets.only(
                                      left: 6.w,
                                      right: 6.w,
                                      top: 12.h,
                                      bottom: 24.h,
                                    ),
                                    separatorBuilder: (context, index) {
                                      return SizedBox(
                                        width: 12.w,
                                      );
                                    },
                                    itemBuilder: (context, index) {
                                      var examData =
                                          homeController.upcomingExams[index];
                                      return ExamCard(
                                        examData: examData,
                                        width: 330.w,
                                        onCollectCard: () {
                                          if (Get.isRegistered<
                                              ExamController>()) {
                                            Get.find<ExamController>()
                                                .fetchAdmitCardDetails(
                                              context,
                                              examId: examData.id ?? -1,
                                            );
                                          } else {}
                                        },
                                      );
                                    },
                                    itemCount:
                                        homeController.upcomingExams.length,
                                    scrollDirection: Axis.horizontal,
                                  ),
                                ),
                              SizedBox(
                                height: 24.h,
                              ),
                            ],
                          );
                        }),
                        HomeScreenCard(
                          title: "Exams",
                          subTitle:
                              "Discover a wide range of exams, each differing in type and format.",
                          buttonTitle: "Explore Exams",
                          imagePath: PngConstants.examImage,
                          backgroundColor: ColorConstants.homeCardColor,
                          onTap: () {
                            dashboardController.changeTabIndex(1);
                          },
                        ),
                        HomeScreenCard(
                          title: "Results",
                          subTitle:
                              "Delving Deep into Your Exam Results to Offer Insightful Feedback",
                          buttonTitle: "View Results",
                          imagePath: PngConstants.resultsImage,
                          backgroundColor: ColorConstants.homeCardColor1,
                          onTap: () {
                            navigate(
                              context,
                              const ResultsScreen(),
                            );
                          },
                        ),
                        HomeScreenCard(
                          title: "Mock Tests",
                          subTitle:
                              "Preparing with Practice: The Importance of Mock Tests",
                          buttonTitle: "Explore Mock Tests",
                          imagePath: PngConstants.mockTestImage,
                          backgroundColor: ColorConstants.homeCardColor2,
                          onTap: () {
                            dashboardController.changeTabIndex(2);
                          },
                        ),
                      ],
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
}

class HomeScreenCard extends StatelessWidget {
  final String title;
  final String subTitle;
  final String imagePath;
  final String buttonTitle;
  final Color backgroundColor;
  final VoidCallback onTap;
  const HomeScreenCard({
    super.key,
    required this.title,
    required this.subTitle,
    required this.imagePath,
    required this.buttonTitle,
    required this.backgroundColor,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: EdgeInsets.only(bottom: 16.h),
      width: double.infinity,
      decoration: BoxDecoration(
        color: backgroundColor,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Stack(
        children: [
          Positioned(
            top: -40,
            right: -40,
            child: SizedBox(
              height: 117.w,
              width: 117.w,
              child: CircleAvatar(
                backgroundColor: Colors.white.withOpacity(0.1),
              ),
            ),
          ),
          Positioned(
            bottom: -40,
            left: -40,
            child: SizedBox(
              height: 117.w,
              width: 117.w,
              child: CircleAvatar(
                backgroundColor: Colors.white.withOpacity(0.1),
              ),
            ),
          ),
          Padding(
            padding: EdgeInsets.symmetric(
              horizontal: 16.w,
              vertical: 17.h,
            ),
            child: Row(
              children: [
                Expanded(
                  flex: 2,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.start,
                    children: [
                      GenericText(
                        text: title,
                        fontSize: 18.sp,
                        isBold: true,
                        textColor: ColorConstants.whiteColor,
                      ),
                      SizedBox(
                        height: 4.h,
                      ),
                      GenericText(
                        text: subTitle,
                        fontSize: 13.sp,
                        textColor: ColorConstants.whiteColor,
                      ),
                      SizedBox(
                        height: 22.h,
                      ),
                      InkWell(
                        onTap: onTap,
                        child: Container(
                          padding: EdgeInsets.symmetric(
                              horizontal: 16.w, vertical: 8.h),
                          decoration: BoxDecoration(
                            color: ColorConstants.backgroundColor,
                            borderRadius: BorderRadius.circular(35),
                          ),
                          child: GenericText(
                            text: buttonTitle,
                            fontSize: 12,
                            textColor: ColorConstants.blackTextColor,
                          ),
                        ),
                      )
                    ],
                  ),
                ),
                SizedBox(
                  width: 4.w,
                ),
                Expanded(
                  flex: 1,
                  child: Image.asset(imagePath),
                )
              ],
            ),
          )
        ],
      ),
    );
  }
}

class CoursesButton extends StatelessWidget {
  final double percentage;
  final Function()? onTap;
  const CoursesButton({
    super.key,
    required this.percentage,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap ?? () {},
      child: const ColoredBox(
        color: Colors.transparent,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          mainAxisAlignment: MainAxisAlignment.center,
          children: [],
        ),
      ),
    );
  }
}

class CustomAdvertisement {
  String? title;
  String? image;
  CustomAdvertisement({this.title, this.image});
}
