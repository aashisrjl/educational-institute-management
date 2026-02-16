import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/colleges/controller/uni_faculty_controller.dart';
import 'package:sikai/src/dashboard/colleges/model/univesity_faculty_model.dart';
import 'package:sikai/src/dashboard/colleges/screen/college_faculty_screen.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_appbar.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class CollegeScreen extends StatefulWidget {
  const CollegeScreen({super.key});

  @override
  State<CollegeScreen> createState() => _CollegeScreenState();
}

class _CollegeScreenState extends State<CollegeScreen>
    with TickerProviderStateMixin {
  late TabController _controller;
  late final UniFacultyController uniFacultyController;
  final ValueNotifier<int> selectedIndex = ValueNotifier<int>(0);
  @override
  void initState() {
    super.initState();
    uniFacultyController = Get.put(UniFacultyController());
  }

  @override
  void dispose() {
    Get.delete<UniFacultyController>();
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
          Get.delete<UniFacultyController>();
        },
        child: Scaffold(
          appBar: const GenericAppBar(
            text: 'Colleges',
            hasBackbutton: false,
          ),
          body: uniFacultyController.obx(
            (state) {
              _controller =
                  TabController(length: state?.length ?? 1, vsync: this);
              selectedIndex.value = 0;
              _controller.addListener(
                () {
                  selectedIndex.value = _controller.index;
                },
              );
              return Container(
                height: double.infinity,
                width: double.infinity,
                color: ColorConstants.whiteColor,
                child: Container(
                  padding: EdgeInsets.symmetric(horizontal: 16.w),
                  child: Column(
                    children: [
                      Stack(
                        children: [
                          DecoratedBox(
                            decoration: const BoxDecoration(
                              border: Border(
                                bottom: BorderSide(
                                  color: ColorConstants.greyBorderColor,
                                ),
                              ),
                              color: ColorConstants.whiteColor,
                            ),
                            child: TabBar(
                              isScrollable: true,
                              labelColor: ColorConstants.primaryColor,
                              indicatorColor: ColorConstants.primaryColor,
                              indicatorWeight: 4,
                              labelPadding: EdgeInsets.only(top: 10.h),
                              labelStyle: getSemiBoldStyle(fontSize: 14.sp),
                              unselectedLabelColor: ColorConstants.greyColor27,
                              unselectedLabelStyle:
                                  getRegularStyle(fontSize: 13.sp),
                              controller: _controller,
                              tabs: generateDynamicTabs(
                                    uniFacilityList: state,
                                    valueNotifier: selectedIndex,
                                  ) ??
                                  const [],
                            ),
                          ),
                          ValueListenableBuilder(
                            valueListenable: selectedIndex,
                            builder: (context, value, child) {
                              return Positioned.fill(
                                child: Row(
                                  children: [
                                    Visibility(
                                      visible: selectedIndex.value != 0,
                                      child: ClipRRect(
                                        child: BackdropFilter(
                                          filter: ImageFilter.blur(
                                            sigmaX: 1.0.r,
                                            sigmaY: 1.0.r,
                                          ),
                                          child: Padding(
                                            padding: EdgeInsets.all(5.0.r),
                                            child: GestureDetector(
                                              onTap: () {
                                                selectedIndex.value =
                                                    selectedIndex.value - 1;
                                                _controller.animateTo(
                                                  selectedIndex.value,
                                                );
                                              },
                                              child: Container(
                                                padding: EdgeInsets.all(5.0.r),
                                                decoration: BoxDecoration(
                                                  color: Colors.transparent,
                                                  borderRadius:
                                                      BorderRadius.circular(
                                                    6.63.r,
                                                  ),
                                                ),
                                                child: Icon(
                                                  Icons
                                                      .arrow_back_ios_new_rounded,
                                                  size: 20.r,
                                                  color: ColorConstants
                                                      .primaryColor,
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                    const Spacer(),
                                    Visibility(
                                      visible: selectedIndex.value !=
                                          (_controller.length - 1),
                                      child: ClipRRect(
                                        child: BackdropFilter(
                                          filter: ImageFilter.blur(
                                            sigmaX: 1.0.r,
                                            sigmaY: 1.0.r,
                                          ),
                                          child: Padding(
                                            padding: EdgeInsets.all(5.0.r),
                                            child: GestureDetector(
                                              onTap: () {
                                                selectedIndex.value =
                                                    selectedIndex.value + 1;
                                                _controller.animateTo(
                                                  selectedIndex.value,
                                                );
                                              },
                                              child: Container(
                                                padding: EdgeInsets.all(3.0.r),
                                                decoration: BoxDecoration(
                                                  color: Colors.transparent,
                                                  borderRadius:
                                                      BorderRadius.circular(
                                                    6.63.r,
                                                  ),
                                                ),
                                                child: Icon(
                                                  Icons
                                                      .arrow_forward_ios_rounded,
                                                  size: 20.r,
                                                  color: ColorConstants
                                                      .primaryColor,
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                              );
                            },
                          ),
                        ],
                      ),
                      Expanded(
                        child: TabBarView(
                          controller: _controller,
                          children: generateDynamicTabChildren(
                                uniFacilityList: state,
                              ) ??
                              const [
                                CollegeFacultyScreen(
                                  faculty: [],
                                  title: 'N/a',
                                ),
                                CollegeFacultyScreen(
                                  faculty: [],
                                  title: 'N/a',
                                ),
                                CollegeFacultyScreen(
                                  faculty: [],
                                  title: 'N/a',
                                ),
                                CollegeFacultyScreen(
                                  faculty: [],
                                  title: 'N/a',
                                ),
                              ],
                        ),
                      ),
                    ],
                  ),
                ),
              );
            },
            onLoading: Center(
              child: LoadingAnimationWidget.loadingAnimation(
                color: ColorConstants.primaryColor,
                size: 50.h,
              ),
            ),
            onEmpty: const EmptyStateWidget(),
            onError: (error) => const ErrorStateWidget(),
          ),
        ),
      ),
    );
  }

  List<Widget>? generateDynamicTabs({
    List<UniversitiyFacultyModelData>? uniFacilityList,
    required ValueNotifier<int> valueNotifier,
  }) {
    List<Widget> tabWidgetList = [];
    var uniFacilityMainList = uniFacilityList;
    if (uniFacilityMainList?.isNotEmpty ?? false) {
      for (UniversitiyFacultyModelData each in uniFacilityMainList ?? []) {
        tabWidgetList.add(
          ValueListenableBuilder(
            valueListenable: valueNotifier,
            builder: (context, value, child) {
              return AnimatedContainer(
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.only(
                    topRight: Radius.circular(8.r),
                    topLeft: Radius.circular(8.r),
                  ),
                  color: valueNotifier.value == uniFacilityList?.indexOf(each)
                      ? ColorConstants.lightSecondaryColor
                      : Colors.transparent,
                ),
                padding: EdgeInsets.symmetric(vertical: 10.h, horizontal: 8.w),
                curve: Curves.easeInOut,
                duration: Duration.zero,
                child: Tooltip(
                  message: each.name,
                  // textStyle: getRegularStyle(),
                  child: ConstrainedBox(
                    constraints: BoxConstraints(
                      minWidth: 54.w,
                    ),
                    child: Center(
                      child: GenericText(
                        text: each.name ?? 'N/a',
                        hasOverflow: true,
                        fontSize: 14.sp,
                        hasLineHeight: false,
                        maxLines: 1,
                        textColor: valueNotifier.value ==
                                uniFacilityList?.indexOf(each)
                            ? ColorConstants.blackColor
                            : ColorConstants.greyTextColor2,
                      ),
                    ),
                  ),
                ),
              );
            },
          ),
        );
      }
    }

    if (tabWidgetList.isEmpty) {
      tabWidgetList.add(const SizedBox.shrink());
    }
    return tabWidgetList;
  }

  List<Widget>? generateDynamicTabChildren({
    List<UniversitiyFacultyModelData>? uniFacilityList,
  }) {
    List<Widget> tabsChildren = [];
    List<UniversitiyFacultyModelData>? mainUniFacilityList = uniFacilityList;
    if (mainUniFacilityList?.isNotEmpty ?? false) {
      for (UniversitiyFacultyModelData each in mainUniFacilityList ?? []) {
        tabsChildren.add(
          CollegeFacultyScreen(
            faculty: each.faculty,
            title: each.name ?? 'N/a',
          ),
        );
      }
      if (tabsChildren.isEmpty) {
        for (var i = 0; i < _controller.length; i++) {
          tabsChildren.add(const EmptyStateWidget());
        }
      }
    }
    return tabsChildren;
  }
}
