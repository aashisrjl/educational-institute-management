import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:tex_text/tex_text.dart';

import '../common/font_constants.dart';
import '../utils/generic_netwrok_image.dart';

extension QuestionModelExtendsion on QuestionModel {
  void showQuestionSolution(BuildContext context) {
    var question = this;

    showModalBottomSheet(
      context: context,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.only(
          topLeft: Radius.circular(12.r),
          topRight: Radius.circular(12.r),
        ),
      ),
      builder: (context) {
        return Container(
          width: MediaQuery.of(context).size.width,
          padding: EdgeInsets.symmetric(
            horizontal: 20.w,
            vertical: 24.h,
          ),
          decoration: BoxDecoration(
            color: ColorConstants.backgroundColor,
            borderRadius: BorderRadius.only(
              topLeft: Radius.circular(12.r),
              topRight: Radius.circular(12.r),
            ),
          ),
          child: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                GenericText(
                  text: (question.selectedAnswer?.isCorrect ?? false)
                      ? "Your answer is correct"
                      : "Your answer is incorrect",
                  fontSize: 14.sp,
                  isBold: true,
                  textColor: (question.selectedAnswer?.isCorrect ?? false)
                      ? ColorConstants.successTextColor
                      : ColorConstants.failTextColor,
                ),
                SizedBox(
                  height: 12.h,
                ),
                if (question.questionSoultion?.description != null)
                  Padding(
                    padding: EdgeInsets.only(bottom: 12.h),
                    child: TexText(
                      question.questionSoultion?.solutionLatex ??
                          question.questionSoultion?.description ??
                          "N/A",
                      style: getRegularStyle(fontSize: 14.sp),
                    ),
                  ),
                if (question.questionSoultion?.solutionImages != null &&
                    question.questionSoultion!.solutionImages!.isNotEmpty)
                  ...(question.questionSoultion!.solutionImages!
                      .map(
                        (imageUrl) => Padding(
                          padding: EdgeInsets.only(bottom: 8.h),
                          child: GenericNetwrokImage(
                            imageUrl: imageUrl,
                            width: 324.w,
                            fit: BoxFit.contain,
                          ),
                        ),
                      )
                      .toList()),
                SizedBox(
                  height: 12.h,
                ),
                GenericButton(
                  buttonTitle: "Dismiss",
                  onPressed: () {
                    Navigator.of(context).pop();
                  },
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}
