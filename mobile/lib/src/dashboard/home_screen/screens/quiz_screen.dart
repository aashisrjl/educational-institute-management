import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_question_model.dart'
    as fake;

import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/chapter_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/widgets/cmat_logical_reasoning.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/widgets/cmat_quatitative_analysis.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/widgets/cmat_verbal_ability.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/widgets/general_awareness.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/widgets/kumat_quantitative_analysis.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/widgets/kumat_verbal_ability.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/quiz_instruction_screen.dart';
import 'package:sikai/src/services/cmat_kumat/controller/quiz_controller.dart';
import 'package:sikai/src/services/cmat_kumat/model/quiz_model.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class QuizScreen extends StatefulWidget {
  final String title;
  final int subjectId;
  final String? description;
  final String code;
  const QuizScreen({
    super.key,
    required this.title,
    required this.subjectId,
    this.description,
    required this.code,
  });

  @override
  State<QuizScreen> createState() => _QuizScreenState();
}

class _QuizScreenState extends State<QuizScreen> {
  late QuizController quizController;
  late ChapterController chapterController;
  @override
  void initState() {
    super.initState();
    quizController = Get.put(QuizController());
    chapterController = Get.put(ChapterController());
    chapterController.getChapters(subjectId: widget.code);
    quizController.getQuiz(
      subjectId: widget.subjectId,
    );
  }

  @override
  void dispose() {
    Get.delete<QuizController>();
    Get.delete<ChapterController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      bottomWidget: quizController.obx(
        (state) => DecoratedBox(
          decoration: BoxDecoration(
            border: Border.all(color: ColorConstants.primaryColor),
          ),
          child: ListTile(
            visualDensity: VisualDensity.compact,
            contentPadding: EdgeInsets.symmetric(
              horizontal: 30.w,
              vertical: 10.h,
            ),
            tileColor: ColorConstants.primaryColor,
            title: Wrap(
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                CustomSVGPicture.asset(
                  SvgConstants.quizIcon,
                  color: ColorConstants.whiteColor,
                  width: 24.r,
                ),
                SizedBox(
                  width: 10.w,
                ),
                GenericText(
                  text: 'Take Quiz',
                  textColor: ColorConstants.whiteColor,
                  fontSize: 16.sp,
                  hasLineHeight: false,
                ),
              ],
            ),
            // subtitle: GenericText(
            //   text: '${state?.length} questions',
            //   textColor: ColorConstants.greyTextColor55,
            //   fontSize: 14.sp,
            //   hasLineHeight: false,
            // ),
            trailing: RotatedBox(
              quarterTurns: 3,
              child: CustomSVGPicture.asset(
                SvgConstants.dropdownIcon,
                color: ColorConstants.whiteColor,
                width: 18.r,
              ),
            ),
            minVerticalPadding: 0,
            dense: true,
            onTap: () async {
              showAnimatedDialogBox(
                context,
                child: GenericText(
                  text: 'Are you sure  you want to take quiz?',
                  fontSize: 14.sp,
                  textColor: ColorConstants.blackColor,
                ),
                confirmText: 'Take quiz',
                onPressed: () async {
                  Navigator.pop(context);
                  dynamic response;
                  await showCustomDialog(
                    context,
                    widget: ShowAlertDialogBox(
                      func: () async {
                        response = await QuizApi().getQuizQuestionAPI(
                          subjectId: widget.subjectId,
                        );
                        return response;
                      },
                      secondFunc: () async {
                        try {
                          // List<fake.QuizQuestionModel> allQuizQuestion =
                          //     getQuizQuestions(
                          //   quizModel: QuizModel.fromJson(response.data),
                          // );
                          navigate(
                            context,
                            QuizInstructionScreen(
                              title: 'Quiz',
                              examData: ExamData(),
                              quizType: QuizType.exam,
                            ),
                          );
                        } catch (ex) {
                          debugPrint(ex.toString());
                        }
                      },
                      title: '',
                      isLogin: true,
                    ),
                  );
                },
              );
            },
          ),
        ),
        onLoading: Center(
          child: LoadingAnimationWidget.loadingAnimation(
            color: ColorConstants.primaryColor,
            size: 50.h,
          ),
        ),
        onError: (error) => const SizedBox.shrink(),
      ),
      willPopScope: () async {
        await Get.delete<QuizController>();

        await Get.delete<ChapterController>();
        return Future.value(true);
      },
      getxController: () async {
        await Get.delete<QuizController>();
        await Get.delete<ChapterController>();
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      backgroundColor: ColorConstants.whiteColor,
      appBarTitle: widget.title,
      child: RefreshIndicator(
        onRefresh: () async {
          chapterController.getChapters(subjectId: widget.code);
          quizController.getQuiz(
            subjectId: widget.subjectId,
          );
        },
        child: SingleChildScrollView(
          physics: const AlwaysScrollableScrollPhysics(),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              GenericText(
                hasOnTap: true,
                text: widget.description ?? 'N/a',
                fontSize: 14.sp,
                textColor: ColorConstants.greyTextColor36,
              ),
              SizedBox(
                height: 30.h,
              ),
              getDynamicContents(
                subjectId: widget.code,
              ),
              SizedBox(
                height: 40.h,
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget getDynamicContents({required String subjectId}) {
    switch (subjectId.toLowerCase()) {
      case 'cva101': //Verbal ability for Cmat
        return chapterController.obx(
          (state) => CmatVerbalAbilityGrid(
            chaptersModel: state,
          ),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: const EmptyStateWidget(),
          onError: (error) => const ErrorStateWidget(),
        );
      case 'kva201': //Verbal ability for KUMAT
        return chapterController.obx(
          (state) => KumatVerbalAbilityGrid(
            chaptersModel: state,
          ),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: const EmptyStateWidget(),
          onError: (error) => const ErrorStateWidget(),
        );
      case 'cga104': //General awareness chapters for Cmat
        return chapterController.obx(
          (state) => GeneralAwarenessChaptersListView(
            chaptersModel: state,
          ),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: const EmptyStateWidget(),
          onError: (error) => const ErrorStateWidget(),
        );
      case 'clr103': //Logical for CMAT
        return chapterController.obx(
          (state) => CmatLogicalReasoningListView(
            chaptersModel: state,
          ),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: const EmptyStateWidget(),
          onError: (error) => const ErrorStateWidget(),
        );
      case 'cqa102': //Quantitative analysis for Cmat
        return chapterController.obx(
          (state) => CmatQuantitativeAnalysisListView(chaptersModel: state),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: const EmptyStateWidget(),
          onError: (error) => const ErrorStateWidget(),
        );
      case 'kqa202': //Quantitative analysis for Kumat
        return chapterController.obx(
          (state) => KumatQuantitativeAnalysisListView(chaptersModel: state),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: const EmptyStateWidget(),
          onError: (error) => const ErrorStateWidget(),
        );
      default:
        return const SizedBox.shrink();
    }
  }
}

List<fake.QuizQuestionModel> getQuizQuestions({
  required QuizModel quizModel,
}) {
  quizModel.data!.sort((a, b) {
    if (a.id != null && b.id != null) {
      return a.id!.compareTo(b.id!);
    }
    return 0;
  });

  List<QuizModelData> questionWithoutParents = [];
  List<QuizModelData> allQuestionWithParents = [];

  List<List<QuizModelData>> questionWithParents = [];
  Map<String, List<QuizModelData>> finalQuestionWithParents = {};
  questionWithoutParents =
      quizModel.data?.where((element) => element.parent == null).toList() ?? [];
  allQuestionWithParents =
      quizModel.data?.where((element) => element.parent != null).toList() ?? [];

  List<fake.QuizQuestionModel> quizWithoutParents = [];
  List<fake.QuizQuestionModel> quizWithParents = [];
  List<fake.QuizQuestionModel> allQuizQuestion = [];
  for (var each in questionWithoutParents) {
    var allOptions = each.options!
        .where(
          (element) => element.isCorrect! == true,
        )
        .toList();
    Options? options;
    if (allOptions.isNotEmpty) {
      options = allOptions.first;
    }
    quizWithoutParents.add(
      fake.QuizQuestionModel(
        subquestions: [
          fake.Subquestions(
            parentQuestion: each.parent?.parentContent,
            parentQuestionImage: null,
            id: each.id,
            solution: fake.Solution(
              description: each.solution?.description,
              id: each.solution?.id,
              image: each.solution?.image,
            ),
            questionImage: [each.questionImage!],
            answerId: (options?.id ?? '1').toString(),
            question: each.questionText,
            questionid: each.id.toString(),
            options: each.options!
                .map(
                  (e) => fake.Options(
                    answerImage: e.answerImage,
                    optionId: e.id.toString(),
                    optionValue: e.answerText.toString(),
                  ),
                )
                .toList(),
          ),
        ],
        description: null,
        id: each.id.toString(),
      ),
    );
  }

  for (var each in allQuestionWithParents) {
    var tempList = allQuestionWithParents
        .where(
          (element) => element.parent!.id == each.parent!.id,
        )
        .toList();

    questionWithParents.add(tempList);
  }
  for (var i = 0; i < questionWithParents.length; i++) {
    String? questionText = questionWithParents[i].first.questionText?.trim();
    String? questionImage = questionWithParents[i].first.questionImage?.trim();
    if (questionText != null || questionImage != null) {
      finalQuestionWithParents[(questionText ?? questionImage) ?? 'N/a'] =
          questionWithParents[i];
    }
  }

  for (var each in finalQuestionWithParents.values) {
    quizWithParents.add(
      fake.QuizQuestionModel(
        subquestions: each.map(
          (eachSub) {
            var allOptions = eachSub.options!
                .where(
                  (element) => element.isCorrect! == true,
                )
                .toList();
            Options? options;
            if (allOptions.isNotEmpty) {
              options = allOptions.first;
            }
            return fake.Subquestions(
              parentQuestion: eachSub.parent?.parentContent,
              parentQuestionImage: null,
              id: eachSub.id,
              questionImage: [eachSub.questionImage ?? ""],
              answerId: options?.id.toString(),
              question: eachSub.questionText,
              solution: fake.Solution(
                description: eachSub.solution?.description,
                id: eachSub.solution?.id,
                image: eachSub.solution?.image,
              ),
              questionid: eachSub.id.toString(),
              options: eachSub.options!
                  .map(
                    (e) => fake.Options(
                      answerImage: e.answerImage,
                      optionId: e.id.toString(),
                      optionValue: e.answerText.toString(),
                    ),
                  )
                  .toList(),
            );
          },
        ).toList(),
        description: each.first.parent!.parentContent,
        id: each.first.parent!.id.toString(),
      ),
    );
  }

  allQuizQuestion = [...quizWithParents, ...quizWithoutParents];
  allQuizQuestion.removeWhere(
    (element) =>
        element.subquestions == null || (element.subquestions?.isEmpty ?? true),
  );
  return allQuizQuestion;
}
