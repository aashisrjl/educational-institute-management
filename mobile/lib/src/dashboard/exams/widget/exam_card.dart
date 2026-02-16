import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/extension/string_extebsion.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/quiz_instruction_screen.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ExamCard extends StatelessWidget {
  final ExamData examData;
  final bool showBrief;
  final bool isMockTest;
  final double? width;
  final VoidCallback? onApply;
  final VoidCallback? onCancelRequest;
  final VoidCallback? onCollectCard;

  const ExamCard({
    super.key,
    this.showBrief = false,
    this.isMockTest = false,
    this.width,
    this.onApply,
    this.onCollectCard,
    required this.examData,
    this.onCancelRequest,
  });

  @override
  Widget build(BuildContext context) {
    return Wrap(
      children: [
        Container(
          width: width,
          padding: EdgeInsets.all(12.w),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(8.r),
            color: ColorConstants.backgroundColor,
            boxShadow: [
              BoxShadow(
                color: ColorConstants.blackColor.withOpacity(0.05),
                blurRadius: 16,
                spreadRadius: 2,
                offset: const Offset(0, 0),
              ),
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Expanded(
                    child: GenericText(
                      text: isMockTest
                          ? examData.name ?? ""
                          : "${examData.name ?? ""}-${examData.admissionTest?.name ?? ""}",
                      isBold: true,
                      maxLines: 1,
                      fontSize: 14.sp,
                      textColor: ColorConstants.blackTextColor,
                    ),
                  ),
                  SizedBox(
                    width: 16.w,
                  ),
                  Container(
                    padding: EdgeInsets.symmetric(
                      horizontal: 16.w,
                      vertical: 4.h,
                    ),
                    decoration: BoxDecoration(
                      color: ColorConstants.greyBoxColor,
                      borderRadius: BorderRadius.circular(32.r),
                    ),
                    child: GenericText(
                      text:
                          "Total Marks: ${double.parse(examData.admissionTest?.fullMarks ?? "0.00").round()}",
                      isSemiBold: true,
                      fontSize: 12.sp,
                      textColor: ColorConstants.greyTextColor,
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 6.h,
              ),
              Row(
                children: [
                  Expanded(
                    child: Row(
                      children: [
                        CustomSVGPicture.asset(
                          SvgConstants.fileIcon,
                          height: 16.w,
                          width: 16.w,
                          color: ColorConstants.secondaryColor,
                        ),
                        SizedBox(
                          width: 4.w,
                        ),
                        Expanded(
                          child: GenericText(
                            text: "${examData.questionCount} Total Questions",
                            isSemiBold: true,
                            maxLines: 1,
                            fontSize: 12.sp,
                            hasOverflow: true,
                            textColor: ColorConstants.secondaryColor,
                          ),
                        ),
                      ],
                    ),
                  ),
                  SizedBox(
                    width: 12.w,
                  ),
                  if (examData.startTime != null && examData.endTime != null)
                    Expanded(
                      child: Row(
                        children: [
                          CustomSVGPicture.asset(
                            SvgConstants.clockIcon,
                            height: 16.w,
                            width: 16.w,
                            color: ColorConstants.secondaryColor,
                          ),
                          SizedBox(
                            width: 4.w,
                          ),
                          Expanded(
                            child: GenericText(
                              text: _getTotalTime(),
                              isSemiBold: true,
                              hasOverflow: true,
                              maxLines: 1,
                              fontSize: 12.sp,
                              textColor: ColorConstants.secondaryColor,
                            ),
                          ),
                        ],
                      ),
                    ),
                ],
              ),
              if (!isMockTest)
                Padding(
                  padding: EdgeInsets.only(top: 6.h),
                  child: Row(
                    children: [
                      GenericText(
                        text: (examData.date == null ||
                                examData.startTime == null)
                            ? "Date: N/A"
                            : "Date: ${("${examData.date} ${examData.startTime}").toLocalDate().prettyDateTime()}",
                        isSemiBold: true,
                        fontSize: 12.sp,
                        textColor: ColorConstants.blackColor64,
                      ),
                      SizedBox(
                        height: 12.w,
                      ),
                      Expanded(
                        child: Align(
                          alignment: Alignment.centerRight,
                          child: GenericText(
                            text:
                                "Exam Type: ${examData.type == "ph" ? "Physical" : "Online"}",
                            isSemiBold: true,
                            fontSize: 12.sp,
                            textColor: ColorConstants.blackColor64,
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              if (!isMockTest)
                Padding(
                  padding: EdgeInsets.only(
                    top: 6.h,
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      GenericText(
                        text: "Admit Card Approval",
                        isSemiBold: true,
                        fontSize: 12.sp,
                        textColor: ColorConstants.blackColor64,
                      ),
                      Container(
                        margin: EdgeInsets.only(left: 8.w),
                        padding: EdgeInsets.symmetric(
                          horizontal: 16.w,
                          vertical: 4.h,
                        ),
                        decoration: BoxDecoration(
                          color: _getExamStatusColor(),
                          borderRadius: BorderRadius.circular(32.r),
                        ),
                        child: GenericText(
                          text: _getExamStatusText(),
                          isSemiBold: true,
                          fontSize: 12.sp,
                          textColor: _getExamStatusTextColor(),
                        ),
                      ),
                    ],
                  ),
                ),
              if (!isMockTest)
                Padding(
                  padding: EdgeInsets.only(
                    top: 6.h,
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      GenericText(
                        text: "Application Status",
                        isSemiBold: true,
                        fontSize: 12.sp,
                        textColor: ColorConstants.blackColor64,
                      ),
                      GenericText(
                        text: _getApplicationStatus(),
                        isBold: true,
                        fontSize: 12.sp,
                        textColor: ColorConstants.blackColor64,
                      ),
                    ],
                  ),
                ),
              if (examData.status == "P" && !showBrief)
                Padding(
                  padding: EdgeInsets.only(top: 12.h),
                  child: Align(
                    alignment: Alignment.bottomRight,
                    child: GenericButton(
                      buttonWidth: 84.w,
                      buttonHeight: 40.h,
                      buttonColor: ColorConstants.redButtonColor,
                      textColor: ColorConstants.redTextColor,
                      borderColor: ColorConstants.redButtonColor,
                      buttonTitle: "Cancel Request",
                      fontSize: 14.sp,
                      onPressed: () {
                        onCancelRequest?.call();
                      },
                    ),
                  ),
                )
              else if (examData.status == "AP" && !showBrief)
                Padding(
                  padding: EdgeInsets.only(top: 12.h),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.end,
                    children: [
                      GenericButton(
                        isdisabled: examData.status != "AP",
                        buttonColor: ColorConstants.lightPrimaryColor,
                        textColor: ColorConstants.primaryColor,
                        buttonWidth: 166.w,
                        buttonHeight: 40.h,
                        fontSize: 14.sp,
                        preffixIcon: SvgConstants.downloadIcon,
                        buttonTitle: "Collect Admit Card",
                        onPressed: () {
                          onCollectCard?.call();
                        },
                      ),
                      SizedBox(
                        width: 8.w,
                      ),
                      if (examData.type == "on")
                        GenericButton(
                          isdisabled: !isExamValid() || examData.status != "AP",
                          buttonWidth: 84.w,
                          buttonHeight: 40.h,
                          buttonTitle: "Begin Test",
                          fontSize: 14.sp,
                          onPressed: () {
                            navigate(
                              context,
                              QuizInstructionScreen(
                                title: examData.name ?? "Exam",
                                examData: examData,
                                quizType: QuizType.exam,
                              ),
                            );
                          },
                        ),
                    ],
                  ),
                )
              else if (!showBrief)
                Padding(
                  padding: EdgeInsets.only(top: 12.h),
                  child: Align(
                    alignment: Alignment.bottomRight,
                    child: GenericButton(
                      isdisabled: isMockTest ? false : !canApplyForExam(),
                      buttonWidth: 84.w,
                      buttonHeight: 40.h,
                      buttonTitle: isMockTest?"Start Test":"Apply",
                      fontSize: 14.sp,
                      onPressed: () {
                        onApply?.call();
                      },
                    ),
                  ),
                )
            ],
          ),
        ),
      ],
    );
  }

  bool canApplyForExam() {
    if (examData.status == "DE") return false;
    var startTime = DateTime.tryParse("${examData.date} ${examData.startTime}");
    var dateTime = DateTime.now();

    return startTime == null ? false : startTime.isAfter(dateTime);
  }

  bool isExamValid() {
    var examValid = true;

    var startTime = DateTime.parse("${examData.date} ${examData.startTime}");
    var endTime = DateTime.parse("${examData.date} ${examData.endTime}");
    var dateTime = DateTime.now();

    if (startTime.isAfter(dateTime)) {
      examValid = false;
    }

    if (endTime.isBefore(dateTime)) {
      examValid = false;
    }

    return examValid;
  }

  String _getApplicationStatus() {
    if (canApplyForExam()) {
      var closeIn = DateTime.parse("${examData.date} ${examData.startTime}")
          .formatDifference(DateTime.now());
      return "Closes in $closeIn";
    } else {
      return "Closed";
    }
  }

  String _getTotalTime() {
    try {
      var startDate = "${examData.date} ${examData.startTime}".toDate();
      var endDate = "${examData.date} ${examData.endTime}".toDate();

      var time = endDate.formatDifference(startDate);
      return "$time Total Time";
    } catch (e) {
      return "N/A";
    }
  }

  String _getExamStatusText() {
    switch (examData.status) {
      case "P":
        return "Pending";
      case "AP":
        return "Approved";
      case "DE":
        return "Declined";
      default:
        return "Not Requested";
    }
  }

  Color _getExamStatusColor() {
    switch (examData.status) {
      case "P":
        return ColorConstants.blueButtonColor;
      case "AP":
        return ColorConstants.successBGColor;
      case "DE":
        return ColorConstants.failBGColor;
      default:
        return ColorConstants.pendingBGColor;
    }
  }

  Color _getExamStatusTextColor() {
    switch (examData.status) {
      case "P":
        return ColorConstants.blueTextColor;
      case "AP":
        return ColorConstants.successTextColor;
      case "DE":
        return ColorConstants.failTextColor;
      default:
        return ColorConstants.pendingTextColor;
    }
  }
}
