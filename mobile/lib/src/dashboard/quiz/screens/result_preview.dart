import 'dart:developer';

import 'package:expandable_page_view/expandable_page_view.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/numeric_extension.dart';
import 'package:sikai/extension/question_model_extendsion.dart';

import '../../../../common/constants.dart';
import '../../../../utils/generic_button.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../controller/score_controller.dart';
import '../model/question_model.dart';
import '../model/quiz_type_enum.dart';
import '../widgets/answer_row.dart';
import '../widgets/question_option_widget.dart';
import '../widgets/score_header.dart';

class ResultPreview extends StatefulWidget {
  const ResultPreview({super.key});

  @override
  State<ResultPreview> createState() => _ResultPreviewState();
}

class _ResultPreviewState extends State<ResultPreview> {
  final ScoreController _controller = Get.put(ScoreController());

  late PageController _pageController;
  late ScrollController _scrollController;
  Map<String, PageController> subPageControllers = {};
  Map<String, int> subPageIndexes = {};
  int currentIndex = 0;

  bool isReviewingAnswer = false;

  bool isFinalQuestion = false;

  @override
  void initState() {
    _initResultScore();
    super.initState();
  }

  @override
  dispose() {
    _pageController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  _initResultScore() async {
    _pageController = PageController(
        initialPage: _controller.questions.isNotEmpty ? currentIndex : 0);
    _initSubPageControllers();
  }

  _initSubPageControllers() {
    for (var question in _controller.questions) {
      if ((question.hasChild ?? false) &&
          question.children != null &&
          question.children!.isNotEmpty) {
        subPageControllers.putIfAbsent(
            "${question.id}", () => PageController(initialPage: 0));
        subPageIndexes.putIfAbsent("${question.id}", () => 0);
      }
    }
  }

  _previousQuestion() {
    if (currentIndex > 0) {
      setState(() {
        currentIndex--;
        isFinalQuestion = (_controller.questions.length - 1 == currentIndex);
      });

      _pageController.animateToPage(currentIndex,
          duration: Constants.fadeInDurationInMilliseconds,
          curve: Curves.linear);

      var question = _controller.questions[currentIndex];

      if ((question.hasChild ?? false) &&
          question.children != null &&
          question.children!.isNotEmpty) {
        var subController = subPageControllers["${question.id}"];
        subPageIndexes["${question.id}"] = question.children!.length - 1;
        Future.delayed(
          Constants.fadeInDurationInMilliseconds,
          () {
            subController?.jumpToPage(question.children!.length - 1);
          },
        );
      }
    }
  }

  _previewSolution() {
    var question = _controller.questions[currentIndex];
    log("The question ===> ${question.toJson()}");
    question.showQuestionSolution(context);
  }

  void _animatePreviousSubQuestion({required QuestionModel question}) {
    var currentSubIndex = subPageIndexes["${question.id}"];

    if (currentSubIndex == null) return;

    var pageController = subPageControllers["${question.id}"];

    if (currentSubIndex > 0) {
      currentSubIndex--;
      subPageIndexes["${question.id}"] = currentSubIndex;
      pageController?.animateToPage(
        currentSubIndex,
        duration: Constants.fadeInDurationInMilliseconds,
        curve: Curves.linear,
      );
    } else {
      subPageIndexes["${question.id}"] = 0;
      _previousQuestion();
    }
    setState(() {
      isFinalQuestion = false;
    });
  }

  _animateToNextSubPage(
      {required QuestionModel question, int? subIndex, int? questionIndex}) {
    var currentSubIndex = subPageIndexes["${question.id}"];

    if (currentSubIndex == null) return;
    var pageController = subPageControllers["${question.id}"];

    if (subIndex != null) {
      subPageIndexes["${question.id}"] = subIndex;

      if (!isReviewingAnswer) {
        WidgetsBinding.instance.addPostFrameCallback(
          (timeStamp) {
            _nextQuestion(questionIndex: questionIndex);
            Future.delayed(Constants.fadeInDurationInMilliseconds, () {
              pageController?.jumpToPage(
                subIndex,
              );
            });
          },
        );
      }
    } else if (currentSubIndex < (question.children!.length - 1)) {
      currentSubIndex++;
      subPageIndexes["${question.id}"] = currentSubIndex;
      pageController?.animateToPage(
        currentSubIndex,
        duration: Constants.fadeInDurationInMilliseconds,
        curve: Curves.linear,
      );
    } else {
      subPageIndexes["${question.id}"] = question.children!.length - 1;
      _nextQuestion();
    }
  }

  _nextQuestion({int? questionIndex}) {
    if (questionIndex != null) {
      setState(() {
        currentIndex = questionIndex;
        isFinalQuestion = (_controller.questions.length - 1 == currentIndex);
      });
      if (isReviewingAnswer) {
        WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
          _pageController.jumpToPage(questionIndex);
        });
      }
    } else {
      setState(() {
        currentIndex++;

        isFinalQuestion = (_controller.questions.length - 1 == currentIndex);
      });
      WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
        _pageController.animateToPage(currentIndex,
            duration: Constants.fadeInDurationInMilliseconds,
            curve: Curves.linear);
      });
    }
  }

  _done() {
    Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      bottomWidget: isReviewingAnswer
          ? AnimatedCrossFade(
              crossFadeState: isReviewingAnswer
                  ? CrossFadeState.showFirst
                  : CrossFadeState.showSecond,
              duration: Constants.fadeInDurationInMilliseconds,
              secondChild: Container(height: 0),
              firstChild: Padding(
                padding: EdgeInsets.symmetric(
                  horizontal: 20.w,
                  vertical: 30.h,
                ),
                child: Row(
                  children: [
                    InkWell(
                      onTap: _previewSolution,
                      child: SizedBox(
                        width: 55.w,
                        child: GenericText(
                          text: "Solution",
                          fontSize: 14.sp,
                          textColor: ColorConstants.primaryColor,
                        ),
                      ),
                    ),
                    SizedBox(
                      width: 20.w,
                    ),
                    Expanded(
                      child: GenericButton(
                        isdisabled: currentIndex == 0,
                        buttonTitle: "Previous",
                        textColor: ColorConstants.primaryColor,
                        buttonColor: Colors.transparent,
                        borderColor: ColorConstants.primaryColor,
                        onPressed: () {
                          var question = _controller.questions[currentIndex];

                          if ((question.hasChild ?? false) &&
                              question.children != null &&
                              question.children!.isNotEmpty) {
                            _animatePreviousSubQuestion(question: question);
                          } else {
                            _previousQuestion();
                          }
                        },
                      ),
                    ),
                    SizedBox(
                      width: 20.w,
                    ),
                    Expanded(
                      child: GenericButton(
                        buttonTitle: isFinalQuestion ? "Done" : "Next",
                        onPressed: isFinalQuestion
                            ? _done
                            : () {
                                var question =
                                    _controller.questions[currentIndex];

                                if ((question.hasChild ?? false) &&
                                    question.children != null &&
                                    question.children!.isNotEmpty) {
                                  _animateToNextSubPage(question: question);
                                } else {
                                  _nextQuestion();
                                }
                              },
                      ),
                    ),
                  ],
                ),
              ),
            )
          : null,
      padding: EdgeInsets.zero,
      child: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 335.h,
            pinned: true,
            bottom: PreferredSize(
              preferredSize: Size.fromHeight(60.h),
              child: SizedBox(
                height: 40.h,
              ),
            ),
            actions: [
              if (!isFinalQuestion)
                GenericButton(
                  buttonWidth: 40.w,
                  buttonColor: Colors.transparent,
                  borderColor: Colors.transparent,
                  buttonTitle: "Done",
                  fontSize: 14.sp,
                  isBold: true,
                  onPressed: _done,
                ),
            ],
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.only(
                bottomLeft: Radius.circular(12.r),
                bottomRight: Radius.circular(12.r),
              ),
            ),
            flexibleSpace: ScoreHeader(
              totalCorrect:
                  _controller.resultModel.value?.totalRightAnswers?.round() ??
                      0,
              totalIncorrect:
                  _controller.resultModel.value?.totalWrongAnswers?.round() ??
                      0,
              fullMarks: _controller.resultModel.value?.fullMarks?.round() ?? 0,
              totalScore:
                  _controller.resultModel.value?.marksObtained?.toDouble() ??
                      0.0,
              showFloatingDetails: true,
            ),
          ),
          Obx(() {
            if (_controller.questions.isEmpty) {
              return const SliverPadding(
                padding: EdgeInsets.zero,
                key: ValueKey("empty"),
              );
            } else {
              return SliverToBoxAdapter(
                key: const ValueKey("result"),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    SizedBox(
                      height: 32.h,
                    ),
                    Padding(
                      padding: EdgeInsets.symmetric(
                        horizontal: 20.w,
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          GenericText(
                            text: 'Review Answers',
                            fontSize: 14.sp,
                            textColor: ColorConstants.blackColor,
                            hasLineHeight: false,
                          ),
                          AnimatedOpacity(
                            duration: Constants.fadeInDurationInMilliseconds,
                            opacity: isReviewingAnswer ? 1 : 0,
                            child: GestureDetector(
                              onTap: () => setState(() {
                                isReviewingAnswer = false;
                              }),
                              child: GenericText(
                                text: 'View Questions',
                                fontSize: 14.sp,
                                textColor: ColorConstants.primaryColor,
                                isSemiBold: true,
                                hasLineHeight: false,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                    AnimatedCrossFade(
                      duration: Constants.fadeInDurationInMilliseconds,
                      crossFadeState: isReviewingAnswer
                          ? CrossFadeState.showSecond
                          : CrossFadeState.showFirst,
                      firstChild: answerList(),
                      secondChild: ExpandablePageView.builder(
                        controller: _pageController,
                        physics: const NeverScrollableScrollPhysics(),
                        itemCount: _controller.questions.length,
                        itemBuilder: (context, index) {
                          var question = _controller.questions[index];
                          var hasChild = (question.hasChild ?? false) &&
                              question.children != null &&
                              question.children!.isNotEmpty;
                          return Padding(
                            padding: EdgeInsets.symmetric(
                              horizontal: 20.w,
                              vertical: 16.h,
                            ),
                            child: QuestionOptionWidget(
                              subPageController: hasChild
                                  ? subPageControllers["${question.id}"]
                                  : null,
                              quizType: QuizType.mockTest,
                              isCorrectAnswer:
                                  question.selectedAnswer?.isCorrect ?? false,
                              questionId: question.id!,
                              showBookmark: true,
                              hasChild: hasChild,
                              subQuestions:
                                  hasChild ? question.children ?? [] : null,
                              initialValue:
                                  (question.selectedAnswer?.id != null)
                                      ? question.selectedAnswer?.id.toString()
                                      : "-1",
                              questionNumber: question.index != null
                                  ? "${question.index}"
                                  : null,
                              question: question.questionLatexText ??
                                  question.questionText,
                              questionImage: question.questionImage,
                              bookmarkId: question.bookmarkId,
                              marks: question.marks,
                              optionList: hasChild
                                  ? []
                                  : question.questionAnswerOptions!
                                      .map(
                                        (option) => ModelSetOption(
                                          id: option.id!.toString(),
                                          answerId: option.id!.toString(),
                                          options: option.answerLatexText ??
                                              option.answerText,
                                          answerImage: option.answerImage,
                                          isCorrect: option.isCorrect ?? false,
                                        ),
                                      )
                                      .toList(),
                              onBookmarekChange: (bookmarkId) {
                                setState(() {
                                  question.bookmarkId = bookmarkId;
                                });
                              },
                            ),
                          );
                        },
                      ),
                    ),
                  ],
                ),
              );
            }
          })
        ],
      ),
    );
  }

  Widget answerList() {
    return ListView.separated(
      key: const ValueKey("AnswersList"),
      padding: EdgeInsets.symmetric(
        vertical: 16.h,
        horizontal: 20.w,
      ),
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: _controller.questions.length,
      separatorBuilder: (context, index) {
        return SizedBox(
          height: 16.h,
        );
      },
      itemBuilder: (context, index) {
        var question = _controller.questions[index];
        if ((question.hasChild ?? false) &&
            question.children != null &&
            question.children!.isNotEmpty) {
          return ListView.separated(
            padding: EdgeInsets.zero,
            shrinkWrap: true,
            itemCount: question.children?.length ?? 0,
            separatorBuilder: (context, index) {
              return SizedBox(
                height: 16.h,
              );
            },
            itemBuilder: (context, index2) {
              var subQuestion = question.children![index2];
              return AnswerRow(
                onTap: () {
                  setState(() {
                    isReviewingAnswer = false;
                  });
                  _animateToNextSubPage(
                    question: question,
                    subIndex: index2,
                    questionIndex: index,
                  );

                  setState(() {
                    isReviewingAnswer = true;
                  });
                },
                questionIndex: subQuestion.index ?? 0,
                selectedAnswer: selectedOptionAlpha(
                    options: subQuestion.questionAnswerOptions ?? [],
                    selectedAnswerId: subQuestion.selectedAnswer?.id),
                isCorrect: subQuestion.selectedAnswer?.isCorrect ?? false,
              );
            },
          );
        } else {
          return AnswerRow(
            onTap: () {
              setState(() {
                isReviewingAnswer = true;
              });
              _nextQuestion(questionIndex: index);
            },
            questionIndex: question.index ?? 0,
            selectedAnswer: selectedOptionAlpha(
                options: question.questionAnswerOptions ?? [],
                selectedAnswerId: question.selectedAnswer?.id),
            isCorrect: question.selectedAnswer?.isCorrect ?? false,
          );
        }
      },
    );
  }

  String selectedOptionAlpha({
    required List<QuestionAnswerOptions> options,
    required int? selectedAnswerId,
  }) {
    var index = options.indexWhere((element) => element.id == selectedAnswerId);
    return (index < 0)
        ? "not selected"
        : (index + 1).toString().alphabeticNumbering();
  }

  QuestionAnswerOptions? getAnswerIndex({
    required List<QuestionAnswerOptions> options,
    required int index,
    required String condition,
  }) {
    try {
      return options.firstWhere(
        (element) => element.id.toString() == condition,
      );
    } catch (e) {
      return null;
    }
  }
}
