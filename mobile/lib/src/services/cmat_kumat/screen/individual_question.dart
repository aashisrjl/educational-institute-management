import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/services/cmat_kumat/controller/model_set_answer_controller.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/src/services/cmat_kumat/widget/individual_question_header.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';

class IndividualQuestion extends StatefulWidget {
  final List<SubjectQuestionSets>? subjectQuestionSets;

  final int subQuestionNumber;
  final int mainQuestionNumber;
  final TabController tabController;
  const IndividualQuestion({
    super.key,
    required this.subjectQuestionSets,
    required this.subQuestionNumber,
    required this.mainQuestionNumber,
    required this.tabController,
  });

  @override
  State<IndividualQuestion> createState() => _IndividualQuestionState();
}

class _IndividualQuestionState extends State<IndividualQuestion> {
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
            Expanded(
              child: GenericButton(
                buttonTitle: 'Previous',
                onPressed: _reverse,
                textColor: ColorConstants.greyColor45,
                borderColor: ColorConstants.greyBorderColor,
                buttonColor: ColorConstants.greyColor100,
              ),
            ),
            SizedBox(
              width: 20.w,
            ),
            Expanded(
              child: GenericButton(
                buttonTitle: 'Next',
                onPressed: _forward,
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
                                  'Direction: ${answerModel![_currentMainQuestionNumber].question![_currentSubQuestionNumber].parent?.parentContent}',
                            ),
                            SizedBox(
                              height: 16.h,
                            ),
                          ],
                        )
                      : const SizedBox.shrink(),
                  GenericText(
                    fontSize: 14.sp,
                    text:
                        '${answerModel![_currentMainQuestionNumber].question!.indexOf(answerModel![_currentMainQuestionNumber].question![_currentSubQuestionNumber]) + 1}. ${answerModel![_currentMainQuestionNumber].question![_currentSubQuestionNumber].questionText!}',
                  ),
                  SizedBox(
                    height: 16.h,
                  ),
                  ListView.separated(
                    shrinkWrap: true,
                    itemBuilder: (context, index) {
                      return DecoratedBox(
                        decoration: BoxDecoration(
                          border:
                              Border.all(color: ColorConstants.greyBorderColor),
                          borderRadius: BorderRadius.circular(6.r),
                        ),
                        child: Row(
                          children: [
                            Radio(
                              activeColor: ColorConstants.primaryColor,
                              materialTapTargetSize:
                                  MaterialTapTargetSize.shrinkWrap,
                              groupValue: _selectedValue,
                              value: answerModel![_currentMainQuestionNumber]
                                  .question![_currentSubQuestionNumber]
                                  .options![index]
                                  .id
                                  .toString(),
                              onChanged: (val) {
                                setState(() {
                                  _selectedValue =
                                      answerModel![_currentMainQuestionNumber]
                                          .question![_currentSubQuestionNumber]
                                          .options![index]
                                          .id
                                          .toString();
                                  answerModel![_currentMainQuestionNumber]
                                          .question![_currentSubQuestionNumber]
                                          .selectedValue =
                                      _selectedValue != null
                                          ? int.tryParse(_selectedValue!)
                                          : null;
                                  modelSetAnswerController.addUpdateAnswers(
                                    answer: answerModel!,
                                  );
                                });
                              },
                            ),
                            Flexible(
                              child: GenericText(
                                // ModelSetQuestionOptionType.text,
                                text: answerModel![_currentMainQuestionNumber]
                                    .question![_currentSubQuestionNumber]
                                    .options![index]
                                    .answerText
                                    .toString(),
                              ),
                            )
                          ],
                        ),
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
}
