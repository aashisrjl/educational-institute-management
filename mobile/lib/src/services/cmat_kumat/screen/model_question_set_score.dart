import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/quiz/widgets/quiz_popup_answer_container.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';

class ModelQuestionSetScoreScreen extends StatefulWidget {
  const ModelQuestionSetScoreScreen({
    super.key,
    required this.questionModel,
    required this.negativeMark,
  });
  final List<SubjectQuestionSets> questionModel;
  final double negativeMark;
  @override
  State<ModelQuestionSetScoreScreen> createState() =>
      _ModelQuestionSetScoreScreenState();
}

class _ModelQuestionSetScoreScreenState
    extends State<ModelQuestionSetScoreScreen> {
  List<Question> subQuestionsModel = [];
  List<String> mainQuestionId = [];

  int totalCorrect = 0;

  @override
  void initState() {
    super.initState();
    for (var each in widget.questionModel) {
      for (var eachSubquestion in each.question ?? []) {
        subQuestionsModel.add(eachSubquestion);
        mainQuestionId.add(each.id != null ? each.id.toString() : '');
      }
    }
    for (var each in subQuestionsModel) {
      try {
        var selectedAnswers = each.selectedValue;
        var correctAnswers = each.options
            ?.firstWhere((element) => element.isCorrect.toString() == 'true')
            .id;
        if (selectedAnswers == correctAnswers &&
            (selectedAnswers != null && correctAnswers != null)) {
          totalCorrect++;
        }
      } catch (e) {
        debugPrint(e.toString());
      }
    }
  }

  String getScoreFromIndex(String? value) {
    if (value == null) {
      return 'N/a';
    } else if (value.isEmpty) {
      return 'N/a';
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
      } else if (value == '-1') {
        return 'Unselected answer';
      } else {
        return '';
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SizedBox(
        height: MediaQuery.of(context).size.height,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // ScoreHeader(
              
            //   negativeMark: widget.negativeMark,
            //   totalCorrect: totalCorrect,
            //   subQuestionsModel: subQuestionsModel,
            // ),
            SizedBox(
              height: 30.h,
            ),
            Expanded(
              child: Padding(
                padding: EdgeInsets.symmetric(
                  horizontal: 20.w,
                ),
                child: SingleChildScrollView(
                  scrollDirection: Axis.vertical,
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      SizedBox(
                        height: 10.h,
                      ),
                      GenericText(
                        text: 'Review Answers',
                        fontSize: 14.sp,
                        textColor: ColorConstants.blackColor,
                      ),
                      Visibility(
                        visible: subQuestionsModel.isEmpty,
                        child: const EmptyStateWidget(),
                      ),
                      ListView.separated(
                        physics: const NeverScrollableScrollPhysics(),
                        padding: EdgeInsets.zero,
                        separatorBuilder: (context, index) {
                          return SizedBox(
                            height: 15.h,
                          );
                        },
                        shrinkWrap: true,
                        itemBuilder: (context, index) {
                          return Column(
                            children: [
                              AnimatedAnswerContainer(
                                options: subQuestionsModel[index].options,
                                mainQuestion: subQuestionsModel[index]
                                    .parent
                                    ?.parentContent,
                                mainQuestionImage: null,
                                question: subQuestionsModel[index].questionText,
                                questionImage:
                                    subQuestionsModel[index].questionImage,
                                solution: subQuestionsModel[index]
                                    .solution
                                    ?.description,
                                solutionImage:
                                    subQuestionsModel[index].solution?.image,
                                answer: getScoreFromIndex(
                                  getCorrectAnswerIndex(index).toString(),
                                ).toString(),
                                title: getScoreFromIndex(
                                  getSelectedAnswerIndex(index).toString(),
                                ).toString(),
                                selectedAnswer: getScoreFromIndex(
                                  getSelectedAnswerIndex(index).toString(),
                                ).toString(),
                                questionNumber: (index + 1).toString(),
                              ),
                            ],
                          );
                        },
                        itemCount: subQuestionsModel.length,
                      ),
                      SizedBox(
                        height: 10.h,
                      ),
                    ],
                  ),
                ),
              ),
            )
          ],
        ),
      ),
    );
  }

  int? getCorrectAnswerIndex(int index) {
    try {
      var correctAnswerValue = subQuestionsModel[index]
          .options
          ?.firstWhere((element) => element.isCorrect.toString() == 'true');
      if (correctAnswerValue != null) {
        return subQuestionsModel[index].options?.indexOf(correctAnswerValue);
      }
      return -1;
    } catch (e) {
      return -1;
    }
  }

  int? getSelectedAnswerIndex(int index) {
    try {
      var correctAnswerValue = subQuestionsModel[index].options?.firstWhere(
            (element) =>
                element.id.toString() ==
                subQuestionsModel[index].selectedValue.toString(),
          );
      if (correctAnswerValue != null) {
        return subQuestionsModel[index].options?.indexOf(correctAnswerValue);
      }
      return -1;
    } catch (e) {
      return -1;
    }
  }
}
