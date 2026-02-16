import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';

class QuizProgressBar extends StatelessWidget {
  const QuizProgressBar({super.key, required this.scoreNotifier});
  final ValueNotifier<int> scoreNotifier;

  @override
  Widget build(BuildContext context) {
    var totalScore = scoreNotifier.value;
    return LayoutBuilder(
      builder: (context, boxConstraints) {
        var totalWidth = boxConstraints.maxWidth;
        return ValueListenableBuilder(
          valueListenable: scoreNotifier,
          builder: (context, value, child) {
            return Stack(
              alignment: Alignment.centerLeft,
              children: [
                Container(
                  decoration: BoxDecoration(
                    color: ColorConstants.greyBorderColor,
                    borderRadius: BorderRadius.circular(20.r),
                  ),
                  height: 8.h,
                ),
                Stack(
                  alignment: Alignment.centerLeft,
                  children: [
                    AnimatedContainer(
                      duration: const Duration(
                        milliseconds: 500,
                      ),
                      width: getBackGroundWidth(
                        currentScore: scoreNotifier.value,
                        totalWidth: totalWidth,
                        totalScore: totalScore,
                      ),
                      decoration: BoxDecoration(
                        color: ColorConstants.primaryColor,
                        borderRadius: BorderRadius.circular(20.r),
                      ),
                      height: 8.h,
                    ),
                    Row(
                      children: [
                        AnimatedContainer(
                          duration: const Duration(
                            milliseconds: 500,
                          ),
                          width: getForegroundWidth(
                            backgroundWidth: getBackGroundWidth(
                              currentScore: scoreNotifier.value,
                              totalScore: totalScore,
                              totalWidth: totalWidth,
                            ),
                            totalWidth: totalWidth,
                            initialWidth: 45.w,
                            currentScore: scoreNotifier.value,
                            totalScore: totalScore,
                          ),
                        ),
                        Container(
                          width: 45.w,
                          padding: EdgeInsets.symmetric(
                            horizontal: 10.w,
                            vertical: 2.h,
                          ),
                          decoration: BoxDecoration(
                            color: ColorConstants.primaryColor,
                            borderRadius: BorderRadius.circular(20.r),
                          ),
                          height: 16.h,
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              Icon(
                                Icons.copy_rounded,
                                color: ColorConstants.whiteColor,
                                size: 10.sp,
                              ),
                              SizedBox(
                                width: 2.38.w,
                              ),
                              GenericText(
                                // ignore: avoid_dynamic_calls
                                text: (scoreNotifier.value > 0
                                        ? scoreNotifier.value - 1
                                        : 0)
                                    .toString(),
                                textColor: ColorConstants.whiteColor,
                                fontSize: 10.sp,
                                hasLineHeight: false,
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ],
            );
          },
        );
      },
    );
  }

  double getBackGroundWidth({
    required int currentScore,
    required double totalWidth,
    required int totalScore,
  }) {
    if (currentScore > 0) {
      return totalWidth * ((totalScore - (currentScore - 1)) / totalScore);
    } else {
      return totalWidth;
    }
  }

  double getForegroundWidth({
    required double backgroundWidth,
    required double initialWidth,
    required double totalWidth,
    required int currentScore,
    required int totalScore,
  }) {
    var newTotalWidth = totalWidth - initialWidth;
    var eachQuestionLength = newTotalWidth / totalScore;
    if (currentScore > 0) {
      var increment = (((totalScore - currentScore + 1) * eachQuestionLength));
      return increment;
    } else {
      return newTotalWidth;
    }
  }
}
