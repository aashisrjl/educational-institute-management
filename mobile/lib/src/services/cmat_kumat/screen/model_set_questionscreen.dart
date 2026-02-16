import 'dart:ui';

import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/main.dart';
import 'package:sikai/src/services/cmat_kumat/controller/model_set_answer_controller.dart';
import 'package:sikai/src/services/cmat_kumat/controller/timer_controller.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/src/services/cmat_kumat/screen/model_question_set_score.dart';
import 'package:sikai/src/services/cmat_kumat/screen/take_model_set_screen.dart';
import 'package:sikai/src/services/cmat_kumat/widget/model_set_question_header.dart';
import 'package:sikai/src/services/cmat_kumat/widget/model_set_question_tile.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';

class ModelSetQuestionScreen extends StatefulWidget {
  final int duration;
  final double negativeMark;
  const ModelSetQuestionScreen({
    super.key,
    required this.modelQuestionSet,
    required this.duration,
    this.isDownloaded = false,
    required this.negativeMark,
  });
  final ModelQuestionSetModel modelQuestionSet;
  final bool isDownloaded;
  @override
  State<ModelSetQuestionScreen> createState() => _ModelSetQuestionScreenState();
}

class _ModelSetQuestionScreenState extends State<ModelSetQuestionScreen>
    with TickerProviderStateMixin {
  late TabController _controller;
  late TimerController timerController;
  late ModelSetAnswerController modelSetAnswerController;
  final ValueNotifier<int> selectedIndex = ValueNotifier<int>(0);

  @override
  void initState() {
    _controller = TabController(
      length: (widget.modelQuestionSet.data!.first.subjectQuestionSets!.isEmpty
          ? 1
          : widget.modelQuestionSet.data!.first.subjectQuestionSets!.length),
      vsync: this,
    );

    selectedIndex.value = 0;
    _controller.addListener(() {
      selectedIndex.value = _controller.index;
    });
    timerController = Get.put(
      TimerController(
        context: context,
      ),
    );
    modelSetAnswerController = Get.put(ModelSetAnswerController());
    modelSetAnswerController.addUpdateAnswers(
      answer: widget.modelQuestionSet.data?.first.subjectQuestionSets ?? [],
    );
    timerController.startTimer(
      widget.duration,
      widget.negativeMark,
    );

    super.initState();
  }

  @override
  void dispose() {
    Get.delete<TimerController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: true,
      onPopInvoked: (_) {
        showAnimatedDialogBox(
          context,
          child: GenericText(
            text:
                'Are you sure you want to exit? This will discard your current progress',
            textColor: ColorConstants.greyColor27,
            fontSize: 14.sp,
          ),
          cancelText: 'No',
          confirmText: 'Yes',
          cancelTextColor: ColorConstants.redTextColor,
          onPressed: () async {
            await Get.delete<TimerController>();
            if (mounted) {
              Navigator.pop(context);
              Navigator.pop(context);
            }
          },
        );
      },
      child: Scaffold(
        appBar: AppBar(
          titleSpacing: 0,
          title: const GenericText(
            text: 'Model Set Questions',
            isMedium: true,
            fontSize: 16,
            textColor: ColorConstants.whiteColor,
          ),
          actions: [
            ButtonTheme(
              child: TextButton(
                onPressed: () {
                  var totalAnswers = 0;
                  for (SubjectQuestionSets each
                      in modelSetAnswerController.subjectAnswerModel) {
                    for (Question eachQuestion in each.question ?? []) {
                      if (eachQuestion.selectedValue != null) {
                        totalAnswers++;
                      }
                    }
                  }
                  var data =
                      widget.modelQuestionSet.data!.first.subjectQuestionSets;
                  showAnimatedDialogBox(
                    context,
                    barrierDismissable: false,
                    child: PopScope(
                      canPop: false,
                      child: Column(
                        children: [
                          GenericText(
                            text:
                                'You have answered $totalAnswers questions out of 100. Are you sure you want to submit?',
                            fontSize: 14,
                            isMedium: true,
                          ),
                        ],
                      ),
                    ),
                    onPressed: () {
                      Get.delete<TimerController>();
                      Get.delete<ModelSetAnswerController>();
                      Navigator.pop(context);
                      // navigateReplacement(
                      //   context,
                      //   ModelQuestionSetScoreScreen(
                      //     questionModel: data ?? [],
                      //   ),
                      // );
                      navigateReplacement(
                        context,
                        ModelQuestionSetScoreScreen(
                          negativeMark: widget.negativeMark,
                          questionModel: data ?? [],
                        ),
                      );
                    },
                    confirmText: 'Submit',
                  );
                },
                child: const GenericText(
                  text: 'SUBMIT',
                  fontSize: 14,
                  isBold: true,
                  textColor: ColorConstants.whiteColor,
                ),
              ),
            ),
          ],
        ),
        body: Column(
          children: [
            ModelSetQuestionHeader(
              title: widget.modelQuestionSet.data?.first.name ?? 'N/a',
            ),
            SizedBox(height: 16.h),
            // Padding(
            //   padding: EdgeInsets.symmetric(horizontal: 20.w),
            //   child: TabBar(
            //     // padding: EdgeInsets.zero,
            //     labelPadding: EdgeInsets.zero,
            //     // indicatorPadding: EdgeInsets.symmetric(vertical: 10.h),
            //     labelColor: ColorConstants.primaryColor,
            //     indicatorColor: ColorConstants.primaryColor,
            //     labelStyle: getSemiBoldStyle(fontSize: 14),
            //     unselectedLabelColor: ColorConstants.greyColor45,
            //     unselectedLabelStyle: getRegularStyle(fontSize: 13),
            //     controller: _controller,

            //     tabs: generateTabs(
            //           modelQuestionSetModel: widget.modelQuestionSet,
            //         ) ??
            //         const [
            //           Tab(text: 'Section 1'),
            //           Tab(text: 'Section 2'),
            //           Tab(text: 'Section 3'),
            //           Tab(text: 'Section 4'),
            //         ],
            //   ),
            // ),

            Padding(
              padding: EdgeInsets.symmetric(horizontal: 16.w),
              child: Stack(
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
                      unselectedLabelColor: ColorConstants.greyColor45,
                      unselectedLabelStyle: getRegularStyle(fontSize: 13.sp),
                      controller: _controller,
                      tabs: generateTabs(
                            modelQuestionSetModel: widget.modelQuestionSet,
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
                                          borderRadius: BorderRadius.circular(
                                            6.63.r,
                                          ),
                                        ),
                                        child: Icon(
                                          Icons.arrow_back_ios_new_rounded,
                                          size: 20.r,
                                          color: ColorConstants.primaryColor,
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
                                          borderRadius: BorderRadius.circular(
                                            6.63.r,
                                          ),
                                        ),
                                        child: Icon(
                                          Icons.arrow_forward_ios_rounded,
                                          size: 20.r,
                                          color: ColorConstants.primaryColor,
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
                  )
                ],
              ),
            ),
            Expanded(
              child: Padding(
                padding: EdgeInsets.symmetric(horizontal: 16.w),
                child: modelSetAnswerController.obx(
                  (state) => TabBarView(
                    controller: _controller,
                    children: generateTabsChildren(
                          modelQuestionSetModel: widget.modelQuestionSet,
                        ) ??
                        [],
                  ),
                  onError: (error) => const Center(
                    child: GenericText(
                      text: 'Ops!! Something Went Wrong.',
                      fontSize: 16,
                      isMedium: true,
                    ),
                  ),
                  onLoading: Center(
                    child: LoadingAnimationWidget.loadingAnimation(
                      color: ColorConstants.primaryColor,
                      size: 50.h,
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

  List<Widget>? generateTabs({
    required ModelQuestionSetModel modelQuestionSetModel,
    required ValueNotifier<int> valueNotifier,
  }) {
    List<Widget> tabWidgetList = [];
    var modelQuestionSetData = modelQuestionSetModel.data;
    if (modelQuestionSetData?.isNotEmpty ?? false) {
      var subjectQuestionSets =
          modelQuestionSetModel.data?.first.subjectQuestionSets;
      if (subjectQuestionSets?.isNotEmpty ?? false) {
        for (SubjectQuestionSets each in subjectQuestionSets ?? []) {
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
                    color: valueNotifier.value ==
                            subjectQuestionSets?.indexOf(each)
                        ? ColorConstants.lightPrimaryColor
                        : Colors.transparent,
                  ),
                  padding:
                      EdgeInsets.symmetric(vertical: 10.h, horizontal: 8.w),
                  curve: Curves.easeInOut,
                  duration: Duration.zero,
                  child: Tooltip(
                    message: each.name,
                    // textStyle: getRegularStyle(),
                    child: ConstrainedBox(
                      constraints: BoxConstraints(
                        minWidth: getMinWidth(
                          totalTabs: subjectQuestionSets?.length ?? 0,
                        ),
                      ),
                      child: Center(
                        child: GenericText(
                          text: each.name!,
                          hasOverflow: true,
                          fontSize: 14.sp,
                          hasLineHeight: false,
                          maxLines: 1,
                          textColor: valueNotifier.value ==
                                  subjectQuestionSets?.indexOf(each)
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
    }
    if (tabWidgetList.isEmpty) {
      tabWidgetList.add(const SizedBox.shrink());
    }
    return tabWidgetList;
  }

  List<Widget>? generateTabsChildren({
    required ModelQuestionSetModel modelQuestionSetModel,
  }) {
    List<Widget> tabsChildren = [];

    List<ModelQuestionSetData>? modelQuestionSetModeldata =
        modelQuestionSetModel.data;
    if (modelQuestionSetModeldata?.isNotEmpty ?? false) {
      List<SubjectQuestionSets>? subjectQuestionSets =
          modelQuestionSetModeldata?.first.subjectQuestionSets;

      for (SubjectQuestionSets each in subjectQuestionSets ?? []) {
        Widget child = SingleChildScrollView(
          child: Padding(
            padding: EdgeInsets.only(
              top: 16.h,
              bottom: 16.h,
            ),
            child: ListView.separated(
              separatorBuilder: (context, index) {
                return SizedBox(
                  height: 16.h,
                );
              },
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: each.question?.length ?? 0,
              itemBuilder: (context, index) {
                return ModelSetQuestionTile(
                  isTickVisible:
                      subjectQuestionSets?[subjectQuestionSets.indexOf(each)]
                              .question![index]
                              .selectedValue !=
                          null,
                  onTap: () {
                    navigate(
                      context,
                      TakeModelSetScreen(
                        negativeMarks: widget.negativeMark,
                        isDownloaded: widget.isDownloaded,
                        subQuestionNumber: index,
                        mainQuestionNumber:
                            subjectQuestionSets?.indexOf(each) ?? 0,
                        subjectQuestionSets: subjectQuestionSets,
                        tabController: _controller,
                      ),
                    );
                  },
                  questionNo: (index + 1).toString(),
                  question:
                      (each.question?[index].questionText ?? '').toString(),
                );
              },
            ),
          ),
        );

        tabsChildren.add(child);
      }
    }
    if (tabsChildren.isEmpty) {
      for (var i = 0; i < _controller.length; i++) {
        tabsChildren.add(const EmptyStateWidget());
      }
    }
    return tabsChildren;
  }
}

double getMinWidth({required int totalTabs}) {
  double eachWidth = 102.85.w;
  double totalWidth =
      MediaQuery.of(NavigationService.navigatorKey.currentContext!).size.width;
  if (totalTabs <= 4) {
    eachWidth = totalWidth / totalTabs;
  }
  return eachWidth;
}
