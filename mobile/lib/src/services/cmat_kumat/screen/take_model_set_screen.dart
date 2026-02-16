import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/html_parser.dart';
import 'package:sikai/extension/numeric_extension.dart';
import 'package:sikai/src/services/cmat_kumat/controller/model_set_answer_controller.dart';
import 'package:sikai/src/services/cmat_kumat/controller/timer_controller.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/src/services/cmat_kumat/screen/model_question_set_score.dart';
import 'package:sikai/src/services/cmat_kumat/widget/individual_question_header.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';

class TakeModelSetScreen extends StatefulWidget {
  final List<SubjectQuestionSets>? subjectQuestionSets;
  final double negativeMarks;
  final int subQuestionNumber;
  final int mainQuestionNumber;
  final TabController tabController;
  final bool isDownloaded;
  const TakeModelSetScreen({
    super.key,
    required this.subjectQuestionSets,
    required this.subQuestionNumber,
    required this.mainQuestionNumber,
    required this.tabController,
    this.isDownloaded = false,
    required this.negativeMarks,
  });

  @override
  State<TakeModelSetScreen> createState() => _TakeModelSetScreenState();
}

class _TakeModelSetScreenState extends State<TakeModelSetScreen> {
  int _currentMainQuestionNumber = 0;
  int _currentSubQuestionNumber = 0;
  late ModelSetAnswerController modelSetAnswerController;
  List<SubjectQuestionSets>? answerModel;

  String? _selectedValue;
  @override
  void initState() {
    super.initState();
    answerModel = widget.subjectQuestionSets;
    modelSetAnswerController = Get.put(ModelSetAnswerController());
    _currentSubQuestionNumber = widget.subQuestionNumber;
    _currentMainQuestionNumber = widget.mainQuestionNumber;
    if (modelSetAnswerController.subjectAnswerModel.isNotEmpty) {
      _selectedValue = modelSetAnswerController
          .subjectAnswerModel[_currentMainQuestionNumber]
          .question?[_currentSubQuestionNumber]
          .selectedValue
          .toString();
    }
  }

  void toggleChange(String value) {
    _selectedValue = value;
    answerModel![_currentMainQuestionNumber]
            .question![_currentSubQuestionNumber]
            .selectedValue =
        _selectedValue != null ? int.tryParse(_selectedValue!) : null;
    modelSetAnswerController.addUpdateAnswers(
      answer: answerModel!,
    );
    setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      bottomNavigationBar: Padding(
        padding: EdgeInsets.only(
          bottom: 44.h,
          right: 20.w,
          left: 20.w,
        ),
        child: Row(
          children: [
            hasAroundType(
              mainIndex: _currentMainQuestionNumber,
              subIndex: _currentSubQuestionNumber,
              answerModel: answerModel,
              isPrevious: true,
            )
                ? Expanded(
                    child: GenericButton(
                      buttonTitle: 'Previous',
                      onPressed: _reverse,
                      textColor: ColorConstants.greyColor45,
                      borderColor: ColorConstants.greyBorderColor,
                      buttonColor: ColorConstants.greyColor100,
                    ),
                  )
                : const SizedBox.shrink(),
            // hasAroundType(
            //           mainIndex: _currentMainQuestionNumber,
            //           subIndex: _currentSubQuestionNumber,
            //           answerModel: answerModel,
            //           isPrevious: false,
            //         ) &&
            //         hasAroundType(
            //           mainIndex: _currentMainQuestionNumber,
            //           subIndex: _currentSubQuestionNumber,
            //           answerModel: answerModel,
            //           isPrevious: true,
            //         )
            //     ? SizedBox(
            //         width: 10.w,
            //       )
            //     : const SizedBox.shrink(),
            SizedBox(
              width: 10.w,
            ),
            hasAroundType(
              mainIndex: _currentMainQuestionNumber,
              subIndex: _currentSubQuestionNumber,
              answerModel: answerModel,
              isPrevious: false,
            )
                ? Expanded(
                    child: GenericButton(
                      buttonTitle: 'Next',
                      onPressed: _forward,
                      borderColor: ColorConstants.primaryColor,
                      buttonColor: ColorConstants.primaryColor,
                    ),
                  )
                : Expanded(
                    child: GenericButton(
                      buttonTitle: 'Submit',
                      onPressed: () {
                        var totalAnswers = 0;
                        for (SubjectQuestionSets each
                            in modelSetAnswerController.subjectAnswerModel) {
                          for (Question eachQuestion in each.question ?? []) {
                            if (eachQuestion.selectedValue != null) {
                              totalAnswers++;
                            }
                          }
                        }
                        var data = modelSetAnswerController.subjectAnswerModel;
                        showAnimatedDialogBox(
                          context,
                          barrierDismissable: false,
                          child: PopScope(
                            canPop: false,
                            child: Column(
                              children: [
                                GenericText(
                                  text:
                                      'You have answered $totalAnswers questions out of 100. Are you sure you want to submit?',
                                  fontSize: 14,
                                  isMedium: true,
                                ),
                              ],
                            ),
                          ),
                          onPressed: () {
                            Get.delete<TimerController>();
                            Get.delete<ModelSetAnswerController>();
                            Navigator.pop(context);
                            // navigateReplacement(
                            //   context,
                            //   ModelQuestionSetScoreScreen(
                            //     questionModel: data ?? [],
                            //   ),
                            // );
                            Navigator.pop(context);
                            navigateReplacement(
                              context,
                              ModelQuestionSetScoreScreen(
                                negativeMark: widget.negativeMarks,
                                questionModel: data,
                              ),
                            );
                          },
                          confirmText: 'Submit',
                        );
                      },
                      borderColor: ColorConstants.primaryColor,
                      buttonColor: ColorConstants.primaryColor,
                    ),
                  ),
          ],
        ),
      ),
      appBar: AppBar(
        titleSpacing: 0,
        title: const GenericText(
          text: 'Model Set Questions',
          isMedium: true,
          fontSize: 16,
          textColor: ColorConstants.whiteColor,
        ),
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            IndividualQuestionHeader(
              title: widget
                  .subjectQuestionSets![_currentMainQuestionNumber].name
                  .toString(),
            ),
            SizedBox(
              height: 16.h,
            ),
            Padding(
              padding: EdgeInsets.symmetric(horizontal: 22.w),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  answerModel![_currentMainQuestionNumber]
                              .question![_currentSubQuestionNumber]
                              .parent
                              ?.parentContent !=
                          null
                      ? Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            GenericText(
                              textColor: ColorConstants.primaryColor,
                              fontSize: 14.sp,
                              text:
                                  'Direction: ${answerModel![_currentMainQuestionNumber].question![_currentSubQuestionNumber].parent?.parentContent}'
                                      .removeHtml,
                            ),
                            SizedBox(
                              height: 16.h,
                            ),
                          ],
                        )
                      : const SizedBox.shrink(),
                  getDyanmicQuestionWidget(
                    mainId: _currentMainQuestionNumber,
                    subId: _currentSubQuestionNumber,
                  ),
                  SizedBox(
                    height: 16.h,
                  ),
                  ListView.separated(
                    shrinkWrap: true,
                    itemBuilder: (context, index) {
                      return Row(
                        children: [
                          Padding(
                            padding: EdgeInsets.only(right: 5.0.w),
                            child: GenericText(
                              text:
                                  '${(index + 1).toString().alphabeticNumbering()}.',
                              hasLineHeight: false,
                              isSemiBold: true,
                            ),
                          ),
                          Expanded(
                            child: GestureDetector(
                              onTap: () {
                                toggleChange(
                                  answerModel![_currentMainQuestionNumber]
                                      .question![_currentSubQuestionNumber]
                                      .options![index]
                                      .id
                                      .toString(),
                                );
                              },
                              child: DecoratedBox(
                                decoration: BoxDecoration(
                                  border: Border.all(
                                    color: ColorConstants.greyBorderColor,
                                  ),
                                  borderRadius: BorderRadius.circular(6.r),
                                ),
                                child: Row(
                                  children: [
                                    Radio(
                                      activeColor: ColorConstants.primaryColor,
                                      materialTapTargetSize:
                                          MaterialTapTargetSize.shrinkWrap,
                                      groupValue: _selectedValue,
                                      value: answerModel![
                                              _currentMainQuestionNumber]
                                          .question![_currentSubQuestionNumber]
                                          .options![index]
                                          .id
                                          .toString(),
                                      onChanged: (val) {
                                        toggleChange(
                                          answerModel![
                                                  _currentMainQuestionNumber]
                                              .question![
                                                  _currentSubQuestionNumber]
                                              .options![index]
                                              .id
                                              .toString(),
                                        );
                                      },
                                    ),
                                    getDynamicOptionWidget(
                                      mainId: _currentMainQuestionNumber,
                                      subId: _currentSubQuestionNumber,
                                      index: index,
                                    ),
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
                    itemCount: answerModel![_currentMainQuestionNumber]
                        .question![_currentSubQuestionNumber]
                        .options!
                        .length,
                  ),
                ],
              ),
            ),
            SizedBox(
              height: 16.h,
            ),
          ],
        ),
      ),
    );
  }

  _forward() {
    if (_currentSubQuestionNumber <
        answerModel![_currentMainQuestionNumber].question!.length - 1) {
      _currentSubQuestionNumber++;
    } else {
      if (_currentMainQuestionNumber < answerModel!.length - 1) {
        _currentSubQuestionNumber = 0;
        _currentMainQuestionNumber++;
        widget.tabController.animateTo(_currentMainQuestionNumber);
      }
    }

    _selectedValue = modelSetAnswerController
        .subjectAnswerModel[_currentMainQuestionNumber]
        .question?[_currentSubQuestionNumber]
        .selectedValue
        .toString();
    setState(() {});
  }

  _reverse() {
    if (_currentSubQuestionNumber > 0) {
      _currentSubQuestionNumber--;
    } else {
      if (_currentMainQuestionNumber > 0) {
        _currentSubQuestionNumber =
            answerModel![_currentMainQuestionNumber].question!.length - 1;
        _currentMainQuestionNumber--;
        widget.tabController.animateTo(_currentMainQuestionNumber);
      }
    }
    _selectedValue = modelSetAnswerController
        .subjectAnswerModel[_currentMainQuestionNumber]
        .question?[_currentSubQuestionNumber]
        .selectedValue
        .toString();
    setState(() {});
  }

  Widget getDyanmicQuestionWidget({required int mainId, required int subId}) {
    bool isImage = answerModel![mainId].question?[subId].questionImage != null;
    switch (isImage) {
      case true:
        if (widget.isDownloaded) {
          return Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Flexible(
                child: HtmlWidget(
                  '<b>${answerModel![mainId].question!.indexOf(answerModel![mainId].question![subId]) + 1}. </b>${answerModel![mainId].question![subId].questionText!}',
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
              ),
              Image.file(
                File(
                  answerModel![mainId].question![subId].questionImage ?? '',
                ),
                width: 350.h,
                fit: BoxFit.fill,
                errorBuilder: (context, url, error) => const GenericText(
                  text: 'Something went  wrong',
                ),
              ),
            ],
          );
        } else {
          return GenericNetwrokImage(
            width: 350.h,
            fit: BoxFit.fill,
            imageUrl: answerModel![mainId].question![subId].questionImage ?? '',
          );
        }
      default:
        return Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            GenericText(
              text:
                  '${answerModel![mainId].question!.indexOf(answerModel![mainId].question![subId]) + 1}. ',
              fontSize: 14.sp,
              isBold: true,
            ),
            Expanded(
              child: HtmlWidget(
                answerModel![mainId].question![subId].questionText!,
                textStyle: getRegularStyle(
                  fontSize: 14.sp,
                ),
                onLoadingBuilder: (context, element, loadingProgress) => Center(
                  child: LoadingAnimationWidget.loadingAnimation(
                    color: ColorConstants.primaryColor,
                    size: 50.h,
                  ),
                ),
              ),
            ),
          ],
        );
    }
  }

  Widget getDynamicOptionWidget({
    required int mainId,
    required int subId,
    required int index,
  }) {
    bool isImage =
        (answerModel![mainId].question?[subId].options?[index].answerImage !=
                null) &&
            (answerModel![mainId]
                    .question?[subId]
                    .options?[index]
                    .answerImage
                    ?.isNotEmpty ??
                false);

    switch (isImage) {
      case true:
        if (widget.isDownloaded) {
          return Flexible(
            child: Padding(
              padding: EdgeInsets.only(
                top: 10.h,
                bottom: 10.h,
                right: 10.h,
              ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  HtmlWidget(
                    answerModel![mainId]
                            .question![subId]
                            .options![index]
                            .answerText ??
                        'N/a',
                    textStyle: getRegularStyle(),
                    onLoadingBuilder: (context, element, loadingProgress) =>
                        Center(
                      child: LoadingAnimationWidget.loadingAnimation(
                        color: ColorConstants.primaryColor,
                        size: 50.h,
                      ),
                    ),
                  ),
                  Image.file(
                    File(
                      answerModel![mainId]
                              .question![subId]
                              .options![index]
                              .answerImage ??
                          '',
                    ),
                    fit: BoxFit.fill,
                    errorBuilder: (context, url, error) => const GenericText(
                      text: 'Something went  wrong',
                    ),
                  ),
                ],
              ),
            ),
          );
        } else {
          return Flexible(
            child: Padding(
              padding: EdgeInsets.only(
                top: 10.h,
                bottom: 10.h,
                right: 10.h,
              ),
              child: GenericNetwrokImage(
                fit: BoxFit.fill,
                imageUrl: answerModel![mainId]
                        .question![subId]
                        .options![index]
                        .answerImage ??
                    '',
              ),
            ),
          );
        }
      default:
        return Flexible(
          child: HtmlWidget(
            // ModelSetQuestionOptionType.text,
            answerModel![mainId]
                .question![subId]
                .options![index]
                .answerText
                .toString(),
            textStyle: getRegularStyle(),
            onLoadingBuilder: (context, element, loadingProgress) => Center(
              child: LoadingAnimationWidget.loadingAnimation(
                color: ColorConstants.primaryColor,
                size: 50.h,
              ),
            ),
          ),
        );
    }
  }
}

bool hasAroundType({
  required int mainIndex,
  required int subIndex,
  required List<SubjectQuestionSets>? answerModel,
  bool isPrevious = true,
}) {
  if (isPrevious) {
    if (subIndex != 0 && answerModel![mainIndex].question!.length > subIndex) {
      return true;
    }
    if (mainIndex != 0 && answerModel!.length > mainIndex) {
      return true;
    }
  } else {
    if (mainIndex == answerModel!.length - 1) {
      if (subIndex < answerModel[mainIndex].question!.length - 1) {
        return true;
      }
      return false;
    } else {
      return true;
    }
  }

  return false;
}
