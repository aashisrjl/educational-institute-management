// ignore_for_file: invalid_use_of_protected_member

import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/src/advertisement_slider/controller/advertisement_controller.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/custom_carousel_slider.dart';
import 'package:sikai/src/services/cmat_kumat/cmat/screen/cmat_kumat_utils.dart';
import 'package:sikai/src/services/cmat_kumat/cmat/screen/model_set_count_down_screen.dart';
import 'package:sikai/src/services/cmat_kumat/controller/course_controller.dart';
import 'package:sikai/src/services/cmat_kumat/controller/model_set_controller.dart';
import 'package:sikai/src/services/cmat_kumat/controller/model_set_question_controller.dart';
import 'package:sikai/src/services/cmat_kumat/controller/offline_model_set_question_controller.dart';
import 'package:sikai/src/services/cmat_kumat/controller/subject_controller.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_model.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/src/services/cmat_kumat/widget/cmat_kumat_grid.dart';
import 'package:sikai/src/services/cmat_kumat/widget/model_set_tile.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class CmatScreen extends StatefulWidget {
  final int id;
  const CmatScreen({
    super.key,
    required this.id,
  });

  @override
  State<CmatScreen> createState() => _CmatScreenState();
}

class _CmatScreenState extends State<CmatScreen> {
  final ScrollController _controller = ScrollController();

  @override
  void initState() {
    super.initState();
    subjectController =
        Get.put(SubjectController(courseId: widget.id.toString()));
    advertisementController = Get.put(AdvertisementController());
    courseController =
        Get.put(CourseController(courseId: widget.id.toString()));
    modelSetController = Get.put(
      ModelSetController(courseId: widget.id.toString()),
    );
    modelSetQuestionsController = Get.put(ModelSetQuestionsController());
    offlineModelSetQuestionsController =
        Get.put(OfflineModelSetQuestionsController());
    offlineModelSetQuestionsController.getModelQuestionSet(
      HiveKeys.cmatKey,
    );
    _controller.addListener(
      _scrollListener,
    );
    _hiveHelper = Get.put(HiveHelper.instance);
  }

  _scrollListener() async {
    if (_controller.offset >= _controller.position.maxScrollExtent) {
      var nextPagination = modelSetController.modelSetModel.value.data?.next;
      if (nextPagination != null) {
        modelSetController.modelSet(
          url: nextPagination,
          context: context,
        );
      }
    }
  }

  late SubjectController subjectController;
  late AdvertisementController advertisementController;
  late CourseController courseController;
  late ModelSetController modelSetController;
  late ModelSetQuestionsController modelSetQuestionsController;
  late final HiveHelper _hiveHelper;
  late OfflineModelSetQuestionsController offlineModelSetQuestionsController;
  List text = [
    {'Text', 'Text2'},
  ];
  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: () async {
        await subjectController.service(courseId: widget.id.toString());
        await advertisementController.advertisementCMAT();
        await courseController.course(courseId: widget.id.toString());
        await modelSetController.modelSet(courseId: widget.id.toString());
      },
      child: GenericScaffold(
        willPopScope: () async {
          await Get.delete<SubjectController>();
          await Get.delete<CourseController>();
          await Get.delete<AdvertisementController>();
          await Get.delete<ModelSetController>();
          await Get.delete<ModelSetQuestionsController>();
          await Get.delete<OfflineModelSetQuestionsController>();
          return Future.value(true);
        },
        getxController: () async {
          await Get.delete<SubjectController>();
          await Get.delete<CourseController>();
          await Get.delete<AdvertisementController>();
          await Get.delete<ModelSetController>();
          await Get.delete<ModelSetQuestionsController>();
          await Get.delete<OfflineModelSetQuestionsController>();
          if (context.mounted) {
            Navigator.pop(context);
          }
        },
        appBarTitle: 'MOCK TEST',
        child: SingleChildScrollView(
          controller: _controller,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Obx(
                () =>
                    advertisementController.advertisementCMATModel.value.data !=
                                null &&
                            advertisementController
                                .advertisementCMATModel.value.data!.isNotEmpty
                        ? Column(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              CustomCarosuelSlider(
                                customAdvertisements: advertisementController
                                    .advertisementCMATModel.value.data!,
                              ),
                              SizedBox(height: 24.h),
                            ],
                          )
                        : const SizedBox.shrink(),
              ),
              courseController.obx(
                (courseData) {
                  return GenericText(
                    text: courseData?.first.description ?? '',
                    fontSize: 14,
                    textColor: ColorConstants.greyColor45,
                    hasOnTap: true,
                  );
                },
                onLoading: Center(
                  child: LoadingAnimationWidget.loadingAnimation(
                    color: ColorConstants.primaryColor,
                    size: 50.h,
                  ),
                ),
                onEmpty: const EmptyStateWidget(),
                onError: (error) => const ErrorStateWidget(),
              ),
              SizedBox(height: 24.h),
              subjectController.obx(
                (subjectData) {
                  return CmatKumatGrid(
                    subjectData: subjectData,
                  );
                },
                onLoading: Center(
                  child: LoadingAnimationWidget.loadingAnimation(
                    color: ColorConstants.primaryColor,
                    size: 50.h,
                  ),
                ),
                onEmpty: const EmptyStateWidget(),
                onError: (error) => const ErrorStateWidget(),
              ),
              SizedBox(height: 24.h),
              const GenericText(
                text: 'Saral Pathshala Model Set Questions',
                fontSize: 14,
                textColor: ColorConstants.greyColor9,
                isMedium: true,
              ),
              SizedBox(height: 16.h),
              modelSetController.obx(
                (modelSetDataPrimary) {
                  List<Results>? modelSetData = modelSetDataPrimary;
                  List<Map<String, dynamic>> onlineList = [];
                  for (Results each in modelSetData ?? []) {
                    onlineList.add({'id': each.code});
                  }
                  List<Map<String, dynamic>> downloadedList = [];
                  for (Results each in modelSetData ?? []) {
                    downloadedList.add({'id': each.code});
                  }
                  return offlineModelSetQuestionsController.obx(
                    onLoading: Center(
                      child: LoadingAnimationWidget.loadingAnimation(
                        color: ColorConstants.primaryColor,
                        size: 50.h,
                      ),
                    ),
                    onEmpty: ListView.separated(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemBuilder: (context, index) {
                        downloadedList = [];
                        for (Results each in modelSetData ?? []) {
                          downloadedList.add({'id': each.code});
                        }
                        return ModelSetTile(
                          isDownloaded:
                              modelSetData?[index].isDownloaded ?? false,
                          onTrailTap: () async {
                            await showCustomDialog(
                              context,
                              widget: ShowAlertDialogBox(
                                func: () async {
                                  var response =
                                      await modelSetQuestionsController
                                          .getModelQuestionSet(
                                    modelQuestionSetId: modelSetData?[index].id,
                                  );
                                  return response;
                                },
                                secondFunc: () async {
                                  if (modelSetQuestionsController
                                          .modelQuestionSetModel
                                          .value
                                          .data
                                          ?.isNotEmpty ??
                                      false) {
                                    Map<String, dynamic> previousModelSetMap =
                                        await _hiveHelper.readData(
                                              key: HiveConstants.cmatHiveData,
                                            ) ??
                                            {};

                                    var previousModelSetModel =
                                        ModelQuestionSetModel.fromJson(
                                      previousModelSetMap,
                                    );

                                    List<ModelQuestionSetData>
                                        previousModelSet = [];
                                    for (ModelQuestionSetData each
                                        in previousModelSetModel.data ?? []) {
                                      previousModelSet.add(each);
                                    }
                                    ModelQuestionSetData?
                                        isPreviouslyDownloaded;
                                    try {
                                      isPreviouslyDownloaded =
                                          previousModelSet.firstWhere(
                                        (element) =>
                                            element.code
                                                .toString()
                                                .toLowerCase() ==
                                            modelSetQuestionsController
                                                .modelQuestionSetModel
                                                .value
                                                .data!
                                                .first
                                                .code
                                                .toString()
                                                .toLowerCase(),
                                      );
                                    } catch (e) {
                                      isPreviouslyDownloaded = null;
                                    }

                                    if (isPreviouslyDownloaded == null) {
                                      previousModelSet.add(
                                        modelSetQuestionsController
                                            .modelQuestionSetModel
                                            .value
                                            .data!
                                            .first,
                                      );
                                    }

                                    var data = ModelQuestionSetModel(
                                      success: true,
                                      data: previousModelSet,
                                      message: modelSetQuestionsController
                                          .modelQuestionSetModel.value.message,
                                    );

                                    data = await downloadModelSetImages(
                                      modelQuestionSetModel: data,
                                    );

                                    await _hiveHelper.writeData(
                                      data.toJson(),
                                      key: HiveConstants.cmatHiveData,
                                    );
                                    await offlineModelSetQuestionsController
                                        .getModelQuestionSet(HiveKeys.cmatKey);
                                    await modelSetController
                                        .updateModelSetDownloadStatus(
                                      modelSetData?[index].id ?? -1,
                                    );
                                  }
                                },
                                title: 'Downloading',
                              ),
                            );
                          },
                          title: modelSetData?[index].name ?? 'N/a',
                          onTap: () async {
                            startModelQuestionSet(
                              context: context,
                              subjects: subjectController.value,
                              duration: getDurationFromInt(
                                courseController.courseModel.value.data?.first
                                    .courseInfo?.timeLimitInSeconds,
                              ),
                              onPressed: () async {
                                await showCustomDialog(
                                  context,
                                  widget: ShowAlertDialogBox(
                                    func: () async {
                                      var response =
                                          await modelSetQuestionsController
                                              .getModelQuestionSet(
                                        modelQuestionSetId:
                                            modelSetData?[index].id,
                                      );
                                      return response;
                                    },
                                    secondFunc: () async {
                                      if (modelSetQuestionsController
                                              .modelQuestionSetModel
                                              .value
                                              .data
                                              ?.isNotEmpty ??
                                          false) {
                                        navigate(
                                          context,
                                          ModelSetCountDownScreen(
                                            negativeMark: double.tryParse(
                                                  courseController
                                                          .courseModel
                                                          .value
                                                          .data
                                                          ?.first
                                                          .courseInfo
                                                          ?.deductionMark ??
                                                      '0.0',
                                                ) ??
                                                0.0,
                                            duration: courseController
                                                    .courseModel
                                                    .value
                                                    .data
                                                    ?.first
                                                    .courseInfo
                                                    ?.timeLimitInSeconds ??
                                                100,
                                            title: modelSetQuestionsController
                                                    .modelQuestionSetModel
                                                    .value
                                                    .data
                                                    ?.first
                                                    .name ??
                                                'N/a',
                                            modelQuestionSet:
                                                modelSetQuestionsController
                                                    .modelQuestionSetModel
                                                    .value,
                                          ),
                                        );
                                      }
                                    },
                                    title: '',
                                  ),
                                );
                              },
                            );
                          },
                        );
                      },
                      itemCount: modelSetData?.length ?? 0,
                      separatorBuilder: (index, content) {
                        return SizedBox(height: 16.h);
                      },
                    ),
                    onError: (error) => const ErrorStateWidget(),
                    (offlineStateModelSet) => ListView.separated(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemBuilder: (context, index) {
                        return ModelSetTile(
                          isDownloaded: isDownloaded(
                            index,
                            offlineStateModelSet,
                            modelSetData,
                            downloadedList,
                          ),
                          onTrailTap: () async {
                            await showCustomDialog(
                              context,
                              widget: ShowAlertDialogBox(
                                func: () async {
                                  var response =
                                      await modelSetQuestionsController
                                          .getModelQuestionSet(
                                    modelQuestionSetId: modelSetData?[index].id,
                                  );
                                  return response;
                                },
                                secondFunc: () async {
                                  if (modelSetQuestionsController
                                          .modelQuestionSetModel
                                          .value
                                          .data
                                          ?.isNotEmpty ??
                                      false) {
                                    Map<String, dynamic> previousModelSetMap =
                                        await _hiveHelper.readData(
                                              key: HiveConstants.cmatHiveData,
                                            ) ??
                                            {};

                                    var previousModelSetModel =
                                        ModelQuestionSetModel.fromJson(
                                      previousModelSetMap,
                                    );

                                    List<ModelQuestionSetData>
                                        previousModelSet = [];
                                    for (ModelQuestionSetData each
                                        in previousModelSetModel.data ?? []) {
                                      previousModelSet.add(each);
                                    }
                                    ModelQuestionSetData?
                                        isPreviouslyDownloaded;
                                    try {
                                      isPreviouslyDownloaded =
                                          previousModelSet.firstWhere(
                                        (element) =>
                                            element.code
                                                .toString()
                                                .toLowerCase() ==
                                            modelSetQuestionsController
                                                .modelQuestionSetModel
                                                .value
                                                .data!
                                                .first
                                                .code
                                                .toString()
                                                .toLowerCase(),
                                      );
                                    } catch (e) {
                                      isPreviouslyDownloaded = null;
                                    }

                                    if (isPreviouslyDownloaded == null) {
                                      previousModelSet.add(
                                        modelSetQuestionsController
                                            .modelQuestionSetModel
                                            .value
                                            .data!
                                            .first,
                                      );
                                    }

                                    var data = ModelQuestionSetModel(
                                      success: true,
                                      data: previousModelSet,
                                      message: modelSetQuestionsController
                                          .modelQuestionSetModel.value.message,
                                    );
                                    data = await downloadModelSetImages(
                                      modelQuestionSetModel: data,
                                    );
                                    await _hiveHelper.writeData(
                                      data.toJson(),
                                      key: HiveConstants.cmatHiveData,
                                    );
                                    var updateResponse = modelSetController
                                        .updateModelSetDownloadStatus(
                                      modelSetController.modelSetModel.value
                                              .data?.results?[index].id ??
                                          -1,
                                    );
                                    if (updateResponse.runtimeType ==
                                        ModelSetModel) {
                                      ModelSetModel updateModelSetModel =
                                          updateResponse;
                                      modelSetData =
                                          updateModelSetModel.data?.results;
                                      await offlineModelSetQuestionsController
                                          .getModelQuestionSet(
                                        HiveKeys.cmatKey,
                                      );
                                      await modelSetController
                                          .updateModelSetDownloadStatus(
                                        modelSetData?[index].id ?? -1,
                                      );
                                      // setState(() {});
                                    }
                                  }
                                },
                                title: 'Downloading',
                              ),
                            );
                          },
                          title: modelSetData?[index].name ?? 'N/a',
                          onTap: () async {
                            startModelQuestionSet(
                              duration: getDurationFromInt(
                                courseController.courseModel.value.data?.first
                                    .courseInfo?.timeLimitInSeconds,
                              ),
                              context: context,
                              subjects: subjectController.value,
                              onPressed: () async {
                                await showCustomDialog(
                                  context,
                                  widget: ShowAlertDialogBox(
                                    func: () async {
                                      var response =
                                          await modelSetQuestionsController
                                              .getModelQuestionSet(
                                        modelQuestionSetId:
                                            modelSetData?[index].id,
                                      );
                                      return response;
                                    },
                                    secondFunc: () async {
                                      Navigator.pop(context);
                                      if (modelSetQuestionsController
                                              .modelQuestionSetModel
                                              .value
                                              .data
                                              ?.isNotEmpty ??
                                          false) {
                                        navigate(
                                          context,
                                          ModelSetCountDownScreen(
                                            negativeMark: double.tryParse(
                                                  courseController
                                                          .courseModel
                                                          .value
                                                          .data
                                                          ?.first
                                                          .courseInfo
                                                          ?.deductionMark ??
                                                      '0.0',
                                                ) ??
                                                0.0,
                                            duration: courseController
                                                    .courseModel
                                                    .value
                                                    .data
                                                    ?.first
                                                    .courseInfo
                                                    ?.timeLimitInSeconds ??
                                                100,
                                            title: modelSetQuestionsController
                                                    .modelQuestionSetModel
                                                    .value
                                                    .data
                                                    ?.first
                                                    .name ??
                                                'N/a',
                                            modelQuestionSet:
                                                modelSetQuestionsController
                                                    .modelQuestionSetModel
                                                    .value,
                                          ),
                                        );
                                      }
                                    },
                                    title: '',
                                  ),
                                );
                              },
                            );
                          },
                        );
                      },
                      itemCount: modelSetData?.length ?? 0,
                      separatorBuilder: (index, content) {
                        return SizedBox(height: 16.h);
                      },
                    ),
                  );
                },
                onLoading: Center(
                  child: LoadingAnimationWidget.loadingAnimation(
                    color: ColorConstants.primaryColor,
                    size: 50.h,
                  ),
                ),
                onEmpty: const EmptyStateWidget(),
                onError: (error) => const ErrorStateWidget(),
              ),
              SizedBox(
                height: 10.h,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
