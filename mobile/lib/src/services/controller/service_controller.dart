import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/services/connectivity_service.dart';
import 'package:sikai/src/services/model/service_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ServiceController extends GetxController
    with StateMixin<List<ServiceData>> {
  late final SikaaiClient _sikaaiClient;
  var serviceModel = ServiceModel().obs;
  late final HiveHelper _hiveHelper;
  late final ConnectivityCheckerController _connectivityCheckerController;
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    _hiveHelper = Get.put(HiveHelper.instance);
    _connectivityCheckerController = Get.put(ConnectivityCheckerController());
    service();
  }


  service() async {
    try {
      change(null, status: RxStatus.loading());

      var servicesHiveData = await _hiveHelper.readData(
            key: HiveConstants.servicesHiveData,
          ) ??
          {};
      bool hasConnectivity =
          await _connectivityCheckerController.checkInternetConnection();
      if (servicesHiveData.isNotEmpty && !hasConnectivity) {
        serviceModel.value = ServiceModel.fromJson(servicesHiveData);
        var data = List.from(servicesHiveData['data'])
            .map((e) => ServiceData.fromJson(e))
            .toList();

        change(data, status: RxStatus.success());
      } else {
        var response = await _sikaaiClient.request(
          requestType: RequestType.getWithToken,
          url: Urls.fetchService,
        );
        if (response.statusCode! >= 200 && response.statusCode! < 300) {
          serviceModel.value = ServiceModel.fromJson(response.data);
          if (response.data['data'] != null &&
              (response.data['data'] as List).isNotEmpty) {
            var data = List.from(response.data['data'])
                .map((e) => ServiceData.fromJson(e))
                .toList();
            await _hiveHelper.writeData(
              response.data,
              key: HiveConstants.servicesHiveData,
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
