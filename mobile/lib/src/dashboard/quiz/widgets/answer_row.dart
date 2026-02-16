import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class AnswerRow extends StatelessWidget {
  final String selectedAnswer;
  final int questionIndex;
  final bool isCorrect;
  final VoidCallback onTap;

  const AnswerRow({
    super.key,
    required this.selectedAnswer,
    required this.questionIndex,
    required this.isCorrect,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: 14.w,
        vertical: 12.h,
      ),
      decoration: BoxDecoration(
        border: Border.all(
          color: ColorConstants.greyColor91,
        ),
        borderRadius: BorderRadius.circular(8.r),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          RichText(
            text: TextSpan(
                style: getBoldStyle(
                  fontSize: 14.sp,
                  color: ColorConstants.blackTextColor,
                ),
                text: "QN.$questionIndex ",
                children: [
                  TextSpan(
                    text: selectedAnswer,
                    style: getRegularStyle(
                      fontSize: 14.sp,
                      color: ColorConstants.greyColor45,
                    ),
                  )
                ]),
          ),
          InkWell(
            splashColor: Colors.transparent,
            onTap: onTap,
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                CustomSVGPicture.asset(
                  isCorrect
                      ? SvgConstants.successIcon
                      : SvgConstants.failureIcon,
                  height: 16.w,
                  width: 16.w,
                ),
                Padding(
                  padding: EdgeInsets.symmetric(horizontal: 12.w),
                  child: GenericText(
                    text: "View Question",
                    fontSize: 12.sp,
                    isSemiBold: true,
                  ),
                ),
                Icon(
                  Icons.chevron_right_rounded,
                  size: 16.w,
                )
              ],
            ),
          )
        ],
      ),
    );
  }
}
