// import 'package:flutter/material.dart';
// import 'package:get/get.dart';
// import 'package:sikai/common/common_export.dart';
// import 'package:sikai/src/forum/controller/forum_controller.dart';
// import 'package:sikai/src/forum/model/forum_model.dart';
// import 'package:sikai/src/forum/screen/comment_textfield_bottomsheet.dart';
// import 'package:sikai/src/forum/widget/bottom_sheet_row.dart';
// import 'package:sikai/src/onboarding/widgets/custom_circular_avatar.dart';
// import 'package:sikai/utils/animated_dialog_box.dart';
// import 'package:sikai/utils/custom_model_bottom_sheet.dart';
// import 'package:sikai/utils/generic_text.dart';
// import 'package:sikai/utils/posted_date_time.dart';
// import 'package:sikai/utils/svg_pictures.dart';
//
// class ForumWidget extends StatelessWidget {
//   final VoidCallback? onCommentTap;
//   final ForumResults forumData;
//   final bool myForum;
//   const ForumWidget({
//     super.key,
//     this.onCommentTap,
//     required this.forumData,
//     required this.myForum,
//   });
//
//   @override
//   Widget build(BuildContext context) {
//     // TextEditingController textController = TextEditingController();
//     ForumController forumController = Get.put(ForumController());
//     // ProfileController profileController = Get.find();
//
//     return InkWell(
//       splashColor: Colors.red,
//       onTap: () {
//         return onCommentTap!();
//       },
//       child: Container(
//         color: ColorConstants.whiteColor,
//         padding: EdgeInsets.symmetric(
//           vertical: 10.h,
//           horizontal: 20.w,
//         ),
//         child: Column(
//           crossAxisAlignment: CrossAxisAlignment.start,
//           children: [
//             Row(
//               children: [
//                 CustomCircularAvatar(
//                   image: forumData.profilePicture ?? '',
//                   onTap: () {},
//                   width: 50.r,
//                   padding: 0,
//                   name: forumData.fullName?[0] ?? 'N/a',
//                 ),
//                 SizedBox(width: 12.w),
//                 Column(
//                   crossAxisAlignment: CrossAxisAlignment.start,
//                   children: [
//                     GenericText(
//                       text: forumData.fullName.toString(),
//                       // profileController.profileModel.value.data![0].fullName
//                       //     .toString(),
//                       fontSize: 14,
//                       textColor: ColorConstants.greyColor27,
//                       isMedium: true,
//                       hasLineHeight: false,
//                     ),
//                     GenericText(
//                       text: PostedDateTime()
//                           .postedDateTime(forumData.createdAt.toString()),
//                       fontSize: 12.sp,
//                       hasLineHeight: false,
//                       textColor: ColorConstants.greyColor27,
//                     ),
//                   ],
//                 ),
//                 const Spacer(),
//                 myForum
//                     ? GestureDetector(
//                         onTap: () {
//                           showCustomModelSheet(
//                             context: context,
//                             hasTransparentBackground: false,
//                             hasDefaultButtons: false,
//                             barrierDismissible: true,
//                             child: Padding(
//                               padding: EdgeInsets.symmetric(
//                                 vertical: 33.5.h,
//                               ),
//                               child: Column(
//                                 children: [
//                                   BottomSheetRow(
//                                     iconData: Icons.edit,
//                                     title: 'Edit Forum',
//                                     onTap: () {
//                                       Navigator.pop(context);
//                                       showModalBottomSheet(
//                                         context: context,
//                                         isScrollControlled: true,
//                                         builder: (context) {
//                                           return CommentTextFieldBottomSheet(
//                                             questionImage: '',
//                                             initialQuestion:
//                                                 forumData.questionText,
//                                             isEdit: true,
//                                             commentId: forumData.id.toString(),
//                                           );
//                                         },
//                                       );
//                                     },
//                                   ),
//                                   SizedBox(
//                                     height: 27.h,
//                                   ),
//                                   BottomSheetRow(
//                                     iconData: Icons.delete_outline,
//                                     title: 'Delete Forum',
//                                     onTap: () {
//                                       Navigator.pop(context);
//
//                                       showAnimatedDialogBox(
//                                         context,
//                                         child: GenericText(
//                                           text:
//                                               'Are you sure you want to delete forum?',
//                                           textColor: ColorConstants.greyColor27,
//                                           fontSize: 14.sp,
//                                         ),
//                                         cancelText: 'No',
//                                         confirmText: 'Yes',
//                                         onPressed: () {
//                                           Navigator.pop(context);
//                                           forumController.deleteForum(
//                                             context,
//                                             forumData.id.toString(),
//                                           );
//                                         },
//                                       );
//                                     },
//                                   ),
//                                 ],
//                               ),
//                             ),
//                           );
//                         },
//                         child: Icon(
//                           Icons.more_vert,
//                           size: 20.sp,
//                           color: ColorConstants.greyTextColor36,
//                         ),
//                       )
//                     : const SizedBox.shrink()
//               ],
//             ),
//             SizedBox(
//               height: 12.h,
//             ),
//             GenericText(
//               text: forumData.questionText ?? '',
//               textColor: ColorConstants.greyTextColor36,
//               fontSize: 14,
//               hasOnTap: true,
//             ),
//             SizedBox(
//               height: 10.h,
//             ),
//             Row(
//               children: [
//                 CustomSVGPicture.asset(
//                   SvgConstants.chatIcon,
//                   height: 10.w,
//                 ),
//                 SizedBox(width: 5.w),
//                 GenericText(
//                   text: '${forumData.totalComments.toString()} comments',
//                   textColor: ColorConstants.greyColor9,
//                 ),
//               ],
//             ),
//             // SizedBox(
//             //   height: 10.h,
//             // ),
//             // const Divider(
//             //   color: ColorConstants.greyColor91,
//             //   thickness: 1,
//             // ),
//             // SizedBox(
//             //   height: 12.h,
//             // ),
//             // GenericTextField(
//             //   onTextFieldTap: () {
//             //     showModalBottomSheet(
//             //       context: context,
//             //       isScrollControlled: true,
//             //       // shape: RoundedRectangleBorder(
//             //       // borderRadius: BorderRadius.vertical(
//             //       //   top: Radius.circular(10.r),
//             //       // ),
//             //       // ),
//
//             //       builder: (context) {
//             //         return CommentTextFieldBottomSheet(
//             //           commentId: forumData.id.toString(),
//             //         );
//             //       },
//             //     );
//             //   },
//             //   textController: textController,
//             //   hasPreffix: true,
//             //   readOnly: true,
//             //   preffixIcon: SvgConstants.chatIcon,
//             //   hintText: 'Write your comment..',
//             //   showLabel: false,
//             // ),
//           ],
//         ),
//       ),
//     );
//   }
// }
