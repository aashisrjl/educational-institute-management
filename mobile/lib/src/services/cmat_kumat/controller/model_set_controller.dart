import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ModelSetController extends GetxController with StateMixin<List<Results>> {
  late final SikaaiClient _sikaaiClient;
  var modelSetModel = ModelSetModel().obs;
  final String? courseId;
  ModelSetController({this.courseId});

  @override
  void onInit() {
    super.onInit();
    _sikaaiClient = Get.put(SikaaiClient.instance);
    modelSet(courseId: courseId);
  }

  @override
  void onClose() {
    Get.delete<ModelSetController>();
    super.onClose();
  }

  updateModelSetDownloadStatus(int id) {
    try {
      change(null, status: RxStatus.loading());
      List<Results> previousList = modelSetModel.value.data?.results ?? [];
      var data = (List.from([...previousList])).map(
        (each) {
          Results e = Results.fromJson(each.toJson());
          return Results(
            code: e.code,
            createdAt: e.createdAt,
            course: e.course,
            id: e.id,
            isActive: e.isActive,
            isDownloaded: id == e.id,
            name: e.name,
            isArchived: e.isArchived,
          );
        },
      ).toList();
      change(data, status: RxStatus.success());

      return ModelSetModel(
        data: modelSetModel.value.data?.copyWith(results: data),
        message: modelSetModel.value.message,
        success: modelSetModel.value.success,
      );
    } catch (e) {
      change(null, status: RxStatus.error());
      return getCustomException(e);
    }
  }

  Future modelSet({
    String? courseId,
    String? url,
    BuildContext? context,
  }) async {
    assert(
      (url != null && context != null) || (url == null && context == null),
    );
    if (url != null && (context != null)) {
      await showCustomDialog(
        context,
        widget: ShowAlertDialogBox(
          func: () async {
            return _modelSet(url: url, courseId: courseId);
          },
          secondFunc: () {},
          title: '',
          isLogin: true,
        ),
      );
    } else {
      try {
        change(null, status: RxStatus.loading());
        return await _modelSet(url: url, courseId: courseId);
      } catch (e) {
        change(null, status: RxStatus.error());
        return getCustomException(e);
      }
    }
  }

  _modelSet({String? courseId, String? url}) async {
    var response = await _sikaaiClient.request(
      requestType: RequestType.getWithToken,
      url: url ??
          Urls.fetchModelSets.replaceAll(
            'id',
            courseId.toString(),
          ),
    );

    if (response.statusCode! >= 200 && response.statusCode! < 300) {
      var previousData = (url != null) ? modelSetModel.value.data?.results : [];
      var currentForumData = ModelSetModel.fromJson(response.data);
      var currentData = currentForumData.data?.results;
      currentForumData.data?.results = [...?previousData, ...?currentData];
      modelSetModel.value = currentForumData;

      if (modelSetModel.value.data != null &&
          modelSetModel.value.data?.results != null &&
          (modelSetModel.value.data?.results as List).isNotEmpty) {
        var data = modelSetModel.value.data?.results;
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
}
