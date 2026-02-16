// ignore_for_file: avoid_dynamic_calls, prefer_typing_uninitialized_variables

import 'package:get/get.dart';
import 'package:sikai/api/general_api/education_level.dart';
import 'package:sikai/api/update_profile_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/model/education_level_model.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/services/connectivity_service.dart';
import 'package:sikai/src/auth/login/controller/login_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/menus/profile/model/profile_model.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/sikaai_client.dart';

import '../../../../utils/logout_helper.dart';

class ProfileController extends GetxController
    with StateMixin<List<EducationLevelData>> {
  late final SikaaiClient _sikaaiClient;
  var profileModel = ProfileModel().obs;
  var isLoading = false.obs;

  late final HiveHelper _hiveHelper;
  late final ConnectivityCheckerController _connectivityCheckerController;
  RxList<EducationLevelData> educationLevels = RxList();

  ProfileController();

  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    _hiveHelper = Get.put(HiveHelper.instance);
    _connectivityCheckerController = Get.put(ConnectivityCheckerController());
    getEducationLevels();
  }

  getEducationLevels() async {
    try {
      change(null, status: RxStatus.loading());
      var response = await EducationLevelApi().getEducationLevel();
      if (response.runtimeType != CustomException) {
        educationLevels.addAll(List.from(response.data['data'])
            .map((e) => EducationLevelData.fromJson(e))
            .toList());
        change(educationLevels, status: RxStatus.success());
      } else {
        change(
          null,
          status: RxStatus.empty(),
        );
      }
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }

  Future profile() async {
    try {
      bool hasConnectivity =
          await _connectivityCheckerController.checkInternetConnection();
      var profileHiveData =
          await _hiveHelper.readData(key: HiveConstants.profileHiveData);

      FakeResponseModel fakeResponseModel = FakeResponseModel(
        profileHiveData,
        200,
      );
      var response;
      if (hasConnectivity || (profileHiveData?.isEmpty ?? true)) {
        response = await _sikaaiClient.request(
          requestType: RequestType.getWithToken,
          url: Urls.fetchProfile,
        );
      } else {
        response = fakeResponseModel;
      }

      if (response.statusCode == 200 && response.statusCode < 300) {
        if (response.data != null) {
          profileModel.value = ProfileModel.fromJson(
            response.data,
          );
          await _hiveHelper.writeData(
            response.data as Map<String, dynamic>,
            key: HiveConstants.profileHiveData,
          );
        } else {
          isLoading.value = false;
        }
      } else {
        isLoading.value = false;
      }
      return response;
    } catch (ex) {
      isLoading.value = false;
      return getCustomException(ex);
    }
  }

  updateProfile(
    BuildContext context, {
    String? firstName,
    String? middleName,
    String? lastName,
    String? profileImage,
    String? phone,
    String? gender,
    String? address,
    String? dob,
    String? educationLevel,
    String? userEducation,
    String? previousInstitute,
  }) async {
    await showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        func: () async {
          var response = await UpdateProfileApi().updateProfileApi(
              firstName: firstName,
              middleName: middleName,
              lastName: lastName,
              address: address,
              dob: dob,
              educationLevel: educationLevel,
              userEducation: userEducation,
              gender: gender,
              phone: phone,
              profileImage: profileImage,
              previousInstitute: previousInstitute);
          if (response.runtimeType != CustomException) {
            profileModel.value = ProfileModel.fromJson(response.data);
            await _hiveHelper.writeData(
              response.data as Map<String, dynamic>,
              key: HiveConstants.profileHiveData,
            );
          }
          return response;
        },
        secondFunc: () async {
          await profile();

          if (context.mounted) {
            showAnimatedDialogBox(
              context,
              hasDefaultActionButtons: false,
              child: AnimatedDialogBox(
                isSuccess: true,
                title: 'Success',
                children: [
                  Center(
                    child: GenericText(
                      text:
                          'Your profile information has been successfully updated.',
                      textColor: ColorConstants.greyColor27,
                      fontSize: 14.sp,
                      textAlign: TextAlign.center,
                    ),
                  ),
                  SizedBox(height: 16.h),
                  Row(
                    children: [
                      const Spacer(),
                      Expanded(
                        child: GenericButton(
                          buttonTitle: 'Okay',
                          buttonHeight: 40.h,
                          fontSize: 16.sp,
                          onPressed: () {
                            Navigator.pop(
                              context,
                            );
                            Navigator.pop(
                              context,
                            );
                          },
                        ),
                      ),
                      const Spacer(),
                    ],
                  ),
                ],
              ),
            );
          }
        },
        isLogin: true,
        title: '',
      ),
    );
  }

  bool isProfileCompleted({required ProfileModel profileModel}) {
    bool isNotCompleted = true;
    var address = profileModel.data?.address;
    var email = profileModel.data?.email;
    var fullName = profileModel.data?.fullName;
    var phoneNUmber = profileModel.data?.phoneNumber;
    var profilePicture = profileModel.data?.profilePicture;
    var dob = profileModel.data?.dob;
    var educationLevel = profileModel.data?.educationLevel.toString();

    if ([
      address,
      email,
      fullName,
      phoneNUmber,
      profilePicture,
      dob,
      educationLevel
    ].any((element) => element == null || element.isEmpty)) {
      isNotCompleted = false;
    }
    return isNotCompleted;
  }

  double profileProgress({required ProfileModel profileModel}) {
    double emplyeValue = 0;
    var address = profileModel.data?.address;
    var email = profileModel.data?.email;
    var fullName = profileModel.data?.fullName;
    var phoneNUmber = profileModel.data?.phoneNumber;
    var profilePicture = profileModel.data?.profilePicture;
    var dob = profileModel.data?.dob;
    var educationLevel = profileModel.data?.educationLevel.toString();

    var profileDataList = [
      address,
      email,
      fullName,
      phoneNUmber,
      profilePicture,
      educationLevel,
      dob,
    ];
    for (var each in profileDataList) {
      if (each == null || each.isEmpty) {
        emplyeValue++;
      }
    }
    return 1 - (emplyeValue / profileDataList.length);
  }

  deleteProfile(BuildContext context) async {
    await showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        isLogin: true,
        func: () async {
          await LogoutHelper().unsubscribeTopics();
          var response = await UpdateProfileApi().deleteProfile();
          if (response.runtimeType != CustomException) {}
          return response;
        },
        secondFunc: () async {
          if (context.mounted) {
            showAnimatedDialogBox(
              context,
              hasDefaultActionButtons: false,
              child: AnimatedDialogBox(
                isSuccess: false,
                title: 'Account Deleted',
                children: [
                  Center(
                    child: GenericText(
                      text: 'Your account has been successfully deleted.',
                      textColor: ColorConstants.greyColor27,
                      fontSize: 14.sp,
                      textAlign: TextAlign.center,
                    ),
                  ),
                  SizedBox(height: 16.h),
                  Row(
                    children: [
                      const Spacer(),
                      Expanded(
                        child: GenericButton(
                          buttonTitle: 'Okay',
                          buttonHeight: 40.h,
                          fontSize: 16.sp,
                          onPressed: () {
                            Navigator.pop(
                              context,
                            );
                            showCustomDialog(
                              context,
                              widget: ShowAlertDialogBox(
                                  func: () async {
                                    return await LogoutHelper().logout(context);
                                  },
                                  title: ""),
                            );
                          },
                        ),
                      ),
                      const Spacer(),
                    ],
                  ),
                ],
              ),
            );
          }
        },
        title: '',
      ),
    );
  }
}
