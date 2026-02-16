import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';
import 'package:sikai/common/widgets/generic_image_pop_up.dart';
import 'package:sikai/extension/int_extension.dart';
import 'package:sikai/src/forum/controller/like_forum_comment_controller.dart';
import 'package:sikai/src/forum/controller/write_comment_of_forum_controller.dart';
import 'package:sikai/src/forum/model/forum_list_model.dart';
import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
import 'package:sikai/utils/generic_text_field.dart';

import '../../../../common/color_constants.dart';
import '../../../../common/image_constants.dart';
import '../../../../utils/generic_button.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../../../utils/image_picker.dart';
import '../../controller/add_to_doubts_controller.dart';
import 'form_card_actions.dart';
import 'forum_answers_bottom_sheet.dart';
import 'forum_card_header.dart';
import 'forum_card_menu.dart';

class ForumCard extends StatefulWidget {
  final ForumModel? forumModel;

  const ForumCard({
    super.key,
    required this.forumModel,
  });

  @override
  State<ForumCard> createState() => _ForumCardState();
}

class _ForumCardState extends State<ForumCard> {
  final commentController = TextEditingController();

  final pickedCommentImageController = ValueNotifier<String?>(null);
  final WriteCommentOfForumController _writeCommentOfForumController =
      WriteCommentOfForumController();
  final LikeForumCommentController _likeForumCommentController =
      Get.put(LikeForumCommentController());

  final AddToDoubtsController _addToDoubtsController = AddToDoubtsController();

  final ProfileController userId = Get.find();

  @override
  void dispose() {
    commentController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 24.h),
      color: ColorConstants.whiteColor,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ForumCardHeader(
              widget: widget, addToDoubtsController: _addToDoubtsController),
          SizedBox(
            height: 12.h,
          ),
          GenericText(
            text: widget.forumModel?.questionText ?? '',
            fontSize: 14.sp,
            isBold: false,
            textColor: ColorConstants.greyTextColor36,
          ),
          widget.forumModel?.image == null
              ? const SizedBox.shrink()
              : GenericImagePopUp(
                  imagePath: widget.forumModel?.image ?? '',
                  isNetworkImage: true,
                ),
          Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              ForumCardActions(
                onTap: () {
                  _likeForumCommentController.postLikeForumComment(
                    entityId: widget.forumModel?.id ?? 0,
                    entityType: "forum",
                  );
                },
                isLikeButton: true,
                hasLiked: widget.forumModel?.hasLiked,
                title: ((widget.forumModel?.likeCount == 0 ||
                        widget.forumModel?.likeCount == 1)
                    ? "${widget.forumModel?.likeCount == 1 ? '1' : ''} Like"
                    : "${widget.forumModel?.likeCount?.countFormat()} likes"),
                icon: SvgConstants.likeIcon,
              ),
              ForumCardActions(
                title:
                    "${widget.forumModel?.totalComments?.countFormat()} Answers",
                icon: SvgConstants.commentIcon,
                onTap: () {
                  ForumAnswersBottomSheet.showBottomSheet(context,
                      forumId: widget.forumModel?.id ?? 0);
                },
              ),
              ForumCardMenu(
                forumData: widget.forumModel,
              ),
            ],
          ),
          _writeCommentOfForumController.obx(
            onEmpty: const SizedBox.shrink(),
            onError: (error) => const SizedBox.shrink(),
            onLoading: Padding(
              padding: EdgeInsets.symmetric(vertical: 10.h),
              child: GenericText(
                text: "Posting ....",
                fontSize: 10.sp,
              ),
            ),
            (state) => Padding(
              padding: EdgeInsets.symmetric(vertical: 10.h),
              child: Row(
                children: [
                  GenericText(
                    text: "Posted",
                    fontSize: 10.sp,
                  ),
                  SizedBox(
                    width: 4.w,
                  ),
                  CircleAvatar(
                    radius: 6.r,
                    backgroundColor: ColorConstants.greenTextColor,
                    child: Center(
                      child: Icon(
                        size: 10.r,
                        Icons.check,
                        color: ColorConstants.whiteColor,
                      ),
                    ),
                  )
                ],
              ),
            ),
          ),
          GenericTextField(
            textController: commentController,
            hasPreffix: true,
            hasSuffix: true,
            preffixIcon: SvgConstants.outlineCommentIcon,
            preffixColor: ColorConstants.greyColor45,
            hintText: "Write your comment",
            keyboardAction: TextInputAction.send,
            suffixIcon: SvgConstants.galleryIcon,
            suffixColor: ColorConstants.greyColor45,
            onSuffixIconPressed: () async {
              pickedCommentImageController.value = await onImageButtonPressed(
                context,
                source: ImageSource.gallery,
                picker: ImagePicker(),
              );
            },
            onSubmit: (value) {
              _writeCommentOfForumController.writeCommentOfAForum(
                image: pickedCommentImageController.value,
                imageName: pickedCommentImageController.value?.split('/').last,
                replyComment: commentController.text,
                forumId: widget.forumModel?.id ?? 0,
                createdBy: userId.profileModel.value.data?.user ?? 0,
              );
              commentController.clear();
            },
          ),
          ValueListenableBuilder(
            valueListenable: pickedCommentImageController,
            builder: (context, value, child) {
              return value == null
                  ? const SizedBox.shrink()
                  : Padding(
                      padding: EdgeInsets.symmetric(vertical: 10.h),
                      child: Row(
                        children: [
                          GenericImagePopUp(
                            imagePath: value,
                            isNetworkImage: false,
                          ),
                          const Spacer(),
                          Row(
                            children: [
                              GenericButton(
                                buttonWidth: 30.w,
                                buttonHeight: 30.h,
                                buttonTitle: "Cancel",
                                fontSize: 12.sp,
                                buttonColor: ColorConstants.redColor8,
                                textColor: ColorConstants.redColor,
                                borderColor: Colors.transparent,
                                onPressed: () {
                                  pickedCommentImageController.value = null;
                                  commentController.clear();
                                },
                              ),
                              SizedBox(
                                width: 6.w,
                              ),
                              GenericButton(
                                buttonWidth: 30.w,
                                buttonHeight: 30.h,
                                buttonTitle: "Post",
                                fontSize: 12.sp,
                                buttonColor: ColorConstants.blueButtonColor,
                                textColor: ColorConstants.blueTextColor,
                                borderColor: Colors.transparent,
                                onPressed: () {
                                  _writeCommentOfForumController
                                      .writeCommentOfAForum(
                                    image: pickedCommentImageController.value,
                                    imageName: pickedCommentImageController
                                        .value
                                        ?.split('/')
                                        .last,
                                    replyComment: commentController.text,
                                    forumId: widget.forumModel?.id ?? 0,
                                    createdBy:
                                        userId.profileModel.value.data?.user ??
                                            0,
                                  );

                                  pickedCommentImageController.value = null;
                                  commentController.clear();
                                },
                              ),
                            ],
                          )
                        ],
                      ),
                    );
            },
          ),
        ],
      ),
    );
  }
}
