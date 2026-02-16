import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/services/cmat_kumat/model/subject_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class SubjectController extends GetxController
    with StateMixin<List<SubjectData>> {
  late final SikaaiClient _sikaaiClient;
  var subjectModel = SubjectModel().obs;
  final String courseId;
  SubjectController({required this.courseId});

  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    service(courseId: courseId);
  }

  @override
  void onClose() {
    Get.delete<SubjectController>();
    super.onClose();
  }

  service({required String courseId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.fetchSubjectFromCourseId.replaceAll('id', courseId),
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        subjectModel.value = SubjectModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => SubjectData.fromJson(e))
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
