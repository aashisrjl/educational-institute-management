import 'dart:io';

import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:flutter_spinkit/flutter_spinkit.dart';
import 'package:get/get.dart';
import 'package:image_picker/image_picker.dart';

import '../../../../common/color_constants.dart';
import '../../../../utils/generic_button.dart';
import '../../../../utils/generic_netwrok_image.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../../../utils/generic_text_field.dart';
import '../../../../utils/image_picker.dart';
import '../../../menus/profile/controller/profile_controller.dart';
import '../../controller/forum_comment_controller.dart';
import '../../controller/write_comment_of_forum_controller.dart';
import '../../model/forum_comments_model.dart';

class ForumCommentReplyBody extends StatefulWidget {
  const ForumCommentReplyBody({
    super.key,
    required this.replyTextController,
    required this.pickedFileController,
    required this.showReplyController,
    this.data,
  });

  final IndividualCommentModel? data;
  final TextEditingController replyTextController;
  final ValueNotifier<String?> pickedFileController;
  final ValueNotifier<bool> showReplyController;

  @override
  State<ForumCommentReplyBody> createState() => _ForumCommentReplyBodyState();
}

class _ForumCommentReplyBodyState extends State<ForumCommentReplyBody> {
  final _hasPostedReplyController = ValueNotifier<bool>(false);
  final WriteCommentOfForumController _writeCommentOfForumController =
      WriteCommentOfForumController();
  final ProfileController userId = Get.find();
  final ForumCommentController _forumCommentListController = Get.find();

  @override
  void dispose() {
    _hasPostedReplyController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.start,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _writeCommentOfForumController.obx(
          onEmpty: const SizedBox.shrink(),
          (state) {
            WidgetsBinding.instance.addPostFrameCallback(
              (timeStamp) {
                widget.pickedFileController.value = null;
                widget.replyTextController.clear();
                _hasPostedReplyController.value = true;
              },
            );
            return tempLoadingWidget(isPosted: true, data: widget.data);
          },
          onLoading: tempLoadingWidget(isLoading: true, data: widget.data),
          onError: (error) => tempLoadingWidget(isError: true, data: widget.data),
        ),
        ValueListenableBuilder(
          valueListenable: _hasPostedReplyController,
          builder: (context, value, child) {
            return widget.showReplyController.value && !value
                ? Column(
                    children: [
                      SizedBox(
                        width: ScreenUtil.defaultSize.width - 100.w,
                        child: GenericTextField(
                          keyboardAction: TextInputAction.send,
                          onSubmit: (value) {
                            widget.replyTextController.clear();
                          },
                          hintText: "Add a reply...",
                          textController: widget.replyTextController,
                        ),
                      ),
                      SizedBox(
                        height: 6.h,
                      ),
                      SizedBox(
                        width: ScreenUtil.defaultSize.width - 100.w,
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            ValueListenableBuilder(
                                valueListenable: widget.pickedFileController,
                                builder: (context, value, child) {
                                  return value == null || value.isEmpty
                                      ? GenericButton(
                                          buttonWidth: 30.w,
                                          buttonHeight: 30.h,
                                          buttonTitle: "Add a image",
                                          fontSize: 12.sp,
                                          buttonColor: Colors.transparent,
                                          textColor: ColorConstants.blackColor,
                                          borderColor:
                                              ColorConstants.primaryColor,
                                          onPressed: () async {
                                            widget.pickedFileController.value =
                                                await onImageButtonPressed(
                                                    context,
                                                    source: ImageSource.gallery,
                                                    picker: ImagePicker());
                                          },
                                        )
                                      : Padding(
                                          padding: EdgeInsets.symmetric(
                                            vertical: 10.h,
                                          ),
                                          child: ClipRRect(
                                            borderRadius:
                                                BorderRadius.circular(10.r),
                                            child: Stack(
                                              children: [
                                                InkWell(
                                                  child: Container(
                                                    decoration: BoxDecoration(
                                                      borderRadius:
                                                          BorderRadius.circular(
                                                              10.r),
                                                      border: Border.all(
                                                        width: 1.2.w,
                                                        color: ColorConstants
                                                            .greyColor45,
                                                      ),
                                                    ),
                                                    child: ClipRRect(
                                                      borderRadius:
                                                          BorderRadius.circular(
                                                              10.r),
                                                      child: Image(
                                                        image: FileImage(
                                                            File(value)),
                                                        height: 100.r,
                                                        width: 100.r,
                                                        fit: BoxFit.cover,
                                                        loadingBuilder: (context,
                                                            child,
                                                            loadingProgress) {
                                                          if (loadingProgress ==
                                                              null) {
                                                            return child;
                                                          }
                                                          return CircularProgressIndicator(
                                                            value: loadingProgress
                                                                    .cumulativeBytesLoaded
                                                                    .toDouble() ??
                                                                0.0,
                                                          );
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                  onTap: () {
                                                    showAdaptiveDialog(
                                                      context: context,
                                                      builder: (context) =>
                                                          Material(
                                                        color:
                                                            Colors.transparent,
                                                        child:
                                                            InteractiveViewer(
                                                          child: Stack(
                                                            children: [
                                                              Center(
                                                                child:
                                                                    ClipRRect(
                                                                  borderRadius:
                                                                      BorderRadius
                                                                          .circular(
                                                                              16.r),
                                                                  child: Image(
                                                                    height: ScreenUtil
                                                                            .defaultSize
                                                                            .height *
                                                                        0.8,
                                                                    width: ScreenUtil
                                                                            .defaultSize
                                                                            .width *
                                                                        0.8,
                                                                    image: FileImage(
                                                                        File(
                                                                            value)),
                                                                    fit: BoxFit
                                                                        .cover,
                                                                  ),
                                                                ),
                                                              ),
                                                              Positioned(
                                                                right: 8.w,
                                                                top: 8.h,
                                                                child: InkWell(
                                                                  onTap: () {
                                                                    Navigator.pop(
                                                                        context);
                                                                  },
                                                                  child:
                                                                      Container(
                                                                    decoration:
                                                                        const BoxDecoration(
                                                                      shape: BoxShape
                                                                          .circle,
                                                                      color: ColorConstants
                                                                          .redColor,
                                                                    ),
                                                                    child: Icon(
                                                                      Icons
                                                                          .close_rounded,
                                                                      color: ColorConstants
                                                                          .whiteColor,
                                                                      size:
                                                                          30.r,
                                                                    ),
                                                                  ),
                                                                ),
                                                              )
                                                            ],
                                                          ),
                                                        ),
                                                      ),
                                                    );
                                                  },
                                                ),
                                                Positioned(
                                                  right: 0,
                                                  top: 0,
                                                  child: InkWell(
                                                    onTap: () {
                                                      widget
                                                          .pickedFileController
                                                          .value = null;
                                                    },
                                                    child: Container(
                                                      decoration:
                                                          const BoxDecoration(
                                                        shape: BoxShape.circle,
                                                        color: ColorConstants
                                                            .redColor,
                                                      ),
                                                      child: Icon(
                                                        Icons.close_rounded,
                                                        color: ColorConstants
                                                            .whiteColor,
                                                        size: 20.r,
                                                      ),
                                                    ),
                                                  ),
                                                )
                                              ],
                                            ),
                                          ),
                                        );
                                }),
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
                                    widget.pickedFileController.value = null;
                                    widget.replyTextController.clear();
                                    // widget.showReplyController.value = false;
                                  },
                                ),
                                SizedBox(
                                  width: 6.w,
                                ),
                                GenericButton(
                                  buttonWidth: 30.w,
                                  buttonHeight: 30.h,
                                  buttonTitle: "Reply",
                                  fontSize: 12.sp,
                                  buttonColor: ColorConstants.blueButtonColor,
                                  textColor: ColorConstants.blueTextColor,
                                  borderColor: Colors.transparent,
                                  onPressed: () {
                                    _writeCommentOfForumController
                                        .writeCommentOfAForum(
                                      imageName: widget
                                          .pickedFileController.value
                                          ?.split('/')
                                          .last,
                                      image: widget.pickedFileController.value,
                                      replyComment:
                                          widget.replyTextController.text,
                                      forumId:
                                          _forumCommentListController.forumId ??
                                              0,
                                      parent: widget.data?.id ?? 0,
                                      createdBy: userId
                                              .profileModel.value.data?.user ??
                                          0,
                                    );
                                  },
                                ),
                              ],
                            )
                          ],
                        ),
                      )
                    ],
                  )
                : const SizedBox.shrink();
          },
        ),
      ],
    );
  }
}

Widget tempLoadingWidget({
  bool isLoading = false,
  bool isPosted = false,
  bool isError = false,
  required IndividualCommentModel? data,
}) {
  return Padding(
    padding: EdgeInsets.symmetric(vertical: 8.h),
    child: Row(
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
            imageUrl: data?.profilePicture ?? '',
          ),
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
                  text: data?.fullName ?? "",
                  fontSize: 14.sp,
                ),
                SizedBox(
                  width: 6.w,
                ),
                GenericText(
                  text: DateTime.now().toIso8601String().split("T").first,
                  fontSize: 10.sp,
                  textColor: ColorConstants.greyColor45,
                ),
              ],
            ),
            isLoading
                ? Row(
                    children: [
                      GenericText(
                        text: "Posting",
                        fontSize: 10.sp,
                      ),
                      SizedBox(
                        width: 4.w,
                      ),
                      SpinKitThreeBounce(
                        size: 7.4.r,
                        color: ColorConstants.primaryColor,
                      ),
                    ],
                  )
                : isPosted
                    ? Row(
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
                      )
                    : isError
                        ? Row(
                            children: [
                              GenericText(
                                text: "Posting",
                                fontSize: 10.sp,
                              ),
                              SizedBox(
                                width: 4.w,
                              ),
                              SpinKitThreeBounce(
                                size: 7.4.r,
                                color: ColorConstants.primaryColor,
                              ),
                            ],
                          )
                        : const SizedBox.shrink(),
          ],
        )
      ],
    ),
  );
}
