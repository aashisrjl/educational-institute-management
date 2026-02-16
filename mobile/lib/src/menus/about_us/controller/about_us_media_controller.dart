import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/menus/about_us/model/about_us_media.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/sikaai_client.dart';

class AboutUsMediaController extends GetxController
    with StateMixin<List<AboutUsMediaData>> {
  late final SikaaiClient _sikaaiClient;
  late final HiveHelper _hiveHelper;
  var aboutUsMediaModel = AboutUsMediaModel().obs;
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    _hiveHelper = Get.put(HiveHelper.instance);
    // fetchAboutUs();
  }

  @override
  void onClose() {
    Get.delete<AboutUsMediaController>();
    super.onClose();
  }

  fetchAboutUs({bool fullReset = false}) async {
    try {
      change(null, status: RxStatus.loading());

      var aboutUsMediaHiveData = await _hiveHelper.readData(
            key: HiveConstants.aboutUsMediaHiveData,
          ) ??
          {};
      if (aboutUsMediaHiveData.isNotEmpty && !fullReset) {
        aboutUsMediaModel.value =
            AboutUsMediaModel.fromJson(aboutUsMediaHiveData);
        var data = List.from(aboutUsMediaHiveData['data'])
            .map((e) => AboutUsMediaData.fromJson(e))
            .toList();
        change(data, status: RxStatus.success());
      } else {
        var response = await _sikaaiClient.request(
          requestType: RequestType.getWithToken,
          url: Urls.fetchAboutUsMedia,
        );
        if (response.statusCode! >= 200 && response.statusCode! < 300) {
          aboutUsMediaModel.value = AboutUsMediaModel.fromJson(response.data);
          if (response.data['data'] != null &&
              (response.data['data'] as List).isNotEmpty) {
            var data = List.from(response.data['data'])
                .map((e) => AboutUsMediaData.fromJson(e))
                .toList();
            await _hiveHelper.writeData(
              response.data,
              key: HiveConstants.aboutUsMediaHiveData,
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
