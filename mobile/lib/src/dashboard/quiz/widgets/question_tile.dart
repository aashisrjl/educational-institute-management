import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:tex_text/tex_text.dart';

class QuestionTile extends StatelessWidget {
  final int? questionIndex;
  final String question;
  final bool isAnswered;
  final bool hasTried;
  final VoidCallback onTap;
  const QuestionTile({
    super.key,
    required this.question,
    this.isAnswered = false,
    this.hasTried = false,
    required this.questionIndex,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      splashColor: Colors.transparent,
      onTap: onTap,
      child: Opacity(
        opacity: hasTried ? 1 : 0.40,
        child: Container(
          width: double.infinity,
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
            children: [
              GenericText(
                textColor: ColorConstants.greyTextColor36,
                text: questionIndex != null ? "$questionIndex. " : "",
                fontSize: 16.sp,
                isBold: true,
              ),
              Expanded(
                child: SizedBox(
                  height: 20.sp,
                  child: TexText(
                    question,
                    mathStyle: MathStyle.text,
                    style: TextStyle(
                      overflow: TextOverflow.ellipsis,
                      fontSize: 14.sp,
                      fontFamily: FontFamilyConstant.fontFamily,
                    ),
                  ),
                ),
              ),
              Padding(
                padding: EdgeInsets.symmetric(
                  horizontal: 8.w,
                ),
                child: SizedBox(
                  width: 20.w,
                  height: 20.w,
                  child: isAnswered
                      ? Icon(
                          Icons.check,
                          size: 20.w,
                          color: ColorConstants.successTextColor,
                        )
                      : null,
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}
