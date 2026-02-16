import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ModelSetQuestionsController extends GetxController
    with StateMixin<List<ModelQuestionSetData>> {
  late final SikaaiClient _sikaaiClient;
  var modelQuestionSetModel = ModelQuestionSetModel().obs;

  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
  }

  @override
  void onClose() {
    Get.delete<ModelSetQuestionsController>();
    super.onClose();
  }

  Future getModelQuestionSet({int? modelQuestionSetId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.fetchModelQuestionSetFromId
            .replaceAll('id', modelQuestionSetId.toString()),
      );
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
