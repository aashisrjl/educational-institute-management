import 'package:get/get.dart';
import 'package:sikai/src/forum/controller/forum_list_controller.dart';
import 'package:sikai/utils/custom_exceptions.dart';

import '../repository/forum_repo.dart';

class AddToDoubtsController extends GetxController with StateMixin {
  final ForumListController _forumListController= Get.find();
  AddToDoubtsController() {
    change(null, status: RxStatus.empty());
  }

  final _forumRepo = ForumRepo();

  addToMyDoubts({required int entityId, required String entityType}) async {
    try {
      change(null, status: RxStatus.loading());

      var response = await _forumRepo.addToMyDoubts(
          entityId: entityId, entityType: entityType);
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        change(null, status: RxStatus.success());
        _forumListController.fetchForumList(refresh: true);

      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
