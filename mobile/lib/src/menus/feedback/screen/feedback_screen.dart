import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/feedback/controller/feedback_controller.dart';
import 'package:sikai/src/menus/feedback/screen/my_feedback_screen.dart';
import 'package:sikai/src/menus/feedback/screen/post_feedback_screen.dart';
import 'package:sikai/utils/generic_appbar.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class FeedbackScreen extends StatefulWidget {
  const FeedbackScreen({super.key});

  @override
  State<FeedbackScreen> createState() => _FeedbackScreenState();
}

class _FeedbackScreenState extends State<FeedbackScreen>
    with SingleTickerProviderStateMixin {
  late FeedbackController feedbackController;
  late TabController _controller;

  @override
  void initState() {
    super.initState();
    feedbackController = Get.put(FeedbackController());
    _controller = TabController(
      length: 2,
      vsync: this,
    );
  }

  @override
  void dispose() {
    Get.delete<FeedbackController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: const SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: ColorConstants.primaryColor,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      child: PopScope(
        canPop: true,
        onPopInvoked: (didPop) {
          Get.delete<FeedbackController>();
        },
        child: Scaffold(
          appBar: const GenericAppBar(
            text: 'Feedback',
            hasBackbutton: false,
          ),
          body: Container(
            height: double.infinity,
            width: double.infinity,
            color: ColorConstants.whiteColor,
            padding: EdgeInsets.symmetric(vertical: 24.h, horizontal: 20.h),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                DefaultTabController(
                  length: 2,
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Container(
                        padding: EdgeInsets.all(1.r),
                        decoration: BoxDecoration(
                          color: ColorConstants.tileBorderColor,
                          borderRadius: BorderRadius.circular(
                            9.r,
                          ),
                        ),
                        child: TabBar(
                          controller: _controller,
                          onTap: (value) {},
                          indicatorWeight: 6,
                          labelColor: ColorConstants.whiteColor,
                          automaticIndicatorColorAdjustment: true,
                          unselectedLabelColor: ColorConstants.greyTextColor2,
                          indicatorSize: TabBarIndicatorSize.tab,
                          labelStyle: getSemiBoldStyle(
                            hasLineHeight: false,
                            color: ColorConstants.lightPrimaryColor,
                            fontSize: 13.sp,
                          ),
                          unselectedLabelStyle: getRegularStyle(
                            hasLineHeight: false,
                            color: ColorConstants.redBorderColor,
                            fontSize: 13.sp,
                          ),
                          tabs: const [
                            Tab(
                              text: 'Feedback Form',
                            ),
                            Tab(
                              text: 'My Feedbacks',
                            ),
                          ],
                          padding: EdgeInsets.zero,
                          indicator: BoxDecoration(
                            color: ColorConstants.primaryColor,
                            borderRadius: BorderRadius.circular(7.r),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: TabBarView(
                    controller: _controller,
                    children: const [
                      PostFeedbackScreen(),
                      MyFeedBackScreen(),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
