import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:sikai/common/widgets/generic_image_pop_up.dart';
import 'package:sikai/extension/int_extension.dart';
import 'package:sikai/src/forum/controller/like_forum_comment_controller.dart';
import 'package:sikai/src/forum/model/forum_comments_model.dart';
import 'package:sikai/src/forum/screen/widgets/replies_of_comment.dart';

import '../../../../common/color_constants.dart';
import '../../../../common/image_constants.dart';
import '../../../../utils/generic_netwrok_image.dart';
import '../../../../utils/generic_text.dart';
import '../../controller/forum_comment_controller.dart';
import 'form_card_actions.dart';
import 'forum_card_menu.dart';
import 'forum_comment_replies.dart';
import 'forum_comment_reply_body.dart';

class IndividualForumCommentCard extends StatefulWidget {
  final int forumId;
  final IndividualCommentModel? commentData;

  const IndividualForumCommentCard({
    super.key,
    required this.commentData,
    required this.forumId,
  });

  @override
  State<IndividualForumCommentCard> createState() =>
      _IndividualForumCommentCardState();
}

class _IndividualForumCommentCardState
    extends State<IndividualForumCommentCard> {
  final showReplyBoxController = ValueNotifier<bool>(false);

  final showRepliesController = ValueNotifier<bool>(false);
  final pickedFileController = ValueNotifier<String?>(null);
  final replyTextController = TextEditingController();
  final ForumCommentController forumCommentController = Get.find();
  final LikeForumCommentController _likeForumCommentController = Get.find();

  @override
  void dispose() {
    showRepliesController.dispose();
    // showReplyBoxController.dispose();
    pickedFileController.dispose();
    replyTextController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final data = widget.commentData;
    return Row(
      mainAxisSize: MainAxisSize.min,
      mainAxisAlignment: MainAxisAlignment.start,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ClipRRect(
          child: GenericNetwrokImage(
              borderRadius: 26.r,
              height: 46.r,
              width: 46.r,
              fit: BoxFit.cover,
              imageUrl: data?.profilePicture ?? ''),
        ),
        SizedBox(
          width: 14.w,
        ),
        Expanded(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  GenericText(
                    text: data?.fullName ?? '',
                    fontSize: 14.sp,
                  ),
                  SizedBox(
                    width: 6.w,
                  ),
                  GenericText(
                    text: data?.createdAt ?? '',
                    fontSize: 10.sp,
                    textColor: ColorConstants.greyColor45,
                  ),
                ],
              ),

              GenericText(
                text: data?.textContent ?? '',
                fontSize: 12.sp,
              ),
              data?.image == null
                  ? const SizedBox.shrink()
                  : GenericImagePopUp(
                      isNetworkImage: true,
                      imagePath: data?.image ?? '',
                      imageHeight: 130.r,
                      imageWidth: double.infinity,
                    ),

              Row(
                children: [
                  ForumCardActions(
                    onTap: () {
                      _likeForumCommentController.postLikeForumComment(
                          entityId: data?.id ?? 0,
                          entityType: "comment",
                          forumId: forumCommentController.forumId);
                    },
                    isLikeButton: true,
                    hasLiked: data?.hasLiked,
                    title: ((data?.likeCount == 0 || data?.likeCount == 1)
                        ? "${data?.likeCount == 1 ? '1' : ''} Like"
                        : "${data?.likeCount?.countFormat()} likes"),
                    icon: SvgConstants.likeIcon,
                  ),
                  SizedBox(
                    width: 18.w,
                  ),
                  // !widget.isReplyCard
                  //     ?
                  ForumCardActions(
                    title: "Reply",
                    icon: SvgConstants.commentIcon,
                    onTap: () => showReplyBoxController.value =
                        !showReplyBoxController.value,
                  ),
                  // : const SizedBox.shrink(),
                  SizedBox(
                    width: 18.w,
                  ),
                  ForumCardMenu(commentData: data,),
                ],
              ),

              ValueListenableBuilder(
                valueListenable: showReplyBoxController,
                builder: (context, value, child) {
                  return value
                      ? ForumCommentReplyBody(
                          data: widget.commentData,
                          replyTextController: replyTextController,
                          pickedFileController: pickedFileController,
                          showReplyController: showReplyBoxController,
                        )
                      : const SizedBox.shrink();
                },
              ),

              if ((data?.replies?.length ?? 0) != 0)
                ForumCommentReplies(
                  showRepliesController: showRepliesController,
                  commentData: data,
                )
              else
                const SizedBox.shrink(),

              ValueListenableBuilder(
                valueListenable: showRepliesController,
                builder: (context, value, child) {
                  return value
                      ? RepliesOfComments(
                          data: data?.replies,
                        )
                      : const SizedBox.shrink();
                },
              ),
            ],
          ),
        )
      ],
    );
  }
}
