// ignore_for_file: invalid_use_of_protected_member

import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_model.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/src/services/cmat_kumat/model/subject_model.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/image_downloader.dart';
import 'package:sikai/utils/svg_pictures.dart';

isDownloaded(
  int index,
  List<ModelQuestionSetData>? offlineStateModelSet,
  List<Results>? modelSetData,
  List<Map<String, dynamic>> downloadedList,
) {
  try {
    return index <= offlineStateModelSet!.length
        ? ((modelSetData?[index].isDownloaded ?? false) == true)
            ? true
            : isPreviouslyOfflineDownloaded(
                downloadedList,
                offlineStateModelSet[index].code ?? 'N/a',
              )
        : false;
  } catch (e) {
    return false;
  }
}

Future<ModelQuestionSetModel> downloadModelSetImages({
  required ModelQuestionSetModel modelQuestionSetModel,
}) async {
  ModelQuestionSetModel tempQuestionModelSet = modelQuestionSetModel;

  for (var each = 0; each < (tempQuestionModelSet.data?.length ?? 0); each++) {
    for (var eachQuestionSet = 0;
        eachQuestionSet <
            (tempQuestionModelSet.data?[each].subjectQuestionSets?.length ?? 0);
        eachQuestionSet++) {
      for (var eachQuestion = 0;
          eachQuestion <
              (tempQuestionModelSet.data?[each]
                      .subjectQuestionSets?[eachQuestionSet].question?.length ??
                  0);
          eachQuestion++) {
        if (tempQuestionModelSet
                .data?[each]
                .subjectQuestionSets?[eachQuestionSet]
                .question?[eachQuestion]
                .questionImage
                ?.isNotEmpty ??
            false) {
          var downloadedQuestionImage = await DownloadImageApi().downloadImage(
            tempQuestionModelSet
                    .data?[each]
                    .subjectQuestionSets?[eachQuestionSet]
                    .question?[eachQuestion]
                    .questionImage ??
                '',
          );
          tempQuestionModelSet.data?[each].subjectQuestionSets?[eachQuestionSet]
              .question?[eachQuestion].questionImage = downloadedQuestionImage;
        }

        for (var eachOption = 0;
            eachOption <
                (tempQuestionModelSet
                        .data?[each]
                        .subjectQuestionSets?[eachQuestionSet]
                        .question?[eachQuestion]
                        .options
                        ?.length ??
                    0);
            eachOption++) {
          if (tempQuestionModelSet
                  .data?[each]
                  .subjectQuestionSets?[eachQuestionSet]
                  .question?[eachQuestion]
                  .options?[eachOption]
                  .answerImage
                  ?.isNotEmpty ??
              false) {
            var downloadedOption = await DownloadImageApi().downloadImage(
              tempQuestionModelSet
                      .data?[each]
                      .subjectQuestionSets?[eachQuestionSet]
                      .question?[eachQuestion]
                      .options?[eachOption]
                      .answerImage ??
                  '',
            );
            tempQuestionModelSet
                .data?[each]
                .subjectQuestionSets?[eachQuestionSet]
                .question?[eachQuestion]
                .options?[eachOption]
                .answerImage = downloadedOption;
          }
        }
      }
    }
  }
  return tempQuestionModelSet;
}

bool isPreviouslyOfflineDownloaded(
  List<Map<String, dynamic>> data1,
  String data2,
) {
  Map<String, dynamic>? isPreviouslyDownloaded;
  try {
    isPreviouslyDownloaded = data1.firstWhere(
      (element) => element['id'] == data2.toLowerCase(),
    );
  } catch (e) {
    isPreviouslyDownloaded = null;
  }
  return isPreviouslyDownloaded != null;
}

bool isPreviouslyDownloaded(
  List<ModelQuestionSetData>? data1,
  String data2,
) {
  ModelQuestionSetData? isPreviouslyDownloaded;
  try {
    isPreviouslyDownloaded = data1?.firstWhere(
      (element) => element.code.toString().toLowerCase() == data2.toLowerCase(),
    );
  } catch (e) {
    isPreviouslyDownloaded = null;
  }
  return isPreviouslyDownloaded != null;
}

startModelQuestionSet({
  required BuildContext context,
  required List<SubjectData>? subjects,
  required Function()? onPressed,
  required String duration,
}) {
  return showAnimatedDialogBox(
    context,
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        GenericText(
          text: 'Instructions',
          textColor: ColorConstants.primaryColor,
          fontSize: 18.sp,
          hasLineHeight: false,
          isBold: true,
        ),
        SizedBox(
          height: 10.h,
        ),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            CustomSVGPicture.asset(SvgConstants.clockIcon),
            SizedBox(
              width: 10.w,
            ),
            Flexible(
              child: GenericText(
                text: 'This test must be completed in $duration',
                textColor: ColorConstants.primaryColor,
                fontSize: 16.sp,
                maxLines: 3,
                isBold: true,
                hasLineHeight: false,
              ),
            ),
          ],
        ),
        SizedBox(
          height: 16.h,
        ),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: GenericText(
                text: 'Test Section',
                textColor: ColorConstants.primaryColor,
                fontSize: 16.sp,
                isBold: true,
                hasLineHeight: false,
                hasOverflow: true,
              ),
            ),
            Expanded(
              child: Center(
                child: GenericText(
                  text: 'Number of Questions',
                  textColor: ColorConstants.primaryColor,
                  fontSize: 16.sp,
                  isBold: true,
                  hasOverflow: true,
                  hasLineHeight: false,
                ),
              ),
            ),
          ],
        ),
        SizedBox(
          height: 12.h,
        ),
        ListView.separated(
          separatorBuilder: (context, index) {
            return SizedBox(
              height: 12.h,
            );
          },
          padding: EdgeInsets.zero,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemBuilder: (context, index) {
            return Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: GenericText(
                    text: subjects?[index].name ?? 'N/a',
                    textColor: ColorConstants.blackColor,
                    fontSize: 14.sp,
                    isMedium: true,
                    hasOverflow: true,
                    hasLineHeight: false,
                  ),
                ),
                Expanded(
                  child: Center(
                    child: GenericText(
                      text: subjects?[index].totalQuestions.toString() ?? 'N/a',
                      textColor: ColorConstants.blackColor,
                      fontSize: 14.sp,
                      isBold: true,
                      hasLineHeight: false,
                      hasOverflow: true,
                    ),
                  ),
                )
              ],
            );
          },
          itemCount: subjects?.length ?? 0,
        ),
        SizedBox(
          height: 12.h,
        ),
        Row(
          children: [
            Expanded(
              child: GenericText(
                text: 'Total Marks',
                textColor: ColorConstants.primaryColor,
                fontSize: 14.sp,
                isBold: true,
                hasLineHeight: false,
                hasOverflow: true,
              ),
            ),
            Expanded(
              child: Center(
                child: GenericText(
                  text: getTotalNumber(subjects),
                  textColor: ColorConstants.blackColor,
                  fontSize: 14.sp,
                  isBold: true,
                  hasOverflow: true,
                  hasLineHeight: false,
                ),
              ),
            ),
          ],
        ),
      ],
    ),
    cancelText: 'Cancel',
    confirmText: 'Attempt',
    cancelBorderColor: ColorConstants.redButtonColor,
    cancelTextColor: ColorConstants.redTextColor,
    onPressed: () {
      Navigator.pop(context);
      if (onPressed != null) {
        onPressed();
      }
    },
  );
}

String getTotalNumber(List<SubjectData>? value) {
  int totalValue = 0;
  for (SubjectData each in value ?? []) {
    totalValue = totalValue + (each.totalQuestions ?? 0);
  }
  if (totalValue != 0) {
    return totalValue.abs().toString();
  }
  return 'N/a';
}

String getDurationFromInt(int? seconds) {
  var duration = '90 minutes';
  try {
    if (seconds == null) return duration;
    int minutes = seconds ~/ 60.abs();
    if (minutes == 1) {
      duration = '$minutes minute';
    } else {
      duration = '$minutes minutes';
    }
  } catch (e) {
    debugPrint(e.toString());
  }

  return duration;
}
