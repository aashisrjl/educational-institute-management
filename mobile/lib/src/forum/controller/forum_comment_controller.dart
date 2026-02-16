import 'package:get/get.dart';
import 'package:sikai/src/forum/model/forum_comments_model.dart';
import 'package:sikai/src/forum/repository/forum_repo.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class IndividualForumCommentController extends GetxController {
  Rxn<IndividualCommentModel> comment = Rxn();

  IndividualForumCommentController(this.comment);
}

class ForumCommentController extends GetxController
    with StateMixin<List<IndividualCommentModel>> {
  RxList<IndividualCommentModel> individualComments = RxList();

  int? forumId;
  final _forumCommentRepo = ForumRepo();

  fetchForumComments({required int forumId}) async {
    try {
      change(null, status: RxStatus.loading());

      var response =
          await _forumCommentRepo.fetchForumComment(forumId: forumId);

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        var commentList =
            IndividualCommentModel.forumListFromJson(response.data?['data']);
        if (commentList.isEmpty) {
          change([], status: RxStatus.empty());
          return;
        }
        change(commentList, status: RxStatus.success());
        this.forumId = forumId;
      }
    } catch (e) {
      return getCustomException(e);
    }
  }
}
