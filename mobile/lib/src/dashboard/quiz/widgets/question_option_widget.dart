import 'package:expandable_page_view/expandable_page_view.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/bookmark_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/constants.dart';
import 'package:sikai/extension/numeric_extension.dart';
import 'package:sikai/src/dashboard/quiz/model/question_model.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:tex_text/tex_text.dart';

class QuestionOptionWidget extends StatefulWidget {
  const QuestionOptionWidget({
    super.key,
    required this.optionList,
    this.showBookmark = false,
    this.onChanged,
    this.question,
    this.questionNumber,
    this.initialValue,
    this.questionImage,
    this.isCorrectAnswer,
    this.solution,
    this.isChild = false,
    this.hasChild = false,
    this.questionSolution,
    this.subQuestions,
    required this.questionId,
    this.onBookmarekChange,
    this.bookmarkId,
    this.marks,
    required this.quizType,
    this.subPageController,
    this.showSolution = false,
  }) : assert(
            ((hasChild && subQuestions != null && subPageController != null) ||
                    (!hasChild &&
                        subQuestions == null &&
                        subPageController == null)) &&
                ((showSolution && questionSolution != null) ||
                    (!showSolution && questionSolution == null)));
  final PageController? subPageController;
  final List<ModelSetOption> optionList;
  final void Function(String? value, int? childIndex)? onChanged;
  final int questionId;
  final String? question;
  final String? questionNumber;
  final String? initialValue;
  final List<String>? questionImage;
  final bool? isCorrectAnswer;
  final QuestionSolution? solution;
  final bool hasChild;
  final bool isChild;
  final bool showSolution;
  final bool showBookmark;
  final QuestionSolution? questionSolution;
  final List<QuestionModel>? subQuestions;
  final int? bookmarkId;
  final num? marks;
  final QuizType quizType;
  final Function(int? bookmarkId)? onBookmarekChange;

  @override
  State<QuestionOptionWidget> createState() => _QuestionOptionWidgetState();
}

class _QuestionOptionWidgetState extends State<QuestionOptionWidget> {
  RxBool isLoadingBookmark = RxBool(false);
  String? _selectedValue;

  @override
  void initState() {
    super.initState();
    _selectedValue = widget.initialValue;
  }

  Widget getQuestionWidget(
    ModelSetQuestionOptionType optionType, {
    required String questionNumber,
    required String? questionText,
    required List<String>? questionImages,
  }) {
    switch (optionType) {
      case ModelSetQuestionOptionType.text:
        return QuestionTextWidget(
          isChild: widget.isChild,
          questionText: questionText ?? "N/A",
        );
      case ModelSetQuestionOptionType.image:
        return SizedBox(
          width: double.infinity,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Visibility(
                visible: questionText != null && questionText.isNotEmpty,
                child: QuestionTextWidget(
                  isChild: widget.isChild,
                  questionText: questionText ?? "N/A",
                ),
              ),
              SizedBox(
                width: double.infinity,
                child: Stack(
                  children: [
                    Wrap(
                      children: questionImages!
                          .map(
                            (questionImage) => Padding(
                              padding: EdgeInsets.all(8.h),
                              child: GenericNetwrokImage(
                                imageUrl: questionImage,
                                fit: BoxFit.contain,
                                height: 138.h,
                              ),
                            ),
                          )
                          .toList(),
                    ),
                    Positioned(
                      right: 12.w,
                      child: InkWell(
                        onTap: () {
                          _showImageDialog(
                            title: "Question $questionNumber",
                            imageUrls: questionImages,
                          );
                        },
                        child: CustomSVGPicture.asset(
                          SvgConstants.zoomIcon,
                          height: 20.w,
                          width: 20.w,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        );
      default:
        return GenericText(
          text: questionText ?? 'N/a',
          fontSize: 14.sp,
          textColor: ColorConstants.greyColor27,
        );
    }
  }

  Widget getOptionWidget(
    ModelSetQuestionOptionType optionType, {
    required String optionNumber,
    required String? optionText,
    required List<String>? optionImages,
  }) {
    switch (optionType) {
      case ModelSetQuestionOptionType.text:
        return TexText(
          optionText ?? 'N/a',
          style: getRegularStyle(
            fontSize: 14.sp,
            hasLineHeight: false,
            color: ColorConstants.greyColor27,
          ),
        );

      case ModelSetQuestionOptionType.formula:
        return GenericText(
          text: 'Formula',
          fontSize: 14.sp,
          hasLineHeight: false,
          textColor: ColorConstants.greyColor27,
        );
      case ModelSetQuestionOptionType.image:
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Visibility(
              visible: optionText != null,
              child: TexText(
                optionText ?? 'N/a',
                style: getRegularStyle(
                  fontSize: 14.sp,
                  hasLineHeight: false,
                  color: ColorConstants.greyColor27,
                ),
              ),
            ),
            SizedBox(
              width: double.infinity,
              child: Stack(
                children: [
                  Wrap(
                    children: optionImages!
                        .map((optionImage) => Padding(
                              padding: EdgeInsets.all(8.h),
                              child: GenericNetwrokImage(
                                imageUrl: optionImage,
                                fit: BoxFit.contain,
                                height: 120.h,
                              ),
                            ))
                        .toList(),
                  ),
                  Positioned(
                    right: 12.w,
                    child: InkWell(
                      onTap: () {
                        _showImageDialog(
                          title: "Option $optionNumber",
                          imageUrls: optionImages,
                        );
                      },
                      child: CustomSVGPicture.asset(
                        SvgConstants.zoomIcon,
                        height: 20.w,
                        width: 20.w,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        );
      default:
        return GenericText(
          text: optionText ?? 'N/a',
          hasLineHeight: false,
          fontSize: 14.sp,
          textColor: ColorConstants.greyColor27,
        );
    }
  }

  void toggleCheckbox({required String value, int? childIndex}) {
    if (widget.onChanged == null) return;
    setState(() {
      if (childIndex == null) _selectedValue = value;
      widget.onChanged?.call(value, childIndex);
    });
  }

  void _showImageDialog({
    required String title,
    required List<String> imageUrls,
  }) async {
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (context) {
        return Dialog(
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(12.r)),
          child: Container(
            padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 12.h),
            child: SingleChildScrollView(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      GenericText(
                        text: title,
                        fontSize: 14.sp,
                        textColor: ColorConstants.primaryColor,
                        isBold: true,
                      ),
                      GestureDetector(
                        onTap: () => Navigator.pop(context),
                        child: Padding(
                          padding:
                              EdgeInsets.only(left: 8.w, top: 8.w, bottom: 8.w),
                          child: CustomSVGPicture.asset(
                            SvgConstants.closeIcon,
                            height: 20.w,
                            width: 20.w,
                          ),
                        ),
                      )
                    ],
                  ),
                  SizedBox(
                    height: 8.h,
                  ),
                  Column(
                    mainAxisSize: MainAxisSize.min,
                    children: imageUrls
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
                        .toList(),
                  ),
                  SizedBox(
                    height: 8.h,
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }

  bool showCorrectAnswer(int index) {
    return widget.quizType == QuizType.mockTest &&
        widget.initialValue != null &&
        !(widget.isCorrectAnswer ?? true) &&
        widget.optionList[index].isCorrect;
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (widget.question != null || widget.questionImage != null) ...[
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (widget.questionNumber != null)
                GenericText(
                  text: '${widget.questionNumber} . ',
                  fontSize: 14.sp,
                  isBold: !widget.isChild,
                  textColor: ColorConstants.greyColor27,
                ),
              Flexible(
                child: getQuestionWidget(
                  (widget.questionImage != null &&
                          widget.questionImage!.isNotEmpty)
                      ? ModelSetQuestionOptionType.image
                      : ModelSetQuestionOptionType.text,
                  questionNumber: widget.isChild
                      ? '${widget.questionNumber.toString().alphabeticNumbering()}.'
                      : '${widget.questionNumber}. ',
                  questionImages: widget.questionImage,
                  questionText: widget.question,
                ),
              )
            ],
          ),
        ],
        Padding(
          padding: EdgeInsets.only(top: 16.h, bottom: 16.h),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              if (widget.marks != null)
                Container(
                  padding: EdgeInsets.symmetric(
                    horizontal: 20.w,
                    vertical: 4.h,
                  ),
                  decoration: BoxDecoration(
                    color: ColorConstants.successTextColor,
                    borderRadius: BorderRadius.circular(16.r),
                  ),
                  child: GenericText(
                    text: "${widget.marks!.round()} Mark Question",
                    textColor: ColorConstants.whiteColor,
                    isSemiBold: true,
                    fontSize: 12.sp,
                  ),
                ),
              SizedBox(
                width: 8.w,
              ),
              if (widget.showBookmark)
                Obx(
                  () => isLoadingBookmark.value
                      ? const Center(
                          child: CircularProgressIndicator(
                            color: ColorConstants.primaryColor,
                          ),
                        )
                      : GestureDetector(
                          onTap: widget.bookmarkId != null
                              ? _removeFromBookmark
                              : _addToBookmark,
                          child: CustomSVGPicture.asset(
                            (widget.bookmarkId != null)
                                ? SvgConstants.bookmarkFilledIcon
                                : SvgConstants.bookmarkIcon,
                            color: ColorConstants.primaryColor,
                            height: 24.w,
                            width: 24.w,
                            fit: BoxFit.fill,
                          ),
                        ),
                )
            ],
          ),
        ),
        if (widget.hasChild)
          Column(
            children: [
              ExpandablePageView.builder(
                controller: widget.subPageController,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: widget.subQuestions!.length,
                itemBuilder: (context, index) {
                  var question = widget.subQuestions![index];
                  return QuestionOptionWidget(
                    questionSolution:
                        widget.showSolution ? question.questionSoultion : null,
                    showSolution: widget.showSolution,
                    quizType: widget.quizType,
                    marks: question.marks,
                    isCorrectAnswer: (widget.quizType == QuizType.mockTest)
                        ? question.selectedAnswer?.isCorrect
                        : null,
                    isChild: true,
                    questionId: question.id!,
                    subQuestions: question.children,
                    initialValue: (question.selectedAnswer?.id != null)
                        ? question.selectedAnswer?.id.toString()
                        : null,
                    questionNumber: question.index != null
                        ? "${question.index}"
                        : "${index + 1}",
                    solution: widget.quizType == QuizType.mockTest &&
                            question.selectedAnswer != null
                        ? question.questionSoultion
                        : null,
                    question:
                        question.questionLatexText ?? question.questionText,
                    questionImage: question.questionImage,
                    optionList: question.questionAnswerOptions!
                        .map(
                          (option) => ModelSetOption(
                            id: option.id!.toString(),
                            answerId: option.id!.toString(),
                            options:
                                option.answerLatexText ?? option.answerText,
                            answerImage: option.answerImage,
                            isCorrect: option.isCorrect ?? false,
                          ),
                        )
                        .toList(),
                    onChanged: (widget.quizType == QuizType.mockTest &&
                            question.selectedAnswer != null)
                        ? null
                        : (value, _) {
                            toggleCheckbox(
                              value: value!,
                              childIndex: index,
                            );
                          },
                  );
                },
              ),
            ],
          ),
        if (!widget.hasChild && !widget.showSolution)
          ListView.separated(
            physics: const NeverScrollableScrollPhysics(),
            shrinkWrap: true,
            itemBuilder: (context, index) {
              return Row(
                children: [
                  if (!widget.isChild)
                    GenericText(
                      text: '${(index + 1).toString().alphabeticNumbering()}.',
                      isSemiBold: true,
                      fontSize: 14.sp,
                      textColor: ColorConstants.greyColor27,
                    ),
                  SizedBox(
                    width: 4.w,
                  ),
                  Flexible(
                    child: GestureDetector(
                      onTap: () {
                        toggleCheckbox(value: widget.optionList[index].id);
                      },
                      child: Container(
                        padding: EdgeInsets.symmetric(vertical: 12.h),
                        decoration: BoxDecoration(
                          border: Border.all(
                            color: ColorConstants.greyColor91,
                          ),
                          borderRadius: BorderRadius.circular(8.r),
                        ),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.center,
                          children: [
                            Radio(
                              activeColor: (widget.onChanged != null)
                                  ? ColorConstants.primaryColor
                                  : ((widget.isCorrectAnswer ?? false) ||
                                          widget.optionList[index].isCorrect)
                                      ? ColorConstants.greenTextColor
                                      : ColorConstants.redTextColor,
                              materialTapTargetSize:
                                  MaterialTapTargetSize.shrinkWrap,
                              groupValue: _selectedValue,
                              value: showCorrectAnswer(index)
                                  ? widget.initialValue
                                  : widget.optionList[index].id,
                              onChanged: (val) {
                                toggleCheckbox(
                                    value: widget.optionList[index].id);
                              },
                            ),
                            Expanded(
                              child: getOptionWidget(
                                (widget.optionList[index].answerImage != null &&
                                        widget.optionList[index].answerImage!
                                            .isNotEmpty)
                                    ? ModelSetQuestionOptionType.image
                                    : ModelSetQuestionOptionType.text,
                                optionNumber:
                                    '${(index + 1).toString().alphabeticNumbering()}.',
                                optionImages:
                                    widget.optionList[index].answerImage,
                                optionText: widget.optionList[index].options,
                              ),
                            )
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              );
            },
            separatorBuilder: (context, index) {
              return SizedBox(
                height: 16.h,
              );
            },
            itemCount: widget.optionList.length,
          ),
        if (!widget.hasChild && widget.showSolution)
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              GenericText(
                text: "Correct Answer : ",
                fontSize: 16.sp,
                isBold: true,
                textColor: ColorConstants.successTextColor,
              ),
              SizedBox(
                height: 12.h,
              ),
              getCorrectOption(),
              SizedBox(
                height: 24.h,
              ),
              GenericText(
                text: "Solution : ",
                fontSize: 16.sp,
                isBold: true,
              ),
              SizedBox(
                height: 8.h,
              ),
              if (widget.questionSolution?.description != null)
                Padding(
                  padding: EdgeInsets.only(bottom: 12.h),
                  child: TexText(
                    widget.questionSolution?.solutionLatex ??
                        widget.questionSolution?.description ??
                        "N/A",
                    style: getRegularStyle(fontSize: 14.sp),
                  ),
                ),
              if (widget.questionSolution?.solutionImages != null &&
                  widget.questionSolution!.solutionImages!.isNotEmpty)
                ...(widget.questionSolution!.solutionImages!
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
            ],
          ),
        SizedBox(
          height: 16.h,
        ),
      ],
    );
  }

  String selectedOptioninAlpha() {
    var index = widget.optionList
        .indexWhere((element) => element.id == widget.initialValue);
    return (index < 0) ? "N/A" : (index + 1).toString().alphabeticNumbering();
  }

  _addToBookmark() async {
    try {
      isLoadingBookmark.value = true;

      var response =
          await BookmarkApi().addToBookmark(questionId: widget.questionId);
      if (response.runtimeType != CustomException) {
        isLoadingBookmark.value = false;
        widget.onBookmarekChange?.call(response.data['data']['id']);
      } else {
        throw response;
      }
    } catch (e) {
      isLoadingBookmark.value = false;
    }
  }

  _removeFromBookmark() async {
    try {
      isLoadingBookmark.value = true;

      var response = await BookmarkApi()
          .removeFromBookmark(bookmarkId: widget.bookmarkId!);
      if (response.runtimeType != CustomException) {
        isLoadingBookmark.value = false;
        widget.onBookmarekChange?.call(null);
      } else {
        throw response;
      }
    } catch (e) {
      isLoadingBookmark.value = false;
    }
  }

  Widget getCorrectOption() {
    var option = widget.optionList.firstWhere(
      (element) => element.isCorrect,
    );
    return getOptionWidget(
      (option.answerImage != null && option.answerImage!.isNotEmpty)
          ? ModelSetQuestionOptionType.image
          : ModelSetQuestionOptionType.text,
      optionImages: option.answerImage,
      optionNumber: "",
      optionText: option.options,
    );
  }
}

class QuestionTextWidget extends StatefulWidget {
  const QuestionTextWidget({
    super.key,
    required this.isChild,
    required this.questionText,
  });

  final bool isChild;
  final String questionText;

  @override
  State<QuestionTextWidget> createState() => _QuestionTextWidgetState();
}

class _QuestionTextWidgetState extends State<QuestionTextWidget> {
  bool expandQuestion = false;

  @override
  Widget build(BuildContext context) {
    if (widget.questionText.length > 350) {
      return InkWell(
        splashColor: Colors.transparent,
        onTap: widget.questionText.length > 350
            ? () {
                setState(() {
                  expandQuestion = !expandQuestion;
                });
              }
            : null,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            AnimatedSize(
              duration: Constants.fadeInDurationInMilliseconds,
              child: AnimatedCrossFade(
                firstChild: TexText(
                  widget.questionText,
                  style: widget.isChild
                      ? getRegularStyle(
                          fontSize: 14.sp,
                          color: ColorConstants.greyColor27,
                        )
                      : getBoldStyle(
                          fontSize: 14.sp,
                          color: ColorConstants.greyColor27,
                        ),
                ),
                secondChild: SizedBox(
                    height: 130.sp,
                    child: TexText(
                      widget.questionText,
                      style: widget.isChild
                          ? getRegularStyle(
                              fontSize: 14.sp,
                              color: ColorConstants.greyColor27,
                            )
                          : getBoldStyle(
                              fontSize: 14.sp,
                              color: ColorConstants.greyColor27,
                            ),
                    )),
                crossFadeState: expandQuestion
                    ? CrossFadeState.showFirst
                    : CrossFadeState.showSecond,
                duration: Constants.fadeInDurationInMilliseconds,
              ),
            ),
            Padding(
              padding: EdgeInsets.only(top: 12.h),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  GenericText(
                    text: expandQuestion ? "See less" : "See more",
                    fontSize: 14.sp,
                    textColor: ColorConstants.primaryColor,
                  ),
                  RotatedBox(
                    quarterTurns: expandQuestion ? 45 : 135,
                    child: const Icon(Icons.chevron_left),
                  ),
                ],
              ),
            ),
          ],
        ),
      );
    } else {
      return TexText(
        widget.questionText,
        style: widget.isChild
            ? getRegularStyle(
                fontSize: 14.sp,
                color: ColorConstants.greyColor27,
              )
            : getBoldStyle(
                fontSize: 14.sp,
                color: ColorConstants.greyColor27,
              ),
      );
    }
  }
}

enum ModelSetQuestionOptionType {
  text,
  formula,
  image,
}

class ModelSetOption {
  String id;
  String? options;
  List<String>? answerImage;
  String answerId;
  bool isCorrect;

  ModelSetOption(
      {required this.id,
      this.options,
      required this.answerId,
      this.answerImage,
      required this.isCorrect});
}
