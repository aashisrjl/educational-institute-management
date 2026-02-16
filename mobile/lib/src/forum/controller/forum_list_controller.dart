import 'package:get/get.dart';
import 'package:sikai/src/forum/repository/forum_repo.dart';
import 'package:sikai/utils/custom_exceptions.dart';

import '../model/forum_list_model.dart';



class ForumListController extends GetxController
    with StateMixin<List<ForumModel>> {
  RxList<ForumModel> forums = RxList();

  final _forumListRepo = ForumRepo();

  String? nextPageUrl;

  fetchForumList({bool refresh = false}) async {
    try {
      if (refresh) nextPageUrl = null;
      if (refresh) change(null, status: RxStatus.loading());

      var response =
          await _forumListRepo.fetchAllForumList(nextPageUrl: nextPageUrl);

      if (response.runtimeType == CustomException) {
        throw response;
      } else {
        nextPageUrl = response.data?['data']['next'];
        var forumList =
            ForumModel.forumListFromJson(response.data?['data']['results']);
        if (forumList.isEmpty) {
          change([], status: RxStatus.empty());
          return;
        }
        if (refresh) forums.clear();
        forums.addAll(forumList);
        change(
          forums,
          status: RxStatus.success(),
        );
      }
    } catch (e) {
      if (refresh) change(null, status: RxStatus.error());
    }
  }
}
