import 'dart:async';
import 'dart:developer';

import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:expandable_page_view/expandable_page_view.dart';
import 'package:flutter/material.dart';
import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/constants.dart';
import 'package:sikai/extension/question_model_extendsion.dart';
import 'package:sikai/services/connectivity_service.dart';
import 'package:sikai/src/auth/login/controller/login_controller.dart';
import 'package:sikai/src/dashboard/controller/dashboard_controller.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/controller/take_quiz_controller.dart';
import 'package:sikai/src/dashboard/quiz/model/mock_test_model.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/score_screen.dart';
import 'package:sikai/src/dashboard/quiz/widgets/quiz_question_header.dart';
import 'package:sikai/src/dashboard/quiz/widgets/question_option_widget.dart';
import 'package:sikai/src/dashboard/screens/dashboard_screen.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

import '../widgets/question_tile.dart';

class TakeQuizScreen extends StatefulWidget {
  const TakeQuizScreen({
    super.key,
    required this.title,
    required this.examData,
    this.examAttemptId,
    required this.quizType,
  });

  final QuizType quizType;
  final String title;
  final int? examAttemptId;
  final ExamData examData;

  @override
  State<TakeQuizScreen> createState() => _TakeQuizScreenState();
}

class _TakeQuizScreenState extends State<TakeQuizScreen>
    with SingleTickerProviderStateMixin {
  late ExamData examData;
  late AdmissionTest admissionTest;
  List<ExamSection> examSections = [];
  List<Subquestions> subQuestionsModel = [];

  //Controllers
  late TabController tabController;
  Map<String, PageController> sectionControllers = {};
  final TakeQuizController _takeQuizController = Get.put(TakeQuizController());

  List<int> currentQuestionsIndex = [];
  int currentTab = 0;

  bool isNextEnabled = false;
  int totalQuestion = 0;
  int attemptedQuestion = 0;
  bool isQuestionListShown = false;
  bool isFinalQuestion = false;
  int remainingTime = 0;
  Timer? _timer;

  Map<String, PageController> subPageControllers = {};
  Map<String, int> subPageIndexes = {};
  late StreamSubscription<List<ConnectivityResult>> connectionSubscription;
  late final ConnectivityCheckerController _connectivityCheckerController;

  //MockTest vars
  MockResultModel mockResultModel = MockResultModel();
  int totalCorrect = 0;
  int totalInCorrect = 0;
  double totalMarks = 0;

  @override
  void initState() {
    super.initState();

    examData = widget.examData;
    admissionTest = examData.admissionTest!;
    examSections = admissionTest.section!;
    tabController = TabController(length: examSections.length, vsync: this);
    _initSubPageControllers();
    _tabListener();

    if (widget.quizType == QuizType.exam) {
      _startExam();
    } else {
      _startMockTest();
    }
  }

  _initSubPageControllers() {
    for (var examSection in examSections) {
      sectionControllers[examSection.id!.toString()] = PageController(
        initialPage: 0,
        keepPage: true,
      );
      totalQuestion += examSection.questionCount ?? 0;
      currentQuestionsIndex.add(0);

      for (var question in examSection.questions ?? <QuestionModel>[]) {
        if ((question.hasChild ?? false) &&
            question.children != null &&
            question.children!.isNotEmpty) {
          subPageControllers.putIfAbsent(
              "${question.id}", () => PageController(initialPage: 0));
          subPageIndexes.putIfAbsent("${question.id}", () => 0);
        }
      }
    }
  }

  _startExam() async {
    _connectivityCheckerController = Get.find();

    await _calculateRemainingTime();
    await _connectivityListener();
    _initializeExamState();
  }

  _animateToNextSubPage(
      {required QuestionModel question, int? subIndex, int? questionIndex}) {
    var currentSubIndex = subPageIndexes["${question.id}"];

    if (currentSubIndex == null) return;
    var pageController = subPageControllers["${question.id}"];

    if (subIndex != null) {
      subPageIndexes["${question.id}"] = subIndex;

      if (!isQuestionListShown) {
        WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
          _animateToNextQuestion(questionIndex: questionIndex);
          Future.delayed(Constants.fadeInDurationInMilliseconds, () {
            pageController?.jumpToPage(
              subIndex,
            );
            _checkNextButtonEnabled();
          });
        });
      }
    } else if (currentSubIndex < (question.children!.length - 1)) {
      currentSubIndex++;
      subPageIndexes["${question.id}"] = currentSubIndex;
      pageController?.animateToPage(
        currentSubIndex,
        duration: Constants.fadeInDurationInMilliseconds,
        curve: Curves.linear,
      );
      _checkNextButtonEnabled();
    } else {
      subPageIndexes["${question.id}"] = question.children!.length - 1;
      _animateToNextQuestion();
      _checkNextButtonEnabled();
    }
    _checkFinalQuestion();
    _saveExamState();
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
      _checkNextButtonEnabled();
    } else {
      subPageIndexes["${question.id}"] = 0;
      _animatePreviousQuestion();
    }

    setState(() {
      isFinalQuestion = false;
    });
    _saveExamState();
  }

  _startMockTest() {
    _startTimer();
    mockResultModel.totalQuestion = totalQuestion;
    mockResultModel.fullMarks =
        double.tryParse(examData.admissionTest?.fullMarks ?? "0.0");
    mockResultModel.passMarks =
        double.tryParse(examData.admissionTest?.passMarks ?? "0.0");
  }

  _calculateRemainingTime() {
    var endTime = DateTime.parse("${examData.date} ${examData.endTime}");
    var currentTime = DateTime.now();

    var diffTime = endTime.difference(currentTime).inSeconds;
    remainingTime = diffTime > 0 ? diffTime : 0;
    _startTimer();
  }

  _connectivityListener() {
    connectionSubscription =
        Connectivity().onConnectivityChanged.listen((event) async {
          var hasConnection =
          await _connectivityCheckerController.checkInternetConnection();
          if (!hasConnection) {
            // ignore: use_build_context_synchronously
            _showNoInternetConnectionDialog(context);
            connectionSubscription.pause();
          }
        });
  }

  @override
  void dispose() {
    tabController.dispose();
    sectionControllers.forEach(
      (key, value) {
        value.dispose();
      },
    );
    if (Get.isRegistered<DashboardController>()) {
      Get.find<DashboardController>()
          .checkForDisconnectedExam(context, showReconnectDialog: false);
    }
    _timer?.cancel();
    super.dispose();
  }

  void _initializeExamState() async {
    var examStateData = await _takeQuizController.fetchLocalExamState();

    if (examStateData != null && examStateData["exam_id"] != examData.id) {
      _saveExamState();
      return;
    }

    WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
      tabController.animateTo(examStateData?["tab_index"] ?? 0);

      if (examStateData?["sub_question_index"] != null) {
        var question = examSections[examStateData?["tab_index"]]
            .questions![examStateData?["question_index"]];

        _animateToNextSubPage(
          question: question,
          questionIndex: examStateData?["question_index"] ?? 0,
          subIndex: examStateData?["sub_question_index"] ?? 0,
        );
      } else {
        _animateToNextQuestion(
            questionIndex: examStateData?["question_index"] ?? 0);
      }

      _saveExamState();
    });
  }

  _saveExamState() {
    var question =
        examSections[currentTab].questions?[currentQuestionsIndex[currentTab]];
    _takeQuizController.saveLocalExamState(
      examId: examData.id!,
      examAttemptId: widget.examAttemptId,
      currentTabIndex: currentTab,
      currentQuestionsIndex: currentQuestionsIndex[currentTab],
      currentSubQuestionIndex: subPageIndexes["${question?.id}"],
    );
  }

  void _checkFinalQuestion() {
    var isAtLast = (examSections.length - 1 == currentTab) &&
        (currentQuestionsIndex[currentTab] ==
            examSections[currentTab].questions!.length - 1);

    log("Is At Last Question ===> $isAtLast");
    if (!isAtLast) {
      setState(() {
        isFinalQuestion = false;
      });
      return;
    }

    var question =
        examSections[currentTab].questions![currentQuestionsIndex[currentTab]];

    if ((question.hasChild ?? false) && (question.children ?? []).isNotEmpty) {
      var subIndex = subPageIndexes["${question.id}"];

      if (subIndex == null) {
        setState(() {
          isFinalQuestion = false;
        });
        return;
      }

      setState(() {
        isFinalQuestion = (subIndex == (question.children!.length - 1));
        log("Is At Final Question ===> $isFinalQuestion");
        log("Sub Index ===> $subIndex ,      length ==> ${(question.children!.length - 1)}");
      });
    } else {
      setState(() {
        isFinalQuestion = isAtLast;
      });
    }
  }

  void _startTimer() {
    _timer = Timer.periodic(
      const Duration(seconds: 1),
      (timer) {
        switch (widget.quizType) {
          case QuizType.exam:
            if (remainingTime > 0) {
              setState(() {
                remainingTime--;
              });
            } else {
              _timer?.cancel();
              _timeout();
            }
            break;
          case QuizType.mockTest:
            setState(() {
              remainingTime++;
            });
            break;
          default:
        }
      },
    );
  }

  bool changeCurrentTitle({
    required int titleIndex,
    required int subQuestionIndex,
    required List<QuizQuestionModel> questionModel,
    bool isReversed = false,
  }) {
    int tempQuestionIndex = 0;

    for (var i = 0; i <= titleIndex + (isReversed ? -1 : 0); i++) {
      tempQuestionIndex =
          tempQuestionIndex + questionModel[i].subquestions!.length;
    }
    if (isReversed) {
      if (subQuestionIndex == tempQuestionIndex - 1) return true;
      return false;
    } else {
      if (subQuestionIndex == tempQuestionIndex) return true;
      return false;
    }
  }

  _animateToNextQuestion({int? questionIndex}) {
    var examSection = examSections[currentTab];
    var pageController = sectionControllers[examSection.id.toString()];
    if (questionIndex != null) {
      currentQuestionsIndex[currentTab] = questionIndex;
      if (!isQuestionListShown) {
        WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
          pageController?.jumpToPage(
            questionIndex,
          );
        });
      }
    } else if (currentQuestionsIndex[currentTab] <
        (examSection.questions!.length - 1)) {
      currentQuestionsIndex[currentTab]++;
      var question = examSection.questions![currentQuestionsIndex[currentTab]];
      if (subPageIndexes.containsKey("${question.id}")) {
        subPageIndexes["${question.id}"] = 0;
      }
      pageController?.animateToPage(
        currentQuestionsIndex[currentTab],
        duration: Constants.fadeInDurationInMilliseconds,
        curve: Curves.easeInOut,
      );
    } else {
      currentQuestionsIndex[currentTab + 1] = 0;
      _animateToNextTab();
    }

    _checkFinalQuestion();
    _checkNextButtonEnabled();
    _saveExamState();
  }

  void _animatePreviousQuestion() {
    var examSection = examSections[currentTab];
    var pageController = sectionControllers[examSection.id.toString()];

    if (currentQuestionsIndex[currentTab] > 0) {
      currentQuestionsIndex[currentTab]--;
      pageController?.animateToPage(
        currentQuestionsIndex[currentTab],
        duration: Constants.fadeInDurationInMilliseconds,
        curve: Curves.easeInOut,
      );

      var question = examSection.questions![currentQuestionsIndex[currentTab]];

      if ((question.hasChild ?? false) &&
          question.children != null &&
          question.children!.isNotEmpty) {
        var subController = subPageControllers["${question.id}"];
        subPageIndexes["${question.id}"] = question.children!.length - 1;
        Future.delayed(
          Constants.fadeInDurationInMilliseconds,
          () {
            WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
              subController?.jumpToPage(question.children!.length - 1);
            });
          },
        );
      }
    } else {
      currentQuestionsIndex[currentTab - 1] =
          examSections[currentTab - 1].questions!.length - 1;
      _animateToPreviousTab();
    }
    setState(() {
      isFinalQuestion = false;
    });
    _checkNextButtonEnabled();
    _saveExamState();
  }

  _tabListener() {
    tabController.addListener(() {
      currentTab = tabController.index;

      WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
        _animateToNextQuestion(
            questionIndex: currentQuestionsIndex[currentTab]);
      });
    });
  }

  void _checkAnswer(QuestionModel question) {
    if (question.selectedAnswer == null) return;

    mockResultModel.totalAttempted = (mockResultModel.totalAttempted ?? 0) + 1;

    if (question.selectedAnswer?.isCorrect ?? false) {
      mockResultModel.totalCorrect = (mockResultModel.totalCorrect ?? 0) + 1;

      mockResultModel.totalScore =
          (mockResultModel.totalScore ?? 0.0) + (question.marks ?? 0.0);
    } else {
      mockResultModel.totalInCorrect =
          (mockResultModel.totalInCorrect ?? 0) + 1;
    }
  }

  _checkNextButtonEnabled() {
    var question =
        examSections[currentTab].questions![currentQuestionsIndex[currentTab]];

    if ((question.hasChild ?? false) &&
        question.children != null &&
        question.children!.isNotEmpty) {
      var subIndex = subPageIndexes["${question.id}"];

      if (subIndex == null) return;

      var subQuestion = question.children![subIndex];
      setState(() {
        isNextEnabled = subQuestion.selectedAnswer != null;
      });
    } else {
      setState(() {
        isNextEnabled = question.selectedAnswer != null;
      });
    }
  }

  void _onAnswerSelected(
      QuestionModel question, String? value, int? childIndex) {
    bool hasAttempted = true;

    if (childIndex != null) {
      var subQuestion = question.children![childIndex];

      var id = int.tryParse(value!);
      setState(() {
        subQuestion.selectedAnswer =
            subQuestion.questionAnswerOptions!.firstWhereOrNull(
          (element) => element.id == id,
        );
      });

      //Saving answer
      if (widget.quizType == QuizType.exam &&
          subQuestion.selectedAnswer != null) {
        _takeQuizController.saveQuestionAttempt(
          examId: examData.id!,
          questionId: subQuestion.id!,
          answerId: subQuestion.selectedAnswer!.id!,
        );
      } else {
        _checkAnswer(subQuestion);
      }
    } else {
      hasAttempted == !(question.selectedAnswer == null);
      var id = int.tryParse(value!);
      setState(() {
        question.selectedAnswer =
            question.questionAnswerOptions!.firstWhereOrNull(
          (element) => element.id == id,
        );
      });

      //Saving answer
      if (widget.quizType == QuizType.exam && question.selectedAnswer != null) {
        _takeQuizController.saveQuestionAttempt(
          examId: examData.id!,
          questionId: question.id!,
          answerId: question.selectedAnswer!.id!,
        );
      } else {
        _checkAnswer(question);
      }
    }

    if (hasAttempted) {
      attemptedQuestion++;
    }
    _checkNextButtonEnabled();
  }

  _animateToNextTab() {
    if (currentTab < examSections.length - 1) {
      tabController.animateTo(currentTab + 1,
          duration: Constants.fadeInDurationInMilliseconds);
    }
    _checkNextButtonEnabled();
    _saveExamState();
  }

  _animateToPreviousTab() {
    if (currentTab > 0) {
      tabController.animateTo(currentTab - 1,
          duration: Constants.fadeInDurationInMilliseconds);
    }

    Future.delayed(
      const Duration(milliseconds: 100),
      () {
        WidgetsBinding.instance.addPostFrameCallback(
          (timeStamp) {
            var question = examSections[currentTab]
                .questions![currentQuestionsIndex[currentTab]];

            if ((question.hasChild ?? false) &&
                question.children != null &&
                question.children!.isNotEmpty) {
              var subController = subPageControllers["${question.id}"];
              subController?.jumpToPage(question.children!.length - 1);
            }
            _checkNextButtonEnabled();
          },
        );
      },
    );

    setState(() {
      isFinalQuestion = false;
    });
    _saveExamState();
  }

  _skipQuestion() {
    var question =
        examSections[currentTab].questions![currentQuestionsIndex[currentTab]];
    question.selectedAnswer = null;

    if (isFinalQuestion) {
      _showConfirmation();
      return;
    }

    if ((question.hasChild ?? false) && (question.children ?? []).isNotEmpty) {
      _animateToNextSubPage(question: question);
    } else {
      _animateToNextQuestion();
    }
    _checkFinalQuestion();
  }

  _previewSolution() {
    var question =
        examSections[currentTab].questions![currentQuestionsIndex[currentTab]];

    if ((question.hasChild ?? false) &&
        question.children != null &&
        question.children!.isNotEmpty) {
      var subQuestion = question.children![subPageIndexes["${question.id}"]!];
      question = subQuestion;
    }

    question.showQuestionSolution(context);

  }

  _submitTest() {
    if (widget.quizType == QuizType.exam) {
      _takeQuizController.submitExam(
        context,
        examData: examData,
        examAttemptId: widget.examAttemptId!,
      );
    } else {
      _timer?.cancel();
      mockResultModel.totalTime = remainingTime;
      mockResultModel.examData = widget.examData;
      navigateReplacement(
        context,
        QuizScoreScreen(
          type: QuizType.mockTest,
          mockResultModel: mockResultModel,
        ),
      );
    }
  }

  _timeout() {
    showAnimatedDialogBox(
      context,
      child: PopScope(
        canPop: false,
        child: AnimatedDialogBox(
          title: "Times up!",
          isSuccess: false,
          svgIcon: SvgConstants.warningIcon,
          svgColor: ColorConstants.redBorderColor,
          children: [
            GenericText(
              text:
                  'Your exam session has concluded. Please ensure that all your responses are submitted . Thank you for your participation.',
              textColor: ColorConstants.greyColor27,
              fontSize: 14.sp,
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
      hasOutlinePadding: true,
      hasDefaultActionButtons: false,
      barrierDismissable: false,
      transitionDuration: Constants.fadeInDurationInMilliseconds,
    );
    Future.delayed(
      const Duration(milliseconds: 1000),
      () {
        Navigator.of(context).pop();
        _submitTest();
      },
    );
  }

  _showConfirmation() {
    showAnimatedDialogBox(
      context,
      child: GenericText(
        text:
            'You have answered $attemptedQuestion questions out of $totalQuestion. Are you sure you want to Submit?',
        textColor: ColorConstants.greyColor27,
        fontSize: 14.sp,
      ),
      cancelText: 'Cancel',
      confirmText: 'Submit',
      cancelTextColor: ColorConstants.redTextColor,
      onPressed: () {
        Navigator.of(context).pop();
        _submitTest();
      },
    );
  }

  _showNoInternetConnectionDialog(BuildContext context) {
    WidgetsBinding.instance.addPostFrameCallback((timeStamp) {
      showAnimatedDialogBox(
        context,
        hasDefaultActionButtons: false,
        child: PopScope(
          canPop: false,
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            mainAxisSize: MainAxisSize.min,
            children: [
              CustomSVGPicture.asset(
                SvgConstants.noInternet,
                height: 96.h,
                width: 96.h,
              ),
              SizedBox(
                height: 16.h,
              ),
              GenericText(
                text: "Oops!!",
                fontSize: 16.sp,
                isBold: true,
              ),
              GenericText(
                text:
                    "Please Check you Internet Connection and restart application to continue exam ",
                fontSize: 14.sp,
                isMedium: true,
              ),
              SizedBox(
                height: 16.h,
              ),
              GenericButton(
                buttonTitle: "Restart",
                onPressed: () {
                  restartApp(context);
                },
              ),
            ],
          ),
        ),
      );
    });
  }

  double currentSubQuestionIndex = 0;
  double mainQuestionIndex = 0;
  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvoked: (didPop) {
        _showPopConfirmation(context);
      },
      child: Scaffold(
        backgroundColor: ColorConstants.whiteColor,
        appBar: AppBar(
          backgroundColor: ColorConstants.primaryColor,
          title: GenericText(
            text: widget.title,
            fontSize: 16.sp,
            textColor: ColorConstants.whiteColor,
            hasLineHeight: false,
          ),
          actions: [
            if (!isFinalQuestion)
              GenericButton(
                buttonWidth: 80.w,
                buttonTitle: "Submit",
                fontSize: 14.sp,
                isBold: true,
                buttonColor: Colors.transparent,
                borderColor: Colors.transparent,
                onPressed: _showConfirmation,
              ),
          ],
        ),
        bottomNavigationBar: AnimatedCrossFade(
          crossFadeState: isQuestionListShown
              ? CrossFadeState.showSecond
              : CrossFadeState.showFirst,
          duration: Constants.fadeInDurationInMilliseconds,
          secondChild: Container(
            height: 0,
          ),
          firstChild: Padding(
            padding: EdgeInsets.symmetric(
              horizontal: 20.w,
              vertical: 30.h,
            ),
            child: Row(
              children: [
                Visibility(
                  visible: widget.quizType == QuizType.exam
                      ? !isFinalQuestion
                      : true,
                  child: Padding(
                    padding: EdgeInsets.only(right: 20.w),
                    child: AnimatedCrossFade(
                      duration: Constants.fadeInDurationInMilliseconds,
                      crossFadeState: widget.quizType == QuizType.exam
                          ? CrossFadeState.showFirst
                          : isNextEnabled
                              ? CrossFadeState.showSecond
                              : CrossFadeState.showFirst,
                      firstChild: InkWell(
                        onTap: isNextEnabled ? null : _skipQuestion,
                        child: SizedBox(
                          width: 55.w,
                          child: GenericText(
                            text: "Skip",
                            fontSize: 14.sp,
                            textColor: widget.quizType == QuizType.mockTest
                                ? ColorConstants.primaryColor
                                : isNextEnabled
                                    ? ColorConstants.greyColor45
                                    : ColorConstants.primaryColor,
                          ),
                        ),
                      ),
                      secondChild: InkWell(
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
                    ),
                  ),
                ),
                Expanded(
                  child: GenericButton(
                    buttonTitle: "Previous",
                    isdisabled: currentTab == 0 &&
                        currentQuestionsIndex[currentTab] == 0,
                    textColor: ColorConstants.greyColor45,
                    buttonColor: ColorConstants.greyColor91.withOpacity(0.4),
                    borderColor: ColorConstants.greyColor91,
                    onPressed: () {
                      var question = examSections[currentTab]
                          .questions![currentQuestionsIndex[currentTab]];

                      if ((question.hasChild ?? false) &&
                          question.children != null &&
                          question.children!.isNotEmpty) {
                        _animatePreviousSubQuestion(question: question);
                      } else {
                        _animatePreviousQuestion();
                      }
                    },
                  ),
                ),
                SizedBox(
                  width: 20.w,
                ),
                Expanded(
                  child: GenericButton(
                    isdisabled: !isNextEnabled,
                    buttonTitle: isFinalQuestion ? "Submit" : "Next",
                    onPressed: isFinalQuestion
                        ? _showConfirmation
                        : () {
                            var question = examSections[currentTab]
                                .questions![currentQuestionsIndex[currentTab]];

                            if ((question.hasChild ?? false) &&
                                question.children != null &&
                                question.children!.isNotEmpty) {
                              _animateToNextSubPage(question: question);
                            } else {
                              _animateToNextQuestion();
                            }
                          },
                  ),
                ),
              ],
            ),
          ),
        ),
        body: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            QuizQuestionHeader(
              totalMarks: 100,
              totalQuestions: 100,
              remainingTime: remainingTime,
              isQuestionShown: isQuestionListShown,
              onTap: () {
                setState(() {
                  isQuestionListShown = true;
                });
              },
            ),
            SizedBox(
              height: 28.h,
            ),
            Padding(
              padding: EdgeInsets.symmetric(horizontal: 20.w),
              child: TabBar(
                controller: tabController,
                indicatorColor: ColorConstants.primaryColor,
                isScrollable: true,
                tabAlignment: TabAlignment.start,
                indicatorSize: TabBarIndicatorSize.tab,
                dividerColor: ColorConstants.greyColor91,
                labelStyle: getSemiBoldStyle(
                    fontSize: 14.sp, color: ColorConstants.blackColor),
                unselectedLabelColor: ColorConstants.greyColor9,
                labelColor: ColorConstants.primaryColor,
                tabs: examSections
                    .map(
                      (e) => Tab(
                        text: e.name,
                      ),
                    )
                    .toList(),
              ),
            ),
            Expanded(
              child: TabBarView(
                controller: tabController,
                physics: const NeverScrollableScrollPhysics(),
                children: examSections
                    .map(
                      (examSection) => AnimatedCrossFade(
                        duration: Constants.fadeInDurationInMilliseconds,
                        crossFadeState: isQuestionListShown
                            ? CrossFadeState.showFirst
                            : CrossFadeState.showSecond,
                        firstChild: QuestionListView(
                          questions: examSection.questions!,
                          onSelect: (question, index, [subIndex]) {
                            setState(() {
                              isQuestionListShown = false;
                            });
                            if (subIndex != null) {
                              _animateToNextSubPage(
                                question: question,
                                subIndex: subIndex,
                                questionIndex: index,
                              );
                            } else {
                              _animateToNextQuestion(questionIndex: index);
                            }
                          },
                        ),
                        secondChild: SingleChildScrollView(
                          child: ExpandablePageView.builder(
                            controller:
                                sectionControllers[examSection.id.toString()],
                            itemCount: examSection.questions!.length,
                            physics: const NeverScrollableScrollPhysics(),
                            itemBuilder: (context, index) {
                              var question = examSection.questions![index];
                              var hasChild = (question.hasChild ?? false) &&
                                  question.children != null &&
                                  question.children!.isNotEmpty;

                              return Padding(
                                padding: EdgeInsets.symmetric(
                                  horizontal: 20.w,
                                  vertical: 16.h,
                                ),
                                child: QuestionOptionWidget(
                                  subPageController:
                                      subPageControllers["${question.id}"],
                                  quizType: widget.quizType,
                                  isCorrectAnswer:
                                      (widget.quizType == QuizType.mockTest)
                                          ? question.selectedAnswer?.isCorrect
                                          : null,
                                  questionId: question.id!,
                                  showBookmark:
                                      widget.quizType == QuizType.mockTest,
                                  hasChild: hasChild,
                                  subQuestions: question.children,
                                  onChanged:
                                      widget.quizType == QuizType.mockTest &&
                                              question.selectedAnswer != null
                                          ? null
                                          : (value, childIndex) {
                                              _onAnswerSelected(
                                                  question, value, childIndex);
                                            },
                                  initialValue: (question.selectedAnswer?.id !=
                                          null)
                                      ? question.selectedAnswer?.id.toString()
                                      : null,
                                  questionNumber: question.index != null
                                      ? "${question.index}"
                                      : null,
                                  question: question.questionLatexText ??
                                      question.questionText,
                                  questionImage: question.questionImage,
                                  bookmarkId: question.bookmarkId,
                                  marks: question.marks,
                                  solution: !(question.hasChild ?? true) &&
                                          widget.quizType ==
                                              QuizType.mockTest &&
                                          question.selectedAnswer != null
                                      ? question.questionSoultion
                                      : null,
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
                                              isCorrect:
                                                  option.isCorrect ?? false,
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
                      ),
                    )
                    .toList(),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget dynamicSolution({required double subIndex}) {
    bool isImage = subQuestionsModel[subIndex.toInt()].solution?.image != null;

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Visibility(
          visible:
              subQuestionsModel[subIndex.toInt()].solution?.description != null,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Wrap(
                children: [
                  HtmlWidget(
                    '<b>Solution: </b> ${subQuestionsModel[subIndex.toInt()].solution?.description ?? 'N/a'}',
                    textStyle: getRegularStyle(
                      fontSize: 14.sp,
                    ),
                    onLoadingBuilder: (context, element, loadingProgress) =>
                        Center(
                      child: LoadingAnimationWidget.loadingAnimation(
                        color: ColorConstants.primaryColor,
                        size: 50.h,
                      ),
                    ),
                  ),
                ],
              ),
              SizedBox(
                height: 8.h,
              ),
            ],
          ),
        ),
        Visibility(
          visible: isImage,
          child: Flexible(
            child: GenericNetwrokImage(
              imageUrl: subQuestionsModel[subIndex.toInt()]
                  .solution!
                  .image
                  .toString(),
              fit: BoxFit.fill,
            ),
          ),
        ),
      ],
    );
  }

  // Options? getAnswerIndex({required List<Options> options}) {
  //   try {
  //     return subQuestionsModel[currentSubQuestionIndex.toInt()]
  //         .options!
  //         .firstWhere(
  //           (element) =>
  //               element.optionId.toString() ==
  //               subQuestionsModel[currentSubQuestionIndex.toInt()]
  //                   .answerId!
  //                   .toString(),
  //         );
  //   } catch (e) {
  //     return null;
  //   }
  // }
}

void _showPopConfirmation(BuildContext context) async {
  showAnimatedDialogBox(
    context,
    child: GenericText(
      text: 'Are you sure you want to discard the test?',
      textColor: ColorConstants.greyColor27,
      fontSize: 14.sp,
    ),
    cancelText: 'Cancel',
    confirmText: 'Discard',
    cancelTextColor: ColorConstants.redTextColor,
    onPressed: () {
      Navigator.popUntil(context,
          (route) => route.settings.name == const DashboardScreen().toString());
    },
  );
}

class QuestionListView extends StatelessWidget {
  final List<QuestionModel> questions;
  final Function(QuestionModel question, int index, [int? subIndex]) onSelect;
  const QuestionListView({
    super.key,
    required this.questions,
    required this.onSelect,
  });

  @override
  Widget build(BuildContext context) {
    return ListView.separated(
      padding: EdgeInsets.symmetric(
        vertical: 16.h,
        horizontal: 20.w,
      ),
      shrinkWrap: true,
      itemCount: questions.length,
      separatorBuilder: (context, index) {
        return SizedBox(
          height: 16.h,
        );
      },
      itemBuilder: (context, index) {
        var question = questions[index];

        if ((question.hasChild ?? false) &&
            (question.children ?? []).isNotEmpty) {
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
              return QuestionTile(
                onTap: () => onSelect(question, index, index2),
                question: subQuestion.questionLatexText ??
                    subQuestion.questionText ??
                    "N/A",
                questionIndex: subQuestion.index,
                isAnswered: subQuestion.selectedAnswer != null,
                hasTried: subQuestion.selectedAnswer != null,
              );
            },
          );
        } else {
          return QuestionTile(
            onTap: () => onSelect(question, index),
            question:
                question.questionLatexText ?? question.questionText ?? "N/A",
            questionIndex: question.index!,
            isAnswered: question.selectedAnswer != null,
            hasTried: question.selectedAnswer != null,
          );
        }
      },
    );
  }
}
