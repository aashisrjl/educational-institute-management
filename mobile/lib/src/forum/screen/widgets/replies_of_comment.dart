import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:sikai/common/widgets/generic_image_pop_up.dart';
import 'package:sikai/extension/int_extension.dart';

import '../../../../common/color_constants.dart';
import '../../../../common/image_constants.dart';
import '../../../../utils/generic_netwrok_image.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../controller/forum_comment_controller.dart';
import '../../controller/like_forum_comment_controller.dart';
import '../../model/forum_comments_model.dart';
import 'form_card_actions.dart';
import 'forum_card_menu.dart';

class RepliesOfComments extends StatefulWidget {
  final List<IndividualCommentModel>? data;

  const RepliesOfComments({
    super.key,
    required this.data,
  });

  @override
  State<RepliesOfComments> createState() => _RepliesOfCommentsState();
}

class _RepliesOfCommentsState extends State<RepliesOfComments> {
  final LikeForumCommentController _likeForumCommentController = Get.find();

  final ForumCommentController forumCommentController = Get.find();

  @override
  Widget build(BuildContext context) {
    return ListView.separated(
        physics: const NeverScrollableScrollPhysics(),
        shrinkWrap: true,
        padding: EdgeInsets.only(top: 10.h),
        separatorBuilder: (context, index) => SizedBox(
              height: 6.h,
            ),
        itemCount: widget.data?.length ?? 0,
        itemBuilder: (context, index) {
          IndividualCommentModel? repliesData = widget.data?[index];
          return Row(
            mainAxisSize: MainAxisSize.min,
            mainAxisAlignment: MainAxisAlignment.start,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              ClipRRect(
                child: GenericNetwrokImage(
                    borderRadius: 26.r,
                    height: 36.r,
                    width: 36.r,
                    fit: BoxFit.cover,
                    imageUrl: repliesData?.profilePicture ?? ''),
              ),
              SizedBox(
                width: 14.w,
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      GenericText(
                        text: repliesData?.fullName ?? '',
                        fontSize: 14.sp,
                      ),
                      SizedBox(
                        width: 6.w,
                      ),
                      GenericText(
                        text: repliesData?.createdAt ?? '',
                        fontSize: 10.sp,
                        textColor: ColorConstants.greyColor45,
                      ),
                    ],
                  ),
                  GenericText(
                    text: repliesData?.textContent ?? '',
                    fontSize: 14.sp,
                    isBold: false,
                    textColor: ColorConstants.greyTextColor36,
                  ),
                  repliesData?.image == null
                      ? const SizedBox.shrink()
                      : GenericImagePopUp(
                          isNetworkImage: true,
                          imagePath: repliesData?.image ?? '',
                          imageWidth: ScreenUtil.defaultSize.width * 0.6.w,
                          imageHeight: 130.r,
                        ),
                  SizedBox(
                    width: 18.h,
                  ),
                  Row(
                    children: [
                      ForumCardActions(
                        isLikeButton: true,
                        onTap: () {
                          _likeForumCommentController.postLikeForumComment(
                              entityId: repliesData?.id ?? 0,
                              entityType: "comment",
                              forumId: forumCommentController.forumId);
                        },
                        hasLiked: repliesData?.hasLiked,
                        title: ((repliesData?.likeCount == 0 ||
                                repliesData?.likeCount == 1)
                            ? "${repliesData?.likeCount == 1 ? '1' : ''} Like"
                            : "${repliesData?.likeCount?.countFormat()} likes"),
                        icon: SvgConstants.likeIcon,
                      ),
                      SizedBox(
                        width: 18.w,
                      ),
                      ForumCardMenu(
                        commentData: repliesData,
                      )
                    ],
                  ),
                ],
              )
            ],
          );
        });
  }
}
