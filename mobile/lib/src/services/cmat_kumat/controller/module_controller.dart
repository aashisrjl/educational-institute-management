import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/services/cmat_kumat/model/module_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ModuleController extends GetxController
    with StateMixin<List<ModuleData>> {
  late final SikaaiClient _sikaaiClient;
  var moduleModel = ModuleModel().obs;
  final String? moduleId;
  ModuleController(this.moduleId);

  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    service(moduleId: moduleId);
  }

  @override
  void onClose() {
    Get.delete<ModuleController>();
    super.onClose();
  }

  service({String? moduleId}) async {
    try {
      change(null, status: RxStatus.loading());
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: '${Urls.fetchSubject}${moduleId != null ? ('/$moduleId') : ''}',
      );
      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        moduleModel.value = ModuleModel.fromJson(response.data);
        if (response.data['data'] != null &&
            (response.data['data'] as List).isNotEmpty) {
          var data = List.from(response.data['data'])
              .map((e) => ModuleData.fromJson(e))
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
