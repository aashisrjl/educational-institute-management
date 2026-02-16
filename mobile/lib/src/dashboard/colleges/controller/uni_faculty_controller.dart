import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/dummy_data.dart';
import 'package:sikai/src/dashboard/colleges/model/univesity_faculty_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class UniFacultyController extends GetxController
    with StateMixin<List<UniversitiyFacultyModelData>> {
  late final SikaaiClient _sikaaiClient;
  var universityFacultyModel = UniversitiyFacultyModel().obs;

  UniFacultyController();
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    // fetchUniversityFaculty();
    _fetchDummyData();
  }

  @override
  void onClose() {
    Get.delete<UniFacultyController>();
    super.onClose();
  }

  fetchUniversityFaculty() async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.universityFacultyApi,
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        universityFacultyModel.value =
            UniversitiyFacultyModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => UniversitiyFacultyModelData.fromJson(e))
              .toList();
          data.sort(
            (a, b) => (a.sequenceNumber != null && b.sequenceNumber != null)
                ? a.sequenceNumber!.compareTo(b.sequenceNumber!)
                : 0,
          );
          for (UniversitiyFacultyModelData each in data) {
            if (each.faculty != null) {
              each.faculty!.sort(
                (a, b) => (a.sequenceNumber != null && b.sequenceNumber != null)
                    ? a.sequenceNumber!.compareTo(b.sequenceNumber!)
                    : 0,
              );
            }
          }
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

  _fetchDummyData() {
    universityFacultyModel.value =
        UniversitiyFacultyModel.fromJson(dummyCollegeData);
    var data = List.from(dummyCollegeData["data"])
        .map((e) => UniversitiyFacultyModelData.fromJson(e))
        .toList();
    change(data, status: RxStatus.success());
  }
}
