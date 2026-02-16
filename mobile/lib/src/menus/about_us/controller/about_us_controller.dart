import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/services/connectivity_service.dart';
import 'package:sikai/src/menus/about_us/model/about_us_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/sikaai_client.dart';

class AboutUsController extends GetxController
    with StateMixin<List<AboutUsData>> {
  late final SikaaiClient _sikaaiClient;
  var aboutUsModel = AboutUsModel().obs;
  late final HiveHelper _hiveHelper;

  late final ConnectivityCheckerController _connectivityCheckerController;
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    _hiveHelper = Get.put(HiveHelper.instance);

    _connectivityCheckerController = Get.put(ConnectivityCheckerController());
    // fetchAboutUs();
  }

  @override
  void onClose() {
    Get.delete<AboutUsController>();
    super.onClose();
  }

  fetchAboutUs() async {
    try {
      change(null, status: RxStatus.loading());
      Map<String, dynamic> aboutUsHiveData = await _hiveHelper.readData(
            key: HiveConstants.aboutUsHiveData,
          ) ??
          {};
      bool hasConnectivity =
          await _connectivityCheckerController.checkInternetConnection();
      if (aboutUsHiveData.isNotEmpty && !hasConnectivity) {
        aboutUsModel.value = AboutUsModel.fromJson(aboutUsHiveData);
        var data = List.from(aboutUsHiveData['data'])
            .map((e) => AboutUsData.fromJson(e))
            .toList();
        data.removeWhere((element) => element.subHeading == null);
        change(data, status: RxStatus.success());
      } else {
        var response = await _sikaaiClient.request(
          requestType: RequestType.getWithToken,
          url: Urls.fetchAboutUs,
        );

        if (response.statusCode! >= 200 && response.statusCode! < 300) {
          aboutUsModel.value = AboutUsModel.fromJson(response.data);
          if (response.data['data'] != null &&
              (response.data['data'] as List).isNotEmpty) {
            var data = List.from(response.data['data'])
                .map((e) => AboutUsData.fromJson(e))
                .toList();
            data.removeWhere((element) => element.subHeading == null);
            await _hiveHelper.writeData(
              response.data,
              key: HiveConstants.aboutUsHiveData,
            );

            change(data, status: RxStatus.success());
          } else {
            change(null, status: RxStatus.empty());
          }
          return response;
        } else {
          change(null, status: RxStatus.error());
          throw 'Server Error';
        }
      }
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
