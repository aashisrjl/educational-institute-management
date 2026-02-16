import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/dummy_data.dart';
import 'package:sikai/src/dashboard/colleges/model/college_model.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/sikaai_client.dart';

class CollegeController extends GetxController with StateMixin<List<Results>> {
  late final SikaaiClient _sikaaiClient;
  var collegeModel = CollegeModel().obs;
  final String facilityCode;
  CollegeController(this.facilityCode);
  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    fetchColleges(facilityCode: facilityCode);
  }

  @override
  void onClose() {
    Get.delete<CollegeController>();
    super.onClose();
  }

  fetchColleges({
    required String facilityCode,
    String? url,
    BuildContext? context,
  }) async {
    assert(
      (context != null && url != null) || (context == null && url == null),
    );
    _fetchCollegesDummyData();
    return;
  }

  _fetchColleges({required String facilityCode, String? url}) async {
    var response = await _sikaaiClient.request(
      requestType: RequestType.getWithToken,
      url: url ?? Urls.collegeAPi.replaceAll('facility_code', facilityCode),
    );
    if (response.statusCode! >= 200 && response.statusCode! < 300) {
      var previousData = url != null ? collegeModel.value.data?.results : [];
      var currentForumData = CollegeModel.fromJson(response.data);
      var currentData = currentForumData.data?.results;
      currentForumData.data?.results = [...?previousData, ...?currentData];
      collegeModel.value = currentForumData;
      if (collegeModel.value.data != null &&
          collegeModel.value.data?.results != null &&
          (collegeModel.value.data?.results as List).isNotEmpty) {
        var data = collegeModel.value.data?.results;
        change(data, status: RxStatus.success());
      } else {
        change(null, status: RxStatus.empty());
      }
      return response;
    } else {
      change(null, status: RxStatus.error());
      throw 'Server Error';
    }
  }

  _fetchCollegesDummyData() {
    var currentFormData = CollegeModel.fromJson(dummyTopCollege);
    change(
      currentFormData.data!.results!,
      status: RxStatus.success(),
    );
  }
}
