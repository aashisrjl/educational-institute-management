// ignore_for_file: invalid_use_of_protected_member

import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/src/services/cmat_kumat/cmat/screen/model_set_count_down_screen.dart';
import 'package:sikai/src/services/cmat_kumat/controller/offline_model_set_question_controller.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/src/services/cmat_kumat/model/subject_model.dart';
import 'package:sikai/src/services/cmat_kumat/widget/model_set_tile.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class DownloadedKumatScreen extends StatefulWidget {
  const DownloadedKumatScreen({super.key});

  @override
  State<DownloadedKumatScreen> createState() => _DownloadedKumatScreenState();
}

class _DownloadedKumatScreenState extends State<DownloadedKumatScreen> {
  @override
  void initState() {
    super.initState();

    offlineModelSetQuestionsController =
        Get.put(OfflineModelSetQuestionsController());
    offlineModelSetQuestionsController.getModelQuestionSet(
      HiveKeys.kumatKey,
    );
  }

  late OfflineModelSetQuestionsController offlineModelSetQuestionsController;

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      willPopScope: () async {
        await Get.delete<OfflineModelSetQuestionsController>();
        return Future.value(true);
      },
      getxController: () async {
        await Get.delete<OfflineModelSetQuestionsController>();
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      appBarTitle: 'KUMAT',
      child: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const GenericText(
              text: 'Saral Pathshala Model Set Questions',
              fontSize: 14,
              textColor: ColorConstants.greyColor9,
              isMedium: true,
            ),
            SizedBox(height: 16.h),
            offlineModelSetQuestionsController.obx(
              onLoading: Center(
                child: LoadingAnimationWidget.loadingAnimation(
                  color: ColorConstants.primaryColor,
                  size: 50.h,
                ),
              ),
              onEmpty: const EmptyStateWidget(),
              onError: (error) => const ErrorStateWidget(),
              (offlineStateModelSet) => ListView.separated(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemBuilder: (context, index) {
                  return ModelSetTile(
                    isDownloaded: isPreviouslyDownloaded(
                      offlineStateModelSet,
                      offlineStateModelSet?[index].code ?? 'N/a',
                    ),
                    onTrailTap: null,
                    title: offlineStateModelSet?[index].name ?? 'N/a',
                    onTap: () async {
                      if (offlineStateModelSet?.isNotEmpty ?? false) {
                        navigate(
                          context,
                          ModelSetCountDownScreen(
                            negativeMark: 0.0,
                            duration: 5400,
                            title: offlineStateModelSet?[index].name ?? 'N/a',
                            modelQuestionSet: offlineModelSetQuestionsController
                                .modelQuestionSetModel.value,
                            isDownloaded: true,
                          ),
                        );
                      }
                    },
                  );
                },
                itemCount: offlineStateModelSet?.length ?? 0,
                separatorBuilder: (index, content) {
                  return SizedBox(height: 16.h);
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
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
  required String? duration,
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
          isBold: true,
        ),
        Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            CustomSVGPicture.asset(SvgConstants.clockIcon),
            SizedBox(
              width: 10.w,
            ),
            Flexible(
              child: GenericText(
                text: 'This test must be completed in $duration minutes',
                textColor: ColorConstants.primaryColor,
                fontSize: 16.sp,
                maxLines: 3,
                isBold: true,
              ),
            ),
          ],
        ),
        SizedBox(
          height: 19.h,
        ),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                GenericText(
                  text: 'Test Section',
                  textColor: ColorConstants.primaryColor,
                  fontSize: 16.sp,
                  isSemiBold: true,
                  hasOverflow: true,
                ),
                SizedBox(
                  height: 4.h,
                ),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: subjects!
                      .map(
                        (e) => Padding(
                          padding: EdgeInsets.symmetric(vertical: 6.h),
                          child: GenericText(
                            text: e.name ?? 'N/a',
                            textColor: ColorConstants.blackColor,
                            fontSize: 14.sp,
                            isMedium: true,
                            hasOverflow: true,
                          ),
                        ),
                      )
                      .toList(),
                ),
                SizedBox(
                  height: 4.h,
                ),
                GenericText(
                  text: 'Total Marks',
                  textColor: ColorConstants.primaryColor,
                  fontSize: 14.sp,
                  isBold: true,
                  hasOverflow: true,
                ),
              ],
            ),
            Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                GenericText(
                  text: 'Number of Questions',
                  textColor: ColorConstants.primaryColor,
                  fontSize: 16.sp,
                  isSemiBold: true,
                  hasOverflow: true,
                ),
                SizedBox(
                  height: 4.h,
                ),
                Column(
                  children: subjects
                      .map(
                        (e) => Padding(
                          padding: EdgeInsets.symmetric(vertical: 6.h),
                          child: GenericText(
                            text: e.totalQuestions.toString(),
                            textColor: ColorConstants.blackColor,
                            fontSize: 14.sp,
                            isBold: true,
                            hasOverflow: true,
                          ),
                        ),
                      )
                      .toList(),
                ),
                SizedBox(
                  height: 4.h,
                ),
                GenericText(
                  text: getTotalNumber(subjects),
                  textColor: ColorConstants.blackColor,
                  fontSize: 14.sp,
                  isBold: true,
                  hasOverflow: true,
                ),
              ],
            ),
          ],
        ),
        SizedBox(
          height: 19.h,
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
