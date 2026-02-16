import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/constants.dart';
import 'package:sikai/extension/int_extension.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class QuizQuestionHeader extends StatelessWidget {
  final int totalQuestions;
  final int totalMarks;
  final int remainingTime;
  final bool isQuestionShown;
  final VoidCallback onTap;
  const QuizQuestionHeader({
    super.key,
    this.isQuestionShown = false,
    required this.totalQuestions,
    required this.totalMarks,
    required this.remainingTime,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: MediaQuery.of(context).size.width,
      padding: EdgeInsets.symmetric(
        vertical: 20.h,
        horizontal: 20.w,
      ),
      decoration: BoxDecoration(
        color: ColorConstants.backgroundColor,
        boxShadow: [
          BoxShadow(
            color: const Color(0xffCACACA).withOpacity(0.26),
            offset: const Offset(0, 2),
            spreadRadius: 3,
            blurRadius: 8,
          ),
        ],
      ),
      child: Row(
        children: [
          AnimatedCrossFade(
            firstChild: GestureDetector(
              onTap: onTap,
              child: GenericText(
                text: 'View Questions',
                fontSize: 14.sp,
                textColor: ColorConstants.primaryColor,
                isSemiBold: true,
                hasLineHeight: false,
              ),
            ),
            secondChild: GenericText(
              text: 'Total Questions: $totalQuestions',
              fontSize: 14.sp,
              textColor: ColorConstants.greyColor9,
              isSemiBold: true,
              hasLineHeight: false,
            ),
            crossFadeState: isQuestionShown
                ? CrossFadeState.showSecond
                : CrossFadeState.showFirst,
            duration: Constants.fadeInDurationInMilliseconds,
          ),
          const Spacer(),
          SizedBox(
            width: 4.w,
          ),
          GenericText(
            text: 'Total Marks: $totalMarks',
            fontSize: 14,
            textColor: ColorConstants.greyColor9,
            isSemiBold: true,
            hasLineHeight: false,
          ),
          SizedBox(
            width: 12.w,
          ),
          Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              CustomSVGPicture.asset(
                SvgConstants.clockIcon,
                height: 20.w,
                width: 20.w,
                color: ColorConstants.primaryColor,
              ),
              SizedBox(
                width: 6.w,
              ),
              GenericText(
                text: remainingTime.formatMsTime(),
                fontSize: 12.sp,
                isBold: true,
                textColor: ColorConstants.primaryColor,
              )
            ],
          )
        ],
      ),
    );
  }
}
