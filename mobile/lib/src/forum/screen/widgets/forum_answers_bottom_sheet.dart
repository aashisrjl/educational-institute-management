import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/forum/controller/forum_comment_controller.dart';
import 'package:sikai/utils/generic_text.dart';

import '../../../../common/widgets/empty_state_widget.dart';
import '../../../../common/widgets/error_state_widget.dart';
import '../../../../utils/custom_loading/build_loading.dart';
import '../../../../utils/generic_scaffold.dart';
import 'individual_forum_comment_card.dart';

class ForumAnswersBottomSheet extends StatefulWidget {
  const ForumAnswersBottomSheet({super.key, required this.forumId});

  final int forumId;

  static showBottomSheet(BuildContext context, {required int forumId}) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      builder: (context) => Padding(
        padding: EdgeInsets.only(
            bottom: MediaQuery.of(context).viewInsets.bottom * 0.94.h),
        child: ForumAnswersBottomSheet(forumId: forumId),
      ),
    );
  }

  @override
  State<ForumAnswersBottomSheet> createState() =>
      _ForumAnswersBottomSheetState();
}

class _ForumAnswersBottomSheetState extends State<ForumAnswersBottomSheet> {
  final scrollController = ScrollController();
  final ForumCommentController _forumCommentListController =
      Get.put(ForumCommentController());

  @override
  void initState() {
    super.initState();

    _forumCommentListController.fetchForumComments(forumId: widget.forumId);
  }

  @override
  void dispose() {
    scrollController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ConstrainedBox(
      constraints: BoxConstraints(
          maxHeight: ScreenUtil.defaultSize.height * 0.99.h,
          minWidth: ScreenUtil.defaultSize.width.w),
      child: SafeArea(
        child: Padding(
          padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 10.h),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  GenericText(
                    text: "Comments",
                    fontSize: 16.sp,
                  ),
                  IconButton(
                    icon: const Icon(Icons.close_rounded),
                    onPressed: () {
                      Navigator.pop(context);
                    },
                    color: ColorConstants.redColor,
                  ),
                ],
              ),
              const Divider(
                color: ColorConstants.greyColor9,
              ),
              Expanded(
                child: _forumCommentListController.obx(
                  (state) => ListView.separated(
                    controller: scrollController,
                    itemBuilder: (context, index) => IndividualForumCommentCard(
                      forumId: widget.forumId,
                      commentData: state?[index],
                    ),
                    separatorBuilder: (context, index) => SizedBox(
                      height: 18.h,
                    ),
                    itemCount: state?.length ?? 0,
                  ),
                  onEmpty: const Center(
                    child: EmptyStateWidget(),
                  ),
                  onError: (error) => const Center(
                    child: ErrorStateWidget(),
                  ),
                  onLoading: Center(
                    child: LoadingAnimationWidget.loadingAnimation(
                      color: ColorConstants.primaryColor,
                      size: 50.h,
                    ),
                  ),
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}
