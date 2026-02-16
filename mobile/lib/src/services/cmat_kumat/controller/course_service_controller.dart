import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/services/cmat_kumat/model/course_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class CourseServiceController extends GetxController
    with StateMixin<List<CourseData>> {
  late final SikaaiClient _sikaaiClient;
  var courseModel = CourseModel().obs;
  final int serviceId;
  CourseServiceController({required this.serviceId});
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    course(serviceId: serviceId);
  }

  @override
  void onClose() {
    Get.delete<CourseServiceController>();
    super.onClose();
  }

  course({required int serviceId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.fetchCoursesFromServiceId
            .replaceAll('id', serviceId.toString()),
      );
      if (response.statusCode! <= 200 && response.statusCode! < 300) {
        courseModel.value = CourseModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => CourseData.fromJson(e))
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
