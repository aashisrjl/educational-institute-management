import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/constants.dart';
import 'package:sikai/src/bookmarks/controller/bookmark_controller.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/widgets/question_option_widget.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class BookmarkedQuestionScreen extends StatefulWidget {
  final QuestionModel question;
  final int bookmarkId;
  const BookmarkedQuestionScreen({
    super.key,
    required this.question,
    required this.bookmarkId,
  });

  @override
  State<BookmarkedQuestionScreen> createState() =>
      _BookmarkedQuestionScreenState();
}

class _BookmarkedQuestionScreenState extends State<BookmarkedQuestionScreen> {
  int? childIndex;
  PageController subPageController = PageController(initialPage: 0);

  @override
  void initState() {
    if (widget.question.hasChild ?? false) {
      childIndex = 0;
    }
    super.initState();
  }

  @override
  void dispose() {
    widget.question.selectedAnswer = null;

    if (widget.question.bookmarkId == null &&
        Get.isRegistered<BookmarkController>()) {
      Get.find<BookmarkController>().removedFromBookmark(widget.bookmarkId);
    }

    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: "Bookmarked Question",
      bottomWidget: (widget.question.hasChild ?? false) &&
              (widget.question.children ?? []).isNotEmpty
          ? Container(
              padding: EdgeInsets.symmetric(vertical: 12.h, horizontal: 20.w),
              child: Row(
                children: [
                  Expanded(
                    child: GenericButton(
                      isdisabled: childIndex! == 0,
                      buttonTitle: "Previous",
                      textColor: ColorConstants.greyColor45,
                      buttonColor: ColorConstants.greyColor91.withOpacity(0.4),
                      borderColor: ColorConstants.greyColor91,
                      onPressed: () {
                        if (childIndex! > 0) {
                          setState(() {
                            childIndex = childIndex! - 1;
                          });
                          subPageController.animateToPage(
                            childIndex!,
                            duration: Constants.fadeInDurationInMilliseconds,
                            curve: Curves.linear,
                          );
                        }
                      },
                    ),
                  ),
                  SizedBox(
                    width: 20.w,
                  ),
                  Expanded(
                    child: GenericButton(
                      isdisabled:
                          childIndex! >= (widget.question.children!.length - 1),
                      buttonTitle: "Next",
                      onPressed: () {
                        if (childIndex! <
                            (widget.question.children!.length - 1)) {
                          setState(() {
                            childIndex = childIndex! + 1;
                          });
                          subPageController.animateToPage(
                            childIndex!,
                            duration: Constants.fadeInDurationInMilliseconds,
                            curve: Curves.linear,
                          );
                        }
                      },
                    ),
                  ),
                ],
              ),
            )
          : null,
      child: SingleChildScrollView(
        child: QuestionOptionWidget(
          quizType: QuizType.mockTest,
          showSolution: true,
          questionSolution: widget.question.questionSoultion,
          isCorrectAnswer: widget.question.selectedAnswer?.isCorrect,
          questionId: widget.question.id!,
          question:
              widget.question.questionLatexText ?? widget.question.questionText,
          questionImage: widget.question.questionImage,
          bookmarkId: widget.question.bookmarkId,
          hasChild: widget.question.hasChild ?? false,
          showBookmark: true,
          initialValue: widget.question.selectedAnswer?.id.toString(),
          marks: widget.question.marks,
          solution: !(widget.question.hasChild ?? true) &&
                  widget.question.selectedAnswer != null
              ? widget.question.questionSoultion
              : null,
          optionList: widget.question.questionAnswerOptions!
              .map(
                (option) => ModelSetOption(
                  id: option.id!.toString(),
                  answerId: option.id!.toString(),
                  options: option.answerLatexText ?? option.answerText,
                  answerImage: option.answerImage,
                  isCorrect: option.isCorrect ?? false,
                ),
              )
              .toList(),
          subQuestions: widget.question.children,
          subPageController:
              (widget.question.hasChild ?? false) ? subPageController : null,
          onChanged:
              widget.question.selectedAnswer != null ? null : _onAnswerSelected,
          onBookmarekChange: (bookmarkId) {
            setState(() {
              widget.question.bookmarkId = bookmarkId;
            });
          },
        ),
      ),
    );
  }

  void _onAnswerSelected(String? value, int? childIndex) {
    if (childIndex != null) {
      var subQuestion = widget.question.children![childIndex];
      var id = int.tryParse(value!);

      setState(
        () {
          subQuestion.selectedAnswer =
              subQuestion.questionAnswerOptions!.firstWhereOrNull(
            (element) => element.id == id,
          );
        },
      );
    } else {
      var id = int.tryParse(value!);
      setState(
        () {
          widget.question.selectedAnswer =
              widget.question.questionAnswerOptions!.firstWhereOrNull(
            (element) => element.id == id,
          );
        },
      );
    }
  }
}
