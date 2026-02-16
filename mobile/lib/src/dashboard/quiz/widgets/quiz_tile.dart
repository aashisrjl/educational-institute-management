import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';

class QuizTile extends StatelessWidget {
  final VoidCallback? onTap;
  final String quizTitle;
  const QuizTile({
    super.key,
    this.onTap,
    required this.quizTitle,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: 16.w,
        vertical: 10.h,
      ),
      decoration: BoxDecoration(
        border: Border.all(
          color: ColorConstants.greyColor91,
          width: 1.w,
        ),
        borderRadius: BorderRadius.circular(6.r),
      ),
      child: Row(
        children: [
          GenericText(
            text: quizTitle,
            fontSize: 14,
            textColor: ColorConstants.greyColor45,
            hasLineHeight: false,
          ),
          const Spacer(),
          GenericButton(
            buttonWidth: 72.w,
            buttonHeight: 31.h,
            buttonTitle: 'Take quiz',
            fontSize: 12,
            buttonRadius: 24,
            onPressed: onTap ?? () {},
          ),
        ],
      ),
    );
  }
}
