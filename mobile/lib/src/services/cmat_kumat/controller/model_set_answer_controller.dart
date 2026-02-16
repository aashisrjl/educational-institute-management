import 'package:get/get.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class ModelSetAnswerController extends GetxController
    with StateMixin<List<SubjectQuestionSets>> {
  final subjectAnswerModel = <SubjectQuestionSets>[].obs;
  @override
  void onClose() {
    Get.delete<ModelSetAnswerController>();
    super.onClose();
  }

  @override
  void onInit() {
    super.onInit();

    addUpdateAnswers(answer: []);
  }

  addUpdateAnswers({required List<SubjectQuestionSets> answer}) async {
    try {
      subjectAnswerModel.value = answer;
      change(subjectAnswerModel, status: RxStatus.success());
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
