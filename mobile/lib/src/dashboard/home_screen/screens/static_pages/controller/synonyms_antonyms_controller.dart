import 'package:get/get.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/synonyms_antonyms_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/synonyms_and_antonyms_static_data.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class SynonymsAntonymsController extends GetxController
    with StateMixin<List<SynonymsAntonymsModelData>> {
  var synonymsAntonymsModel = SynonymsAntonymsModel().obs;

  @override
  void onClose() {
    Get.delete<SynonymsAntonymsController>();
    super.onClose();
  }

  Future getSynonymsAntonyms({int? subjectId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = FakeResponseModel(staticSynonymsAntonymsData, 200);
      if (response.statusCode! <= 200 && response.statusCode! < 300) {
        synonymsAntonymsModel.value =
            SynonymsAntonymsModel.fromJson(response.data);

        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => SynonymsAntonymsModelData.fromJson(e))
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
}
