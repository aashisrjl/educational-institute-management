import 'package:get/get.dart';
import 'package:sikai/extension/getx_extension.dart';
import 'package:sikai/src/forum/controller/forum_list_controller.dart';
import 'package:sikai/utils/custom_exceptions.dart';

import '../repository/forum_repo.dart';
import 'forum_comment_controller.dart';

class WriteCommentOfForumController extends GetxController
    with StateMixin<bool?> {
  final _forumRepo = ForumRepo();

  final ForumListController _forumListController =
      Get.findOrPut(ForumListController());
  final ForumCommentController _forumCommentListController =
      Get.findOrPut(ForumCommentController());

  WriteCommentOfForumController() : super() {
    change(null, status: RxStatus.empty());
  }

  writeCommentOfAForum({
    required int forumId,
    String? replyComment,
    String? image,
    required int createdBy,
    int? parent,
    bool? isPinnedComment,
    String? imageName,
  }) async {
    try {
      change(null, status: RxStatus.loading());
      await Future.delayed(const Duration(seconds: 2));
      var response = await _forumRepo.writeCommentOfAForum(
        forumId: forumId,
        replyComment: replyComment,
        image: image,
        createdBy: createdBy,
        parent: parent,
        isPinnedComment: isPinnedComment ?? true,
        imageName: imageName,
      );
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        change(null, status: RxStatus.success());
        Future.delayed(const Duration(milliseconds: 1000))
            .then((value) => change(null, status: RxStatus.empty()));
        _forumListController.fetchForumList(refresh: true);
        _forumCommentListController.fetchForumComments(forumId: forumId);
      }
    } catch (e) {
      getCustomException(e);
    }
  }
}
