import 'package:get/get.dart';
import 'package:sikai/src/forum/controller/forum_list_controller.dart';
import 'package:sikai/utils/custom_exceptions.dart';

import '../repository/forum_repo.dart';

class EditForumController extends GetxController with StateMixin {
  final ForumListController _forumListController = Get.find();

  EditForumController() {
    change(null, status: RxStatus.empty());
  }

  final _forumRepo = ForumRepo();

  updateForum(
      {required int forumId,
      required String questionText,
      String? image,
      String? imageName}) async {
    try {
      change(null, status: RxStatus.loading());

      var response = await _forumRepo.updateForum(
        forumId: forumId,
        image: image,
        imageName: imageName,
        questionText: questionText,
      );
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        change(null, status: RxStatus.success());

        Future.delayed(const Duration(seconds: 2)).then(
          (value) {
            change(null, status: RxStatus.empty());
            _forumListController.fetchForumList(refresh: true);
          },
        );
      }
    } catch (e) {
      Future.delayed(const Duration(seconds: 3)).then(
        (value) => change(null, status: RxStatus.empty()),
      );
      return getCustomException(e);
    }
  }
}
