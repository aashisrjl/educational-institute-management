
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/exams/controller/exam_controller.dart';
import 'package:sikai/src/dashboard/exams/model/exam_type_enum.dart';
import 'package:sikai/src/dashboard/exams/screen/exam_filter_screen.dart';
import 'package:sikai/src/dashboard/exams/widget/exam_card.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class ExamScreen extends StatefulWidget {
  const ExamScreen({super.key});

  @override
  State<ExamScreen> createState() => _ExamScreenState();
}

class _ExamScreenState extends State<ExamScreen>
    with SingleTickerProviderStateMixin {
  final _onlineExamController =
      Get.find<ExamController>(tag: ExamType.online.toString());
  final _physicalExamController =
      Get.find<ExamController>(tag: ExamType.physical.toString());
  late PageController _pageController;
  late TabController _tabController;
  DateTimeRange? dateTimeRange;

  @override
  initState() {
    super.initState();
    _pageController = PageController(
      initialPage: 0,
    );
    _tabController = TabController(length: 2, vsync: this);
    _onlineExamController.getExamsByEducationLevel();
    _physicalExamController.getExamsByEducationLevel();
    _tabListener();
  }

  _tabListener() {
    _tabController.addListener(
      () {
        _pageController.animateToPage(
          _tabController.index,
          duration: const Duration(milliseconds: 200),
          curve: Curves.linear,
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      hasBackbutton: false,
      padding: EdgeInsets.zero,
      appBarTitle: "Exams",
      appBarSuffixWidget: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          InkWell(
            splashColor: Colors.transparent,
            onTap: _showFilterScreen,
            child: Row(
              children: [
                CustomSVGPicture.asset(
                  SvgConstants.filterIcon,
                  height: 20.w,
                  width: 20.w,
                ),
                SizedBox(
                  width: 6.w,
                ),
                GenericText(
                  text: "Filter",
                  isSemiBold: true,
                  fontSize: 16.sp,
                  textColor: ColorConstants.whiteColor,
                ),
              ],
            ),
          )
        ],
      ),
      child: Column(
        children: [
          TabBar(
            controller: _tabController,
            indicatorColor: ColorConstants.primaryColor,
            dividerColor: Colors.transparent,
            indicatorSize: TabBarIndicatorSize.tab,
            labelStyle: getSemiBoldStyle(
                fontSize: 14.sp, color: ColorConstants.blackColor),
            unselectedLabelColor: ColorConstants.greyColor9,
            labelColor: ColorConstants.primaryColor,
            tabs: const [
              Tab(
                text: "Online Exam",
              ),
              Tab(
                text: "Physical Exam",
              )
            ],
          ),
          Expanded(
            child: PageView.builder(
              controller: _pageController,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: 2,
                itemBuilder: (context, index) {
                  var examController = (index == 0)
                      ? _onlineExamController
                      : _physicalExamController;

                  return RefreshIndicator(
                    onRefresh: () => examController.getExamsByEducationLevel(),
                    child: examController.obx(
                      (state) => ListView.separated(
                        padding: EdgeInsets.symmetric(
                            horizontal: 20.w, vertical: 20.h),
                        itemBuilder: (context, index) {
                          var examData = examController.exams[index];
                          return ExamCard(
                            examData: examData,
                            onCollectCard: () {
                              examController.fetchAdmitCardDetails(context,
                                  examId: examData.id!);
                            },
                            onCancelRequest: () {
                              examController.cancelExamRequest(context,
                                  examRequestId: examData.examRequestId!);
                            },
                            onApply: () {
                              if (examData.examRequestId == null) {
                                examController.applyForExam(context,
                                    examId: examData.id!);
                              } else {
                                examController.reapplyExam(
                                  context,
                                  examId: examData.id!,
                                  examRequestId: examData.examRequestId!,
                                );
                              }
                            },
                          );
                        },
                        separatorBuilder: (context, index) {
                          return SizedBox(
                            height: 16.h,
                          );
                        },
                        itemCount: examController.exams.length,
                      ),
                      onEmpty: const EmptyStateWidget(),
                      onError: (error) => const ErrorStateWidget(),
                      onLoading: Center(
                        child: LoadingAnimationWidget.loadingAnimation(
                          color: ColorConstants.primaryColor,
                          size: 50.h,
                        ),
                      ),
                    ),
                  );
                }),
          ),
        ],
      ),
    );
  }

  _showFilterScreen() async {
    showModalBottomSheet(
      context: context,
      isDismissible: false,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.only(
          topLeft: Radius.circular(12.r),
          topRight: Radius.circular(12.r),
        ),
      ),
      builder: (context) {
        return ExamFilterScreen(
          dateTimeRange: dateTimeRange,
          onFilter: (dateRange) {
            dateTimeRange = dateRange;
            _onlineExamController.getExamsByEducationLevel(dateRange: dateTimeRange);
            _physicalExamController.getExamsByEducationLevel(dateRange: dateTimeRange);
          },
        );
      },
    );
  }

  @override
  dispose(){
    _tabController.dispose();
    super.dispose();


  }

}
