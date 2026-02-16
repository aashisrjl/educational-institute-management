import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/dummy_data.dart';
import 'package:sikai/services/connectivity_service.dart';
import 'package:sikai/src/menus/contact_us/model/map_location_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/sikaai_client.dart';

class MapLocationController extends GetxController
    with StateMixin<List<MapLocationData>> {
  late final SikaaiClient _sikaaiClient;

  late final HiveHelper _hiveHelper;

  late final ConnectivityCheckerController _connectivityCheckerController;
  var mapLocationModel = MapLocationModel().obs;
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    _hiveHelper = Get.put(HiveHelper.instance);
    _connectivityCheckerController = Get.put(ConnectivityCheckerController());
    fetchMapLocation();
  }

  @override
  void onClose() {
    Get.delete<MapLocationController>();
    super.onClose();
  }

  fetchMapLocation() async {
    //Dummy Map Data
    _generateDummyMapData();
    return;

    //TODO Dynamic Map Location
    try {
      change(null, status: RxStatus.loading());
      var contactUsMapHiveData = await _hiveHelper.readData(
            key: HiveConstants.contactUsMapHiveData,
          ) ??
          {};
      bool hasConnectivity =
          await _connectivityCheckerController.checkInternetConnection();

      if (contactUsMapHiveData.isNotEmpty && !hasConnectivity) {
        mapLocationModel.value =
            MapLocationModel.fromJson(contactUsMapHiveData);
        var data = List.from(contactUsMapHiveData['data'])
            .map((e) => MapLocationData.fromJson(e))
            .toList();
        change(data, status: RxStatus.success());
      } else {
        var response = await _sikaaiClient.request(
          requestType: RequestType.getWithToken,
          url: Urls.fetchMapLocation,
        );
        if (response.statusCode! >= 200 && response.statusCode! < 300) {
          mapLocationModel.value = MapLocationModel.fromJson(response.data);
          if (response.data['data'] != null &&
              (response.data['data'] as List).isNotEmpty) {
            var data = List.from(response.data['data'])
                .map((e) => MapLocationData.fromJson(e))
                .toList();
            await _hiveHelper.writeData(
              response.data,
              key: HiveConstants.contactUsMapHiveData,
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

  _generateDummyMapData() {
    var data = List.from(dummyMapData)
        .map((e) => MapLocationData.fromJson(e))
        .toList();
    change(data, status: RxStatus.success());
  }
}
