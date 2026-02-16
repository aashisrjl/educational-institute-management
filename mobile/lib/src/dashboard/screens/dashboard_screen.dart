import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/services/push_notification_service.dart';
import 'package:sikai/src/dashboard/controller/dashboard_controller.dart';
import 'package:sikai/src/dashboard/exams/controller/exam_controller.dart';
import 'package:sikai/src/dashboard/exams/model/exam_type_enum.dart';
import 'package:sikai/src/dashboard/exams/screen/exam_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/home_screen.dart';
import 'package:sikai/src/dashboard/mock_test/controller/mock_test_controller.dart';
import 'package:sikai/src/dashboard/mock_test/screen/mock_test_screen.dart';
import 'package:sikai/src/forum/screen/forum_screen.dart';
import 'package:sikai/src/menus/screen/menus_screen.dart';
import 'package:sikai/src/splash/controller/version_controller.dart';
import 'package:sikai/utils/logout_helper.dart';
import 'package:sikai/utils/secure_storage_client.dart';
import 'package:sikai/utils/svg_pictures.dart';

// var initialIndex = StateProvider<int?>((ref) => null);
class DynamicPages extends StatelessWidget {
  final Widget? child;
  final String? title;
  final String? icon;

  const DynamicPages({
    Key? key,
    this.child = const SizedBox.shrink(),
    required this.title,
    this.icon,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return child!;
  }
}

class TempPage extends StatelessWidget {
  final String title;
  final Color color;

  const TempPage({Key? key, required this.title, required this.color})
      : super(key: key);

  @override
  Widget build(BuildContext context) {
    return const SafeArea(
      child: Scaffold(
        backgroundColor: ColorConstants.whiteColor,
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [],
          ),
        ),
      ),
    );
  }
}

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen>
    with SingleTickerProviderStateMixin {
  late DashboardController controller;
  late VersionContoller versionContoller;
  final _secureClient = SecureClient.instance;
  AnimationController? _controller;
  Animation<double>? _animation;
  final pushController = Get.put(PushNotificationService());

  @override
  void initState() {
    super.initState();
    controller = Get.put(DashboardController());
    versionContoller = Get.put(VersionContoller());
    Get.put(ExamController(examType: ExamType.online),
        tag: ExamType.online.toString());
    Get.put(ExamController(examType: ExamType.physical),
        tag: ExamType.physical.toString());
    Get.put(MockTestController());

    _secureClient.writeSecureValue(
      value: DateTime.now().toString(),
      key: SecureConstants.latestUsageKey,
    );
    _controller = AnimationController(
      duration: const Duration(milliseconds: 400),
      vsync: this,
    );
    _controller?.forward();
    _animation = CurvedAnimation(parent: _controller!, curve: Curves.easeInOut);
    controller.checkForDisconnectedExam(context);
  }

  static const List<DynamicPages> _dynamicPages = [
    DynamicPages(
      title: 'Home',
      icon: SvgConstants.homeIcon,
      child: HomeScreen(),
    ),
    DynamicPages(
      title: 'Exams',
      icon: SvgConstants.clipboardTextIcon,
      child: ExamScreen(),
    ),
    DynamicPages(
      title: 'Forums',
      icon: SvgConstants.forumIcon,
      child: ForumsScreen(),
    ),
    DynamicPages(
      title: 'Mock Tests',
      icon: SvgConstants.documentCopyIcon,
      child: MockTestScreen(),
    ),
    DynamicPages(
      title: 'Menu',
      icon: SvgConstants.menuIcon,
      child: MenusScreen(),
    ),
  ];
  List<int> navigationIndexList = [0];

  void _onItemTapped(int index, {bool shouldAdd = true}) {
    if (shouldAdd) {
      navigationIndexList.add(index);
    }
    controller.changeTabIndex(index);
    // pageController.jumpToPage(index);
  }

  final _scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, result) {
        if (navigationIndexList.length == 1) {
          {
            LogoutHelper().showLogoutDialog(context);
          }
        } else {
          navigationIndexList = [0];

          // _onItemTapped(navigationIndexList.last, shouldAdd: false);
          _onItemTapped(navigationIndexList.last, shouldAdd: false);
          setState(() {});
        }
      },
      child: Scaffold(
        key: _scaffoldKey,
        body: PageView.builder(
          controller: controller.pageController,
          physics: const NeverScrollableScrollPhysics(),
          // scrollDirection: ,
          itemBuilder: ((context, index) => FadeTransition(
                opacity: _animation!,
                child: _dynamicPages[index].child,
              )),
          itemCount: _dynamicPages.length,
        ),
        bottomNavigationBar: Obx(
          () {
            return CustomBottonNavigationBar(
              dynamicPages: _dynamicPages,
              onTap: (index) {
                _onItemTapped(index!);
                _controller?.forward(from: 0);
              },
              selectedIndex: controller.tabIndex.value,
            );
          },
        ),
      ),
    );
  }
}

class CustomBottonNavigationBar extends StatelessWidget {
  final List<DynamicPages>? dynamicPages;
  final int? selectedIndex;
  final Function(int?)? onTap;

  const CustomBottonNavigationBar({
    super.key,
    this.selectedIndex,
    this.onTap,
    required this.dynamicPages,
  });

  List<BottomNavigationBarItem> generateBottonNavigationItems({
    required List<DynamicPages> pages,
  }) {
    List<BottomNavigationBarItem> bottomPages = [];
    for (var each in pages) {
      bottomPages.add(
        BottomNavigationBarItem(
          icon: Padding(
            padding: EdgeInsets.symmetric(vertical: 9.42.h),
            child: each.icon != null && each.icon!.isNotEmpty
                ? CustomSVGPicture.asset(
                    each.icon!,
                    width: 24.w,
                    height: 24.w,
                    color: ColorConstants.greyColor45,
                  )
                : Text(each.title!),
          ),
          activeIcon: Padding(
            padding: EdgeInsets.symmetric(vertical: 9.42.h),
            child: each.icon != null && each.icon!.isNotEmpty
                ? CustomSVGPicture.asset(
                    each.icon!,
                    width: 24.w,
                    height: 24.w,
                    color: ColorConstants.primaryColor,
                  )
                : Text(
                    each.title!,
                    selectionColor: ColorConstants.primaryColor,
                  ),
          ),
          label: each.title,
        ),
      );
    }
    return bottomPages;
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(vertical: 3.h),
      decoration: BoxDecoration(
        border: Border(
          top: BorderSide(
            width: 1.h,
            color: ColorConstants.greyBorderColor.withOpacity(0.5),
          ),
        ),
        color: ColorConstants.whiteColor,
      ),
      child: BottomNavigationBar(
        elevation: 0,
        backgroundColor: ColorConstants.whiteColor,
        unselectedItemColor: ColorConstants.greyColor45,
        // fixedColor: Colors.amber,
        type: BottomNavigationBarType.fixed,
        selectedItemColor: ColorConstants.primaryColor,
        // selectedFontSize: 20.sp,
        selectedLabelStyle: getBoldStyle(
          fontSize: 12.sp,
        ),
        unselectedLabelStyle: getBoldStyle(
          fontSize: 12.sp,
        ),
        items: generateBottonNavigationItems(pages: dynamicPages!),
        currentIndex: selectedIndex!,

        onTap: onTap ?? (value) {},
      ),
    );
  }
}
