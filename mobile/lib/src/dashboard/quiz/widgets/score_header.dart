import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_question_model.dart';
import 'package:sikai/src/dashboard/quiz/widgets/quiz_score_header.dart';
import 'package:sikai/src/dashboard/quiz/widgets/quiz_score_title.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';

class ScoreHeader extends StatelessWidget {
  const ScoreHeader({
    super.key,
    required this.totalCorrect,
    required this.totalIncorrect,
    this.totalTimeTaken = 0,
    required this.totalScore,
    required this.fullMarks,
    this.showFloatingDetails = true,
  });

  final int totalCorrect;
  final int totalIncorrect;
  final int? totalTimeTaken;
  final double totalScore;
  final num fullMarks;
  final bool showFloatingDetails;

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        QuizScoreHeader(
          fullMarks: fullMarks,
          score: totalScore,
          negativeTotal: totalScore,
        ),
        if (showFloatingDetails)
          Positioned(
            bottom: -30.r,
            left: 0,
            right: 0,
            child: Padding(
              padding: EdgeInsets.symmetric(horizontal: 20.w),
              child: Container(
                padding: EdgeInsets.symmetric(
                  vertical: 10.h,
                  horizontal: 5.w,
                ),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(8.r),
                  color: ColorConstants.whiteColor,
                  boxShadow: const [
                    BoxShadow(
                      color: Color(0xffCACACA),
                      offset: Offset(0, 3),
                      spreadRadius: -3,
                      blurRadius: 6, // Shadow position
                    ),
                  ],
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    ScoreTitleWidget(
                      text: "$totalCorrect Correct",
                      iconPath: SvgConstants.successIcon,
                      color: ColorConstants.greenTextColor,
                    ),
                    ScoreTitleWidget(
                      text: "$totalIncorrect Incorrect",
                      iconPath: SvgConstants.failureIcon,
                      color: ColorConstants.redTextColor,
                    )
                  ],
                ),
              ),
            ),
          ),
      ],
    );
  }

  double getTotalIncorrect({
    required List question,
    required int correctMarks,
  }) {
    switch (question.runtimeType) {
      case const (List<Question>):
        var questionList = question as List<Question>;
        var totalIncorrect = 0.0;
        for (var each in questionList) {
          if (each.selectedValue != null) {
            totalIncorrect++;
          }
        }
        return (totalIncorrect - correctMarks);
      case const (List<Subquestions>):
        var questionList = question as List<Subquestions>;
        var totalIncorrect = 0.0;
        for (var each in questionList) {
          if (each.selectedAnswer != null) {
            totalIncorrect++;
          }
        }
        return (totalIncorrect - correctMarks);
      default:
        return (question.length - correctMarks).toDouble();
    }
  }
}
