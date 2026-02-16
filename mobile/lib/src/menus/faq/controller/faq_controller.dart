import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/dummy_data.dart';
import 'package:sikai/src/menus/faq/model/faq_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class FaqController extends GetxController with StateMixin<List<FaqData>> {
  late final SikaaiClient _sikaaiClient;
  var faqModel = FaqModel().obs;
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    faq();
  }

  @override
  void onClose() {
    Get.delete<FaqController>();
    super.onClose();
  }

  faq() async {
    //TODO
    //Remove during production
    //Populating with Dummy Data
    _generateDummyData();
    return;

    try {
      change(null, status: RxStatus.loading());
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.fetchFaq,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        faqModel.value = FaqModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => FaqData.fromJson(e))
              .toList();
          change(data, status: RxStatus.success());
        } else {
          change(null, status: RxStatus.empty());
        }
        return response;
      } else {
        change(null, status: RxStatus.error());
        throw 'Server Error';
      }
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }

  //TODO Only For testing in local mode
  _generateDummyData() {
    Future.delayed(const Duration(milliseconds: 500));
    var data = List.from(dummyFaqs).map((e) => FaqData.fromJson(e)).toList();
    change(data, status: RxStatus.success());
  }
}
