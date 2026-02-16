import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/dummy_data.dart';
import 'package:sikai/services/connectivity_service.dart';
import 'package:sikai/src/menus/contact_us/model/contact_us_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ContactusController extends GetxController
    with StateMixin<List<ContactusData>> {
  late final SikaaiClient _sikaaiClient;
  late final HiveHelper _hiveHelper;

  late final ConnectivityCheckerController _connectivityCheckerController;
  var contactusModel = ContactusModel().obs;
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    _hiveHelper = Get.put(HiveHelper.instance);
    _connectivityCheckerController = Get.put(ConnectivityCheckerController());
    // fetchContactUs();
  }

  @override
  void onClose() {
    Get.delete<ContactusController>();
    super.onClose();
  }

  fetchContactUs() async {
    //Getting Dummy Data for contact Us
    _genarateDummyContactUs();
    return;

    //TODO Dynamic Contact Us details
    try {
      change(null, status: RxStatus.loading());
      var contactUsMediaHiveData = await _hiveHelper.readData(
            key: HiveConstants.contactUsHiveData,
          ) ??
          {};
      bool hasConnectivity =
          await _connectivityCheckerController.checkInternetConnection();
      if (contactUsMediaHiveData.isNotEmpty && !hasConnectivity) {
        contactusModel.value = ContactusModel.fromJson(contactUsMediaHiveData);
        var data = List.from(contactUsMediaHiveData['data'])
            .map((e) => ContactusData.fromJson(e))
            .toList();
        change(data, status: RxStatus.success());
      } else {
        var response = await _sikaaiClient.request(
          requestType: RequestType.getWithToken,
          url: Urls.fetchContactUs,
        );
        if (response.statusCode! >= 200 && response.statusCode! < 300) {
          contactusModel.value = ContactusModel.fromJson(response.data);
          if (response.data['data'] != null &&
              (response.data['data'] as List).isNotEmpty) {
            var data = List.from(response.data['data'])
                .map((e) => ContactusData.fromJson(e))
                .toList();
            await _hiveHelper.writeData(
              response.data,
              key: HiveConstants.contactUsHiveData,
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

  _genarateDummyContactUs() {
    var data = List.from(dummyContactUs)
        .map((e) => ContactusData.fromJson(e))
        .toList();
    change(data, status: RxStatus.success());
  }
}
