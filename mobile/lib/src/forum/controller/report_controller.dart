import 'package:get/get.dart';
import 'package:sikai/utils/custom_exceptions.dart';

import '../repository/forum_repo.dart';

class ReportController extends GetxController with StateMixin {
  ReportController() {
    change(null, status: RxStatus.empty());
  }

  final _forumRepo = ForumRepo();

  reportForum(
      {required int entityId,
      required String entityType,
      required String reportType}) async {
    try {
      change(null, status: RxStatus.loading());

      var response = await _forumRepo.reportForum(
        reportType: reportType,
        entityId: entityId,
        entityType: entityType,
      );
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        change(null, status: RxStatus.success());
      }
    } catch (e) {
      change(null, status: RxStatus.error(e.toString()));
      return getCustomException(e);
    }
  }
}
