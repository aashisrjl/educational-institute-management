import 'package:flutter/material.dart';
import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/extension/numeric_extension.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_text.dart';

class AnimatedAnswerContainer extends StatefulWidget {
  const AnimatedAnswerContainer({
    super.key,
    required this.title,
    required this.answer,
    this.questionNumber,
    required this.selectedAnswer,
    this.solution,
    this.solutionImage,
    this.question,
    this.questionImage,
    required this.mainQuestion,
    required this.mainQuestionImage,
    required this.options,
  });
  final String? questionNumber;
  final String? answer;
  final String? selectedAnswer;
  final String? title;
  final String? solution;
  final String? solutionImage;
  final String? question;
  final String? questionImage;
  final String? mainQuestion;
  final String? mainQuestionImage;
  final List<Options>? options;
  @override
  State<AnimatedAnswerContainer> createState() =>
      _AnimatedAnswerContainerState();
}

bool isHTML(String str) {
  RegExp htmlRegExp = RegExp('<[^>]*>', multiLine: true, caseSensitive: false);
  return htmlRegExp.hasMatch(str);
}

Widget getDynamicOptionWidget({
  required Options option,
  required bool iscorrect,
}) {
  bool isImage =
      option.answerImage != null && (option.answerImage?.isNotEmpty ?? false);
  Widget currentWidget = const SizedBox.shrink();
  switch (isImage) {
    case true:
      currentWidget = Padding(
        padding: EdgeInsets.only(
          top: 10.h,
          bottom: 10.h,
          right: 10.h,
        ),
        child: GenericNetwrokImage(
          fit: BoxFit.fill,
          imageUrl: option.answerImage ?? '',
        ),
      );
      break;
    default:
      currentWidget = HtmlWidget(
        // ModelSetQuestionOptionType.text,
        option.answerText.toString(),
        textStyle: getRegularStyle(),
        onLoadingBuilder: (context, element, loadingProgress) => Center(
          child: LoadingAnimationWidget.loadingAnimation(
            color: ColorConstants.primaryColor,
            size: 50.h,
          ),
        ),
      );
      break;
  }
  currentWidget = Padding(
    padding: EdgeInsets.symmetric(
      horizontal: 5.w,
    ),
    child: Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(vertical: 10.h, horizontal: 15.w),
      decoration: BoxDecoration(
        border: Border.all(
          color: iscorrect
              ? ColorConstants.greenTextColorShade2
              : ColorConstants.redTextColorShade2,
        ),
        borderRadius: BorderRadius.circular(6.r),
      ),
      child: currentWidget,
    ),
  );
  return currentWidget;
}

class _AnimatedAnswerContainerState extends State<AnimatedAnswerContainer> {
  @override
  Widget build(BuildContext context) {
    return InkWell(
      borderRadius: BorderRadius.circular(8.r),
      onTap: () {
        showAnimatedDialogBox(
          context,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              DecoratedBox(
                decoration: BoxDecoration(
                  color: ColorConstants.primaryColor,
                  borderRadius: BorderRadius.only(
                    topRight: Radius.circular(8.r),
                    topLeft: Radius.circular(8.r),
                  ),
                ),
                child: Row(
                  children: [
                    // SizedBox(
                    //   width: 5.w,
                    // ),
                    // GenericText(
                    //   text: 'Answer',
                    //   textColor: ColorConstants.whiteColor,
                    //   fontSize: 14.sp,
                    //   hasLineHeight: false,
                    //   isSemiBold: true,
                    // ),
                    const Spacer(),
                    IconButton(
                      onPressed: () {
                        Navigator.pop(context);
                      },
                      icon: const Icon(
                        Icons.close,
                        color: ColorConstants.redTextColor,
                      ),
                    ),
                  ],
                ),
              ),
              const Divider(),
              Padding(
                padding: EdgeInsets.symmetric(horizontal: 10.0.r),
                child: ConstrainedBox(
                  constraints: BoxConstraints(
                    maxHeight: MediaQuery.of(context).size.height * .75,
                  ),
                  child: Theme(
                    data: ThemeData(
                      highlightColor: ColorConstants.primaryColor80,
                    ),
                    child: Scrollbar(
                      thumbVisibility: true,
                      radius: Radius.circular(6.73.r),
                      child: SingleChildScrollView(
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                SizedBox(
                                  height: 8.h,
                                ),
                                Column(
                                  mainAxisSize: MainAxisSize.min,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Visibility(
                                      visible: widget.mainQuestion != null,
                                      child: Flexible(
                                        child: isHTML(
                                          widget.mainQuestion.toString(),
                                        )
                                            ? HtmlWidget(
                                                widget.mainQuestion?.trim() ??
                                                    'N/a',
                                                textStyle: getRegularStyle(
                                                  fontSize: 14.sp,
                                                  color:
                                                      ColorConstants.blackColor,
                                                ),
                                                onLoadingBuilder: (
                                                  context,
                                                  element,
                                                  loadingProgress,
                                                ) =>
                                                    Center(
                                                  child: LoadingAnimationWidget
                                                      .loadingAnimation(
                                                    color: ColorConstants
                                                        .primaryColor,
                                                    size: 50.h,
                                                  ),
                                                ),
                                              )
                                            : GenericText(
                                                text: widget.mainQuestion
                                                    .toString(),
                                                fontSize: 14.sp,
                                                hasOnTap: true,
                                                textColor:
                                                    ColorConstants.blackColor,
                                              ),
                                      ),
                                    ),
                                    Row(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Visibility(
                                          visible:
                                              widget.questionNumber != null,
                                          child: GenericText(
                                            text: '${widget.questionNumber}. ',
                                            isSemiBold: true,
                                            fontSize: 14.sp,
                                            textColor:
                                                ColorConstants.blackColor,
                                          ),
                                        ),
                                        Flexible(
                                          child: HtmlWidget(
                                            widget.question?.trim() ?? 'N/a',
                                            textStyle: getRegularStyle(
                                              fontSize: 14.sp,
                                              color: ColorConstants.blackColor,
                                            ),
                                            onLoadingBuilder: (
                                              context,
                                              element,
                                              loadingProgress,
                                            ) =>
                                                Center(
                                              child: LoadingAnimationWidget
                                                  .loadingAnimation(
                                                color:
                                                    ColorConstants.primaryColor,
                                                size: 50.h,
                                              ),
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
                                Visibility(
                                  visible: widget.questionImage != null,
                                  child: Column(
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      Image.network(
                                        widget.questionImage
                                                .toString()
                                                .contains('http')
                                            ? widget.questionImage ?? 'N/a'
                                            : Urls.frontEndImageApi.replaceAll(
                                                'image',
                                                widget.questionImage.toString(),
                                              ),
                                        errorBuilder:
                                            (context, error, stackTrace) =>
                                                const GenericText(
                                          text: 'Something went wrong',
                                          hasLineHeight: false,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                ListView.separated(
                                  itemBuilder: (context, index) {
                                    return Row(
                                      children: [
                                        GenericText(
                                          text:
                                              '${(index + 1).toString().alphabeticNumbering()} .',
                                          isSemiBold: true,
                                          fontSize: 14.sp,
                                        ),
                                        Flexible(
                                          child: getDynamicOptionWidget(
                                            option: widget.options![index],
                                            iscorrect: (index + 1)
                                                    .toString()
                                                    .alphabeticNumbering() ==
                                                widget.answer,
                                          ),
                                        )
                                      ],
                                    );
                                  },
                                  separatorBuilder: (context, index) {
                                    return SizedBox(
                                      height: 10.h,
                                    );
                                  },
                                  itemCount: widget.options?.length ?? 0,
                                  shrinkWrap: true,
                                  padding: EdgeInsets.zero,
                                  physics: const NeverScrollableScrollPhysics(),
                                ),
                                SizedBox(
                                  height: 10.h,
                                ),
                                const Divider(),
                                RichText(
                                  text: TextSpan(
                                    children: [
                                      TextSpan(
                                        text: 'Answer: ',
                                        style: getSemiBoldStyle(
                                          fontSize: 14.sp,
                                          color: ColorConstants.blackColor,
                                          hasLineHeight: false,
                                        ),
                                      ),
                                      TextSpan(
                                        text:
                                            'The correct answer is ${widget.answer}',
                                        style: getRegularStyle(
                                          fontSize: 14.sp,
                                          color: ColorConstants.blackColor,
                                          hasLineHeight: false,
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                SizedBox(
                                  height: 8.h,
                                ),
                                Visibility(
                                  visible: widget.solution != null,
                                  child: Column(
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      HtmlWidget(
                                        '<b>Solution: </b> ${widget.solution}',
                                        textStyle: getRegularStyle(
                                          fontSize: 14.sp,
                                        ),
                                        onLoadingBuilder: (
                                          context,
                                          element,
                                          loadingProgress,
                                        ) =>
                                            Center(
                                          child: LoadingAnimationWidget
                                              .loadingAnimation(
                                            color: ColorConstants.primaryColor,
                                            size: 50.h,
                                          ),
                                        ),
                                      ),
                                      SizedBox(
                                        height: 8.h,
                                      ),
                                    ],
                                  ),
                                ),
                                Visibility(
                                  visible: widget.solutionImage != null,
                                  child: Image.network(
                                    Urls.frontEndImageApi.replaceAll(
                                      'image',
                                      widget.solutionImage.toString(),
                                    ),
                                    errorBuilder:
                                        (context, error, stackTrace) =>
                                            const GenericText(
                                      text: 'Something went wrong',
                                      hasLineHeight: false,
                                    ),
                                  ),
                                )
                              ],
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ),
          cancelText: 'Close',
          cancelTextColor: ColorConstants.redTextColor,
          contentPadding: EdgeInsets.zero,
          hasOutlinePadding: false,
          onPressed: () async {},
        );
      },
      child: Container(
        padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 11.h),
        decoration: BoxDecoration(
          color: isAnswerCorrect()
              ? widget.answer.toString().toLowerCase() != 'unselected answer'
                  ? null
                  : ColorConstants.quizIncorrectContainerColor
              : ColorConstants.quizIncorrectContainerColor,
          border: Border.all(
            color: isAnswerCorrect()
                ? widget.answer.toString().toLowerCase() != 'unselected answer'
                    ? ColorConstants.greyBorderColor
                    : ColorConstants.redBorderColor
                : ColorConstants.redBorderColor,
            width: 2.r,
          ),
          borderRadius: BorderRadius.circular(
            8.r,
          ),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                GenericText(
                  text: '${widget.questionNumber}. ${widget.title}',
                  fontSize: 14.sp,
                  textColor: isAnswerCorrect()
                      ? widget.answer.toString().toLowerCase() !=
                              'unselected answer'
                          ? ColorConstants.greyColor45
                          : ColorConstants.redTextColorShade2
                      : ColorConstants.redTextColorShade2,
                  hasLineHeight: false,
                ),
                const Spacer(),
                CircleAvatar(
                  radius: 9.r,
                  backgroundColor: isAnswerCorrect()
                      ? widget.answer.toString().toLowerCase() !=
                              'unselected answer'
                          ? ColorConstants.greenTextColorShade2
                          : ColorConstants.redTextColorShade2
                      : ColorConstants.redTextColorShade2,
                  child: Icon(
                    isAnswerCorrect()
                        ? widget.answer.toString().toLowerCase() !=
                                'unselected answer'
                            ? Icons.check
                            : Icons.close
                        : Icons.close,
                    color: ColorConstants.whiteColor,
                    size: 16.r,
                  ),
                ),
                SizedBox(
                  width: 16.39.w,
                ),
              ],
            ),
            // FadeTransition(
            //   opacity: _animation!,
            //   child: ValueListenableBuilder(
            //     valueListenable: isExpanded,
            //     builder: (context, value, child) {
            //       return AnimatedSize(
            //         alignment: Alignment.centerLeft,
            //         duration: const Duration(milliseconds: 300),
            //         curve: Curves.fastOutSlowIn,
            //         child: Container(
            //           child: !value
            //               ? null
            //               : Column(
            //                   crossAxisAlignment: CrossAxisAlignment.start,
            //                   children: [
            //                     SizedBox(
            //                       height: 8.h,
            //                     ),
            //                     Visibility(
            //                       visible: widget.question != null,
            //                       child: Column(
            //                         mainAxisSize: MainAxisSize.min,
            //                         children: [
            //                           GenericText(
            //                             text:
            //                                 (widget.question?.trim() ?? 'N/a'),
            //                             fontSize: 14.sp,
            //                             textColor: isAnswerCorrect()
            //                                 ? widget.answer
            //                                             .toString()
            //                                             .toLowerCase() !=
            //                                         'unselected answer'
            //                                     ? ColorConstants
            //                                         .greenTextColorShade2
            //                                     : ColorConstants
            //                                         .redTextColorShade2
            //                                 : ColorConstants.redTextColorShade2,
            //                             hasOnTap: true,
            //                             maxLines: 3,
            //                           ),
            //                           SizedBox(
            //                             height: 8.h,
            //                           ),
            //                         ],
            //                       ),
            //                     ),
            //                     Visibility(
            //                       visible: widget.solutionImage != null,
            //                       child: Column(
            //                         mainAxisSize: MainAxisSize.min,
            //                         children: [
            //                           Image.network(
            //                             widget.questionImage
            //                                     .toString()
            //                                     .contains('http')
            //                                 ? widget.questionImage ?? 'N/a'
            //                                 : Urls.frontEndImageApi.replaceAll(
            //                                     'image',
            //                                     widget.questionImage.toString(),
            //                                   ),
            //                             errorBuilder:
            //                                 (context, error, stackTrace) =>
            //                                     const GenericText(
            //                               text: 'Something went wrong',
            //                               hasLineHeight: false,
            //                             ),
            //                           ),
            //                         ],
            //                       ),
            //                     ),
            //                     RichText(
            //                       text: TextSpan(
            //                         children: [
            //                           TextSpan(
            //                             text: 'Answer: ',
            //                             style: getSemiBoldStyle(
            //                               fontSize: 14.sp,
            //                               color: ColorConstants.blackColor,
            //                               hasLineHeight: false,
            //                             ),
            //                           ),
            //                           TextSpan(
            //                             text:
            //                                 'The correct answer is ${widget.answer}',
            //                             style: getRegularStyle(
            //                               fontSize: 14.sp,
            //                               color: ColorConstants.blackColor,
            //                               hasLineHeight: false,
            //                             ),
            //                           ),
            //                         ],
            //                       ),
            //                     ),
            //                     SizedBox(
            //                       height: 8.h,
            //                     ),
            //                     Visibility(
            //                       visible: widget.solution != null,
            //                       child: Column(
            //                         mainAxisSize: MainAxisSize.min,
            //                         children: [
            //                           HtmlWidget(
            //                             '<b>Solution: </b> ${widget.solution}',
            //                             textStyle: getRegularStyle(
            //                               fontSize: 14.sp,
            //                             ),
            //                           ),
            //                           SizedBox(
            //                             height: 8.h,
            //                           ),
            //                         ],
            //                       ),
            //                     ),
            //                     Visibility(
            //                       visible: widget.solutionImage != null,
            //                       child: Image.network(
            //                         Urls.frontEndImageApi.replaceAll(
            //                           'image',
            //                           widget.solutionImage.toString(),
            //                         ),
            //                         errorBuilder:
            //                             (context, error, stackTrace) =>
            //                                 const GenericText(
            //                           text: 'Something went wrong',
            //                           hasLineHeight: false,
            //                         ),
            //                       ),
            //                     )
            //                   ],
            //                 ),
            //         ),
            //       );
            //     },
            //   ),
            // )
          ],
        ),
      ),
    );
  }

  bool isAnswerCorrect() {
    return widget.selectedAnswer.toString().trim() ==
        widget.answer.toString().trim();
  }
}
