import 'package:get/get.dart';
import 'package:sikai/extension/getx_extension.dart';
import 'package:sikai/utils/custom_exceptions.dart';

import '../repository/forum_repo.dart';
import 'forum_comment_controller.dart';
import 'forum_list_controller.dart';

class LikeForumCommentController extends GetxController with StateMixin {
  final _forumRepo = ForumRepo();
  final ForumListController _forumListController =
      Get.findOrPut(ForumListController());
  final ForumCommentController _forumCommentListController =
      Get.findOrPut(ForumCommentController());

  postLikeForumComment(
      {required int entityId, required String entityType, int? forumId}) async {
    try {
      change(null, status: RxStatus.loading());

      var response = await _forumRepo.likeForumOrComment(
          entityId: entityId, entityType: entityType);
      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        change(null, status: RxStatus.success());
        _forumListController.fetchForumList(refresh: true);
        _forumCommentListController.fetchForumComments(forumId: forumId ?? 0);
      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
