import 'package:get/get.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/passage_comprehension_completion_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/passage_comprehension_static_data.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class PassageController extends GetxController
    with StateMixin<List<PassageComprehensionCompletionDataModel>> {
  var passageComprehensionCompletionModel =
      PassageComprehensionCompletionModel().obs;

  @override
  void onClose() {
    Get.delete<PassageController>();
    super.onClose();
  }

  Future getPassage({int? subjectId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = FakeResponseModel(
        subjectId == 5 ? staticPassageComprehension : staticPassageCompletion,
        200,
      );
      if (response.statusCode! <= 200 && response.statusCode! < 300) {
        passageComprehensionCompletionModel.value =
            PassageComprehensionCompletionModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => PassageComprehensionCompletionDataModel.fromJson(e))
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
