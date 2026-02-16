import 'dart:developer';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_native_html_to_pdf/flutter_native_html_to_pdf.dart';
import 'package:get/get.dart';
import 'package:path_provider/path_provider.dart';
import 'package:sikai/api/exam_api.dart';
import 'package:sikai/common/htmlConstants/admit_card_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/services/notification_service.dart';
import 'package:sikai/services/permission_service.dart';
import 'package:sikai/src/dashboard/exams/model/admit_card_details.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/exams/model/exam_type_enum.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/src/menus/profile/screen/profile_screen.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/show_loading.dart';

class ExamController extends GetxController with StateMixin<List<ExamData>> {
  final RxList<ExamData> exams = RxList();
  final _profileController = Get.find<ProfileController>();
  final ExamApi _examApi = ExamApi();
  final ExamType examType;

  ExamController({required this.examType});

  @override
  onInit() {
    super.onInit();
    getExamsByEducationLevel();
  }

  getExamsByEducationLevel({DateTimeRange? dateRange}) async {
    try {
      change(null, status: RxStatus.loading());
      exams.clear();
      print("The exam type is $examType =====>");
      var response =
          await _examApi.fetchExamByEducationLevel(examType, dateRange);
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        exams.addAll(ExamData.listFromJson(response.data['data']));
        change(exams, status: RxStatus.success());
      }
    } on CustomException catch (e) {
      if (e.message == "No Data to Show") {
        change(null, status: RxStatus.empty());
      } else {
        change(null, status: RxStatus.empty());
      }
      return e;
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }

  cancelExamRequest(
    BuildContext context, {
    required int examRequestId,
  }) async {
    showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        func: () async {
          try {
            var response = await _examApi.cancelExamRequest(
              examRequestId: examRequestId,
            );

            if (response.runtimeType != CustomException) {
              return response;
            } else {
              throw response;
            }
          } on CustomException catch (e) {
            return getCustomException(e.message);
          } catch (e) {
            return getCustomException("Failed to cancel request for the exam");
          }
        },
        secondFunc: () {
          getExamsByEducationLevel();
        },
        title: "",
      ),
    );
  }

  reapplyExam(BuildContext context,
      {required int examId, required int examRequestId}) async {
    if (_profileController.isProfileCompleted(
        profileModel: _profileController.profileModel.value)) {
      showCustomDialog(
        context,
        widget: ShowAlertDialogBox(
          func: () async {
            try {
              var userId = _profileController.profileModel.value.data!.user!;

              var response = await _examApi.reapplyExam(
                  examId: examId, userId: userId, examRequestId: examRequestId);

              if (response.runtimeType != CustomException) {
                return response;
              } else {
                throw response;
              }
            } on CustomException catch (e) {
              return getCustomException(e.message);
            } catch (e) {
              return getCustomException("Failed to apply for the exam");
            }
          },
          secondFunc: () {
            getExamsByEducationLevel();
          },
          title: "",
        ),
      );
    } else {
      showAnimatedDialogBox(
        context,
        child: GenericText(
          text: 'Please complete your profile to apply for the exam.',
          textColor: ColorConstants.greyColor27,
          fontSize: 14.sp,
        ),
        cancelText: 'Cancel',
        confirmText: 'Go to Profile',
        cancelTextColor: ColorConstants.redTextColor,
        onPressed: () {
          Navigator.of(context).pop();
          navigate(
            context,
            const ProfileScreen(),
          );
        },
      );
    }
  }

  applyForExam(
    BuildContext context, {
    required int examId,
  }) async {
    if (_profileController.isProfileCompleted(
        profileModel: _profileController.profileModel.value)) {
      showCustomDialog(
        context,
        widget: ShowAlertDialogBox(
          func: () async {
            try {
              var userId = _profileController.profileModel.value.data!.user!;

              var response = await _examApi.applyForExam(
                examId: examId,
                userId: userId,
              );

              if (response.runtimeType != CustomException) {
                return response;
              } else {
                throw response;
              }
            } on CustomException catch (e) {
              return getCustomException(e.message);
            } catch (e) {
              return getCustomException("Failed to apply for the exam");
            }
          },
          secondFunc: () {
            getExamsByEducationLevel();
          },
          title: "",
        ),
      );
    } else {
      showAnimatedDialogBox(
        context,
        child: GenericText(
          text: 'Please complete your profile to apply for the exam.',
          textColor: ColorConstants.greyColor27,
          fontSize: 14.sp,
        ),
        cancelText: 'Cancel',
        confirmText: 'Go to Profile',
        cancelTextColor: ColorConstants.redTextColor,
        onPressed: () {
          Navigator.of(context).pop();
          navigate(
            context,
            const ProfileScreen(),
          );
        },
      );
    }
  }

  Future<bool> checkPermission() async {
    var permissionHandler = GenericPermissionHandler();
    var hasPermission = await permissionHandler.checkStoragePermission();
    if (!hasPermission) {
      hasPermission = await permissionHandler.requestStorage();
    }

    if (Platform.isAndroid) {
      Directory appDirPath;
      appDirPath = Directory('/storage/emulated/0/Download');
      if (!await appDirPath.exists()) {
        await appDirPath.create();
      }
    }

    return hasPermission;
  }

  fetchAdmitCardDetails(BuildContext context, {required int examId}) {
    showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        func: () async {
          try {
            if (!await checkPermission()) {
              return null;
            }
            var response = await _examApi.fetchAdmitCardDetails(
              examId: examId,
            );

            if (response.runtimeType == CustomException) throw response;

            var admitCardDetails =
                AdmitCardDetails.fromJson(response.data['data']);

            var fileSaved = await saveAdmitCard(admitCardDetails);
            if (fileSaved) {
              return response;
            } else {
              throw "Failed to save file";
            }
          } catch (e) {
            return getCustomException("Failed to download");
          }
        },
        title: "",
        secondFunc: () {
          log("Showing notification");
          NotificationService().showNotification(
            isFromBackground: false,
            title: "Admit Card Downloaded",
            body: "Your admit card has been downloaded succesfully.",
          );
        },
      ),
    );
  }

  Future<bool> saveAdmitCard(AdmitCardDetails admitCardDetails) async {
    try {
      final flutterNativeHtmlToPdfPlugin = FlutterNativeHtmlToPdf();
      var htmlCode = getAdmitCardData(admitCardDetails);

      Directory directory;
      if (Platform.isIOS) {
        directory = await getApplicationDocumentsDirectory();
      } else {
        directory = Directory('/storage/emulated/0/Download');
        if (!await directory.exists()) {
          await directory.create();
        }
      }
      var targetPath = directory.path;
      var targetName =
          "${admitCardDetails.examName}_${DateTime.now().microsecondsSinceEpoch}";

      final generatedPdfFile =
          await flutterNativeHtmlToPdfPlugin.convertHtmlToPdf(
              html: htmlCode,
              targetDirectory: targetPath,
              targetName: targetName);
      if (generatedPdfFile != null) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      return false;
    }
  }
}
