import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/services/cmat_kumat/model/it_training_courses_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ITTrainingCoursesController extends GetxController
    with StateMixin<List<ITTrainingCoursesModelData>> {
  late final SikaaiClient _sikaaiClient;
  var iTTrainingCoursesModel = ITTrainingCoursesModel().obs;
  final String? courseId;
  ITTrainingCoursesController({this.courseId});
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    itCourse(courseId: courseId);
  }

  @override
  void onClose() {
    Get.delete<ITTrainingCoursesController>();
    super.onClose();
  }

  itCourse({String? courseId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.itTrainingCourses.replaceAll(
          'id',
          courseId.toString(),
        ),
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        iTTrainingCoursesModel.value =
            ITTrainingCoursesModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => ITTrainingCoursesModelData.fromJson(e))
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
