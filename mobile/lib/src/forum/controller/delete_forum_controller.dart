import 'package:get/get.dart';
import 'package:sikai/src/forum/controller/forum_list_controller.dart';
import 'package:sikai/utils/custom_exceptions.dart';

import '../repository/forum_repo.dart';

class DeleteForumController extends GetxController with StateMixin {
  final ForumListController _forumListController = Get.find();

  DeleteForumController() {
    change(null, status: RxStatus.empty());
  }

  final _forumRepo = ForumRepo();

  deleteForum(
      {required int forumId}) async {
    try {
      change(null, status: RxStatus.loading());

      var response = await _forumRepo.deleteForum(
       forumId: forumId
      );
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        change(null, status: RxStatus.success());
        _forumListController.fetchForumList(refresh: true);

        Future.delayed(const Duration(seconds: 2)).then((value) =>  change(null, status: RxStatus.empty()),);
      }
    } catch (e) {
      Future.delayed(const Duration(seconds: 3)).then((value) =>  change(null, status: RxStatus.empty()),);
      return getCustomException(e);
    }
  }
}
