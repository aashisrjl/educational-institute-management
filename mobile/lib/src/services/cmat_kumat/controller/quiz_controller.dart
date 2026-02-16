import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/services/cmat_kumat/model/quiz_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class QuizController extends GetxController
    with StateMixin<List<QuizModelData>> {
  late final SikaaiClient _sikaaiClient;
  var quizModel = QuizModel().obs;

  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
  }

  @override
  void onClose() {
    Get.delete<QuizController>();
    super.onClose();
  }

  Future getQuiz({int? subjectId, bool showLoading = true}) async {
    try {
      if (showLoading) {
        change(null, status: RxStatus.loading());
      }
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.quizFromId.replaceAll('id', subjectId.toString()),
      );
      if ((response.statusCode! <= 200 && response.statusCode! < 300)) {
        quizModel.value = QuizModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => QuizModelData.fromJson(e))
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

class QuizApi {
  final _sikaaiClient = SikaaiClient.instance;
  getQuizQuestionAPI({
    int? subjectId,
  }) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.quizFromId.replaceAll('id', subjectId.toString()),
      );
      if ((response.statusCode! <= 200 && response.statusCode! < 300)) {
        // return QuizModel.fromJson(response.data);
      } else {
        throw 'Server Error';
      }
      return response;
    } catch (e) {
      return getCustomException(e);
    }
  }
}
