import 'package:get/get.dart';
import 'package:sikai/common/hive_constants.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/hive_helper.dart';

class OfflineModelSetQuestionsController extends GetxController
    with StateMixin<List<ModelQuestionSetData>> {
  late final HiveHelper _hiveHelper;
  var modelQuestionSetModel = ModelQuestionSetModel().obs;

  @override
  void onInit() {
    super.onInit();
    _hiveHelper = Get.put(HiveHelper.instance);
  }

  @override
  void onClose() {
    Get.delete<OfflineModelSetQuestionsController>();
    super.onClose();
  }

  String _getHiveKeys(HiveKeys requestType) {
    switch (requestType) {
      case HiveKeys.cmatKey:
        return HiveConstants.cmatHiveData;
      case HiveKeys.kumatKey:
        return HiveConstants.kumatHiveData;
      default:
        return '';
    }
  }

  Future getModelQuestionSet(HiveKeys hiveKeys) async {
    try {
      change(null, status: RxStatus.loading());
      String hiveKey = _getHiveKeys(hiveKeys);
      var fakeResponse = await _hiveHelper.readData(key: hiveKey);
      FakeResponseModel response = FakeResponseModel(fakeResponse, 200);
      if (response.statusCode! <= 200 && response.statusCode! < 300) {
        modelQuestionSetModel.value =
            ModelQuestionSetModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => ModelQuestionSetData.fromJson(e))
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
