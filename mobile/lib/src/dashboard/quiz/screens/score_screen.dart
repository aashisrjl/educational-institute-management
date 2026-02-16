import 'package:flutter_svg/svg.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';
import 'package:sikai/src/dashboard/controller/dashboard_controller.dart';
import 'package:sikai/src/dashboard/quiz/controller/score_controller.dart';
import 'package:sikai/src/dashboard/quiz/model/mock_test_model.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/quiz_count_down.dart';
import 'package:sikai/src/dashboard/quiz/screens/result_preview.dart';
import 'package:sikai/src/dashboard/quiz/widgets/score_header.dart';
import 'package:sikai/src/dashboard/screens/dashboard_screen.dart';
import 'package:sikai/src/result/model/result_model.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';

import '../widgets/result_detail_card.dart';

class QuizScoreScreen extends StatefulWidget {
  QuizScoreScreen({
    super.key,
    this.resultModel,
    required this.type,
    this.mockResultModel,
  }) : assert((type == QuizType.exam && resultModel != null) ||
            (type == QuizType.mockTest && mockResultModel != null));
  final List<ExamSection> examSection = [];
  final double? negativeMark = 0;
  final QuizType type;
  final ResultModel? resultModel;
  final MockResultModel? mockResultModel;

  @override
  State<QuizScoreScreen> createState() => _QuizScoreScreenState();
}

class _QuizScoreScreenState extends State<QuizScoreScreen> {
  final ScoreController _controller = Get.put(ScoreController());

  //Values
  int totalCorrect = 0;
  int totalIncorrect = 0;
  int totalQuestions = 0;
  int totalAttempts = 0;
  double totalMarks = 0;
  num fullMarks = 0;
  num passMarks = 0;
  int totalTime = 5000;

  late ScrollController _scrollController;

  @override
  void initState() {
    _scrollController = ScrollController();
    super.initState();
    if (widget.type == QuizType.mockTest) {
      _initMockScore();
    } else {
      _initResultScore();
    }
  }

  _initMockScore() {
    totalQuestions = widget.mockResultModel?.totalQuestion ?? 0;
    totalAttempts = widget.mockResultModel?.totalAttempted ?? 0;
    totalCorrect = widget.mockResultModel?.totalCorrect ?? 0;
    totalIncorrect = widget.mockResultModel?.totalInCorrect ?? 0;
    fullMarks = widget.mockResultModel?.fullMarks ?? 0;
    passMarks = widget.mockResultModel?.passMarks ?? 0;
    totalTime = widget.mockResultModel?.totalTime ?? 0;
    if (widget.mockResultModel?.hasNegativeMarking ?? false) {
      var negMarks = ((widget.mockResultModel?.negativeMarking ?? 0) / 100) *
          (widget.mockResultModel?.totalScore ?? 0);
      totalMarks = (widget.mockResultModel?.totalScore ?? 0) - negMarks;
    } else {
      totalMarks = widget.mockResultModel?.totalScore ?? 0;
    }
    WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
      _controller.checkResult(widget.resultModel ?? ResultModel());
    });
  }

  _initResultScore() async {
    await _controller.fetchResultDetails(
        resultId: widget.resultModel?.id ?? -1);
    if (_controller.resultModel.value != null) {
      _controller.resultModel.value!.updateWith(widget.resultModel!);
      totalCorrect =
          _controller.resultModel.value?.totalRightAnswers?.round() ?? 0;
      totalIncorrect =
          _controller.resultModel.value?.totalWrongAnswers?.round() ?? 0;
      totalMarks = (_controller.resultModel.value?.marks ?? 0) * 1.0;
      fullMarks = _controller.resultModel.value?.fullMarks ?? 0;
      passMarks = _controller.resultModel.value?.passMarks ?? 0;
    }
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      padding: EdgeInsets.zero,
      child: _controller.obx(
        onEmpty: const EmptyStateWidget(),
        onError: (error) => const ErrorStateWidget(),
        onLoading: Center(
          child: LoadingAnimationWidget.loadingAnimation(
            color: ColorConstants.primaryColor,
            size: 50.h,
          ),
        ),
        (state) => CustomScrollView(
          controller: _scrollController,
          slivers: [
            SliverAppBar(
              expandedHeight: 335.h,
              pinned: true,
              bottom: PreferredSize(
                preferredSize: Size.fromHeight(60.h),
                child: SizedBox(
                  height: 40.h,
                ),
              ),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.only(
                  bottomLeft: Radius.circular(12.r),
                  bottomRight: Radius.circular(12.r),
                ),
              ),
              flexibleSpace: ScoreHeader(
                totalCorrect: totalCorrect,
                totalIncorrect: totalIncorrect,
                fullMarks: fullMarks,
                totalScore: totalMarks,
                totalTimeTaken: totalTime,
                showFloatingDetails: widget.type == QuizType.exam,
              ),
            ),
            if (widget.type == QuizType.mockTest)
              mockScoreView(context)
            else
              examScoreView(context)
          ],
        ),
      ),
    );
  }

  SliverToBoxAdapter mockScoreView(BuildContext context) {
    return SliverToBoxAdapter(
      key: const ValueKey("Mock"),
      child: Padding(
        padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 60.h),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.start,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            GenericText(
              text: "Test Summary",
              fontSize: 14.sp,
              isBold: true,
            ),
            SizedBox(
              height: 8.h,
            ),
            ResultDetailCard(
              title: "Total Question: $totalQuestions",
              bgColor: ColorConstants.infoBGColor,
              titleColor: ColorConstants.infoColor,
            ),
            ResultDetailCard(
              title: "Total Correct Answers",
              value: "$totalCorrect/$totalQuestions",
              bgColor: ColorConstants.greenButtonColor,
              titleColor: ColorConstants.successTextColor,
            ),
            ResultDetailCard(
              title: "Total Wrong Answers",
              value: "$totalIncorrect/$totalQuestions",
              bgColor: ColorConstants.failBGColor,
              titleColor: ColorConstants.failTextColor,
            ),
            ResultDetailCard(
              title: "Total Questions Attempted",
              value: "$totalAttempts/$totalQuestions",
              bgColor: ColorConstants.neutralGrey50,
              titleColor: ColorConstants.neutralGrey500,
            ),
            ResultDetailCard(
              title: "Total Time Taken",
              value: _getTimeTaken(),
              bgColor: ColorConstants.pendingBGColor,
              titleColor: ColorConstants.pendingTextColor,
            ),
            SizedBox(
              height: 16.h,
            ),
            GenericText(
              text: _getMessage(),
              fontSize: 14.sp,
            ),
            SizedBox(
              height: 21.h,
            ),
            Row(
              children: [
                Expanded(
                  child: GenericButton(
                    buttonTitle: "Go Home",
                    fontSize: 14.sp,
                    buttonColor: Colors.transparent,
                    textColor: ColorConstants.primaryColor,
                    onPressed: () {
                      if (Get.isRegistered<DashboardController>()) {
                        Get.find<DashboardController>().changeTabIndex(0);
                      }
                      navigateAndRemoveAll(
                        context,
                        const DashboardScreen(),
                      );
                    },
                  ),
                ),
                SizedBox(
                  width: 16.w,
                ),
                Expanded(
                  child: GenericButton(
                    buttonTitle: "Retake Test",
                    onPressed: () {
                      navigateReplacement(
                        context,
                        QuizCountDownScreen(
                          title: widget.mockResultModel!.examData?.name ??
                              "Mock Test",
                          examData: widget.mockResultModel!.examData!,
                          quizType: QuizType.mockTest,
                        ),
                      );
                    },
                    fontSize: 14.sp,
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  SliverToBoxAdapter examScoreView(BuildContext context) {
    final resultModel = _controller.resultModel.value;
    return SliverToBoxAdapter(
      key: const ValueKey("Exam"),
      child: Padding(
        padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 60.h),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.start,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                GenericText(
                  text: "Exam Summary",
                  fontSize: 14.sp,
                  isBold: true,
                ),
                if (_controller.resultModel.value?.rank != null)
                  RichText(
                    text: TextSpan(
                      style: getBoldStyle(),
                      children: [
                        TextSpan(
                          text: 'Rank: ',
                          style: getBoldStyle(fontSize: 14.sp),
                        ),
                        if (_controller.resultModel.value!.rank! <= 3)
                          WidgetSpan(
                            child: SvgPicture.asset(
                              SvgConstants.rankSvg,
                              height: 15.r,
                              width: 15.r,
                            ),
                          )
                        else
                          TextSpan(
                            text: _controller.resultModel.value?.rank
                                    ?.toString() ??
                                'N/A',
                          ),
                        TextSpan(
                          text:
                              '/${_controller.resultModel.value?.totalStudentCount ?? 0}',
                        )
                      ],
                    ),
                  ),
              ],
            ),
            SizedBox(
              height: 8.h,
            ),
            ResultDetailCard(
              title: "Total Question: ${resultModel?.totalQuestionCount ?? 0}",
              bgColor: ColorConstants.infoBGColor,
              titleColor: ColorConstants.infoColor,
            ),
            Column(
              mainAxisSize: MainAxisSize.min,
              children: (resultModel?.sectionResult ?? [])
                  .map(
                    (section) => ResultDetailCard(
                        title: section.sectionName ?? 'N/A',
                        value:
                            '${section.marksObtained?.round() ?? 0}/${section.totalMarks?.round() ?? 0}',
                        titleColor: ColorConstants.blackColor,
                        bgColor: ColorConstants.greyBackgroundColor),
                  )
                  .toList(),
            ),
            SizedBox(
              height: 16.h,
            ),
            GenericText(
              text: _getMessage(),
              fontSize: 14.sp,
            ),
            SizedBox(
              height: 21.h,
            ),
            Row(
              children: [
                Expanded(
                  child: GenericButton(
                    buttonTitle: "Go Home",
                    fontSize: 14.sp,
                    buttonColor: Colors.transparent,
                    textColor: ColorConstants.primaryColor,
                    onPressed: () {
                      if (Get.isRegistered<DashboardController>()) {
                        Get.find<DashboardController>().changeTabIndex(0);
                      }
                      navigateAndRemoveAll(
                        context,
                        const DashboardScreen(),
                      );
                    },
                  ),
                ),
                SizedBox(
                  width: 16.w,
                ),
                Expanded(
                  child: GenericButton(
                    buttonTitle: "View Details",
                    fontSize: 14.sp,
                    onPressed: () {
                      navigate(
                        context,
                        const ResultPreview(),
                      );
                    },
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  String _getMessage() {
    final percentage = (totalMarks / fullMarks) * 100;
    if (totalMarks >= passMarks) {
      if (percentage >= 85) {
        return 'Exceptional performance! You have scored ${totalMarks.round()} out of ${fullMarks.round()}, which is truly outstanding. Your hard work and dedication have paid off brilliantly. Keep up the excellent work and continue to aim high!';
      } else if (percentage >= 65) {
        return 'Great job! Your score of ${totalMarks.round()} out of ${fullMarks.round()} places you in the average range. This shows solid understanding and effort. With a bit more dedication, you can reach even higher scores. Keep pushing forward!';
      } else {
        return '`Well done! You have passed with a score of ${totalMarks.round()} out of ${fullMarks.round()}. This is a great accomplishment. Keep up the good work and continue to build on this success!';
      }
    } else {
      return "Unfortunately, you did not pass this time. Your score is ${totalMarks.round()} out of ${fullMarks.round()}. Don't be discouraged; use this as a learning experience and strive to improve. We believe in your potential and know you can achieve better results next time.";
    }
  }

  String _getTimeTaken() {
    try {
      var hours = totalTime ~/ 3600;

      var minutes = (totalTime - (hours * 3600)) ~/ 60;
      var seconds = (totalTime - (hours * 3600) - minutes * 60);

      var hrsString =
          hours > 0 ? "$hours ${hours > 1 ? "hours" : "hour"} " : "";
      var minString =
          minutes > 0 ? "$minutes ${minutes > 1 ? "mins" : "min"} " : "";
      var secondsString =
          seconds > 0 ? "$seconds ${seconds > 1 ? "secs" : "sec"}" : "";

      return "$hrsString $minString $secondsString";
    } catch (e) {
      return "N/A";
    }
  }
}

String getSelectedIndex(String? value) {
  if (value == null) {
    return 'N/A';
  } else if (value.isEmpty) {
    return 'N/A';
  } else {
    if (value == '0') {
      return 'A';
    } else if (value == '1') {
      return 'B';
    } else if (value == '2') {
      return 'C';
    } else if (value == '3') {
      return 'D';
    } else if (value == '4') {
      return 'E';
    } else if (value == '5') {
      return 'F';
    } else if (value == '6') {
      return 'G';
    } else if (value == '7') {
      return 'H';
    } else if (value == '8') {
      return 'I';
    } else {
      return '';
    }
  }
}
