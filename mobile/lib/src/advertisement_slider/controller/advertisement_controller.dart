import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/advertisement_slider/model/advertisement_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class AdvertisementController extends GetxController {
  late final SikaaiClient _sikaaiClient;
  var advertisementModel = AdvertisementModel().obs;
  var advertisementCMATModel = AdvertisementModel().obs;

  var advertisementKUMATModel = AdvertisementModel().obs;
  var advertisementITModel = AdvertisementModel().obs;
  var advertisementAbroadModel = AdvertisementModel().obs;
  var advertisementCareerModel = AdvertisementModel().obs;
  var advertisementCmatKuumatModel = AdvertisementModel().obs;
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    advertisementDashboard();
    advertisementCMAT();
    advertisementKUMAT();
    advertisementIT();
    advertisementAbroad();
    advertisementCareer();
    advertisementcmatkuumat();
  }

  advertisementDashboard() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.getAdvertisement}dashboard',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          advertisementModel.value = AdvertisementModel.fromJson(response.data);
        }
      }

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  advertisementcmatkuumat() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.getAdvertisement}cmatkuumat',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          advertisementCmatKuumatModel.value =
              AdvertisementModel.fromJson(response.data);
        }
      }

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  advertisementCMAT() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.getAdvertisement}cmat',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          advertisementCMATModel.value =
              AdvertisementModel.fromJson(response.data);
        }
      }

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  advertisementKUMAT() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.getAdvertisement}kuumat',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          advertisementKUMATModel.value =
              AdvertisementModel.fromJson(response.data);
        }
      }

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  advertisementIT() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.getAdvertisement}it',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          advertisementITModel.value =
              AdvertisementModel.fromJson(response.data);
        }
      }

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  advertisementAbroad() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.getAdvertisement}abroadstudies',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          advertisementAbroadModel.value =
              AdvertisementModel.fromJson(response.data);
        }
      }

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }

  advertisementCareer() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.getAdvertisement}counselling',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data != null) {
          advertisementCareerModel.value =
              AdvertisementModel.fromJson(response.data);
        }
      }

      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
