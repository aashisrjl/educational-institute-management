import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/extension/string_extebsion.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/score_screen.dart';
import 'package:sikai/src/result/model/result_model.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ResultCard extends StatelessWidget {
  final ResultModel resultModel;

  const ResultCard({
    super.key,
    required this.resultModel,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(24.w),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24.r),
        color: ColorConstants.backgroundColor,
        boxShadow: const [
          BoxShadow(
            color: ColorConstants.blackColor8,
            blurRadius: 28,
            spreadRadius: 2,
            offset: Offset(0, 0),
          ),
        ],
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.start,
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: GenericText(
                  text: resultModel.examName ?? "N/A",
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
                  color: (resultModel.marks ?? 0) < resultModel.passMarks!
                      ? ColorConstants.failBGColor
                      : ColorConstants.successBGColor,
                  borderRadius: BorderRadius.circular(32.r),
                ),
                child: GenericText(
                  text:
                      "Score : ${(resultModel.marks ?? 0.0).round()}/${(resultModel.fullMarks ?? 0.0).round()}",
                  isMedium: true,
                  fontSize: 12.sp,
                  textColor: (resultModel.marks ?? 0) < resultModel.passMarks!
                      ? ColorConstants.failTextColor
                      : ColorConstants.successTextColor,
                ),
              ),
            ],
          ),
          SizedBox(
            height: 12.h,
          ),
          Padding(
            padding: EdgeInsets.only(bottom: 6.h),
            child: Row(
              children: [
                Row(
                  children: [
                    CustomSVGPicture.asset(
                      SvgConstants.checkSquareIcon,
                      height: 20.w,
                      width: 20.w,
                    ),
                    SizedBox(
                      width: 4.w,
                    ),
                    GenericText(
                      text:
                          "Correct Ans: ${(resultModel.totalRightAnswers ?? 0).round()}",
                      textColor: ColorConstants.successTextColor,
                      fontSize: 14.sp,
                      isMedium: true,
                    ),
                  ],
                ),
                SizedBox(
                  width: 16.w,
                ),
                Row(
                  children: [
                    CustomSVGPicture.asset(
                      SvgConstants.crossSquareIcon,
                      height: 20.w,
                      width: 20.w,
                    ),
                    SizedBox(
                      width: 4.w,
                    ),
                    GenericText(
                      text:
                          "Incorrect Ans: ${(resultModel.totalWrongAnswers ?? 0).round()}",
                      textColor: ColorConstants.failTextColor,
                      fontSize: 14.sp,
                      isMedium: true,
                    ),
                  ],
                )
              ],
            ),
          ),
          GenericText(
            text:
                "Test Date: ${"${resultModel.examDate} ${resultModel.examStartTime}".toDate().prettyDateTime()}",
            isMedium: true,
            fontSize: 14.sp,
            textColor: ColorConstants.blackColor64,
          ),
          SizedBox(
            height: 6.h,
          ),
          GenericText(
            text:
                "Exam Type: ${resultModel.examType == "ph" ? "Physical" : "Online"}",
            isSemiBold: true,
            fontSize: 12.sp,
            textColor: ColorConstants.blackColor64,
          ),
          Row(
            children: [
              GenericText(
                text: "Result Status: ",
                isMedium: true,
                fontSize: 14.sp,
                textColor: ColorConstants.blackColor64,
              ),
              SizedBox(
                width: 8.w,
              ),
              Container(
                padding: EdgeInsets.symmetric(
                  horizontal: 16.w,
                  vertical: 4.h,
                ),
                decoration: BoxDecoration(
                  color: isPublished()
                      ? ColorConstants.successBGColor
                      : ColorConstants.pendingBGColor,
                  borderRadius: BorderRadius.circular(32.r),
                ),
                child: GenericText(
                  text: isPublished() ? "Published" : "Unpublished",
                  isMedium: true,
                  fontSize: 12.sp,
                  textColor: isPublished()
                      ? ColorConstants.successTextColor
                      : ColorConstants.pendingTextColor,
                ),
              ),
            ],
          ),
          SizedBox(
            height: 12.h,
          ),
          Align(
            alignment: Alignment.bottomRight,
            child: GenericButton(
              buttonWidth: 115.w,
              buttonHeight: 36.h,
              buttonTitle: "View Details",
              fontSize: 12.sp,
              isdisabled: !isPublished(),
              onPressed: () {
                navigate(
                  context,
                  QuizScoreScreen(
                    type: QuizType.exam,
                    resultModel: resultModel,
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  bool isPublished() {
    var publishDateTime = DateTime.tryParse(resultModel.scheduledResultTime!);
    var dateTime = DateTime.now();
    return publishDateTime?.isBefore(dateTime) ?? false;
  }
}
