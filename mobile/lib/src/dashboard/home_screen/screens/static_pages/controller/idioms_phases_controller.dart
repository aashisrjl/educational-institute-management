import 'package:get/get.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/idioms_phrases_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/idioms_phrases_static_data.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class IdiomsPhrasesController extends GetxController
    with StateMixin<List<IdiomsPhrasesModelData>> {
  // late final SikaaiClient _sikaaiClient;
  var idiomsPhrasesModel = IdiomsPhrasesModel().obs;

  @override
  void onClose() {
    Get.delete<IdiomsPhrasesController>();
    super.onClose();
  }

  Future getIdiomsPhrases({int? subjectId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = FakeResponseModel(staticIdiomsPhrasesData, 200);
      if (response.statusCode! <= 200 && response.statusCode! < 300) {
        idiomsPhrasesModel.value = IdiomsPhrasesModel.fromJson(response.data);

        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => IdiomsPhrasesModelData.fromJson(e))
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
