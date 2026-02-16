import 'package:get/get.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/vocabulary_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/vocabulary_static_data.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class VocabularyController extends GetxController
    with StateMixin<List<VocabularyModelData>> {
  var vocabularyModel = VocabularyModel().obs;

  @override
  void onClose() {
    Get.delete<VocabularyController>();
    super.onClose();
  }

  Future getVocabulary({
    int? subjectId,
  }) async {
    try {
      change(null, status: RxStatus.loading());
      var response = FakeResponseModel(staticVocabularyData, 200);
      if (response.statusCode! <= 200 && response.statusCode! < 300) {
        vocabularyModel.value = VocabularyModel.fromJson(response.data);

        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => VocabularyModelData.fromJson(e))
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
