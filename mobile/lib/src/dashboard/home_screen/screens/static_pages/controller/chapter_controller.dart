import 'package:get/get.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/quiz_chapters_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/chapters_static_data.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class ChapterController extends GetxController
    with StateMixin<List<QuizChaptersDataModel>> {
  var quizChapterModel = QuizChaptersModel().obs;

  @override
  void onClose() {
    Get.delete<ChapterController>();
    super.onClose();
  }

  Future getChapters({required String subjectId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = FakeResponseModel(
        (subjectId.toLowerCase() == 'cva101' ||
                subjectId.toLowerCase() == 'kva201')
            ? staticVerbalChapters
            : subjectId.toLowerCase() == 'cga104'
                ? staticGeneralAwarenssChapters
                : subjectId.toLowerCase() == 'clr103'
                    ? staticLogicalReasoningChapters
                    : (subjectId.toLowerCase() == 'cqa102' ||
                            subjectId.toLowerCase() == 'kqa202')
                        ? staticQuantitativeAnalysisChapters
                        : null,
        200,
      );
      if (response.data != null) {
        if (response.statusCode! <= 200 && response.statusCode! < 300) {
          quizChapterModel.value = QuizChaptersModel.fromJson(response.data);
          if (response.data['data'] != null &&
              (response.data['data'] as List).isNotEmpty) {
            var data = List.from(response.data['data'])
                .map((e) => QuizChaptersDataModel.fromJson(e))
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
      } else {
        change(null, status: RxStatus.empty());
        return response;
      }
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }
}
