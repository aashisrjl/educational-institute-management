// import 'package:flutter/material.dart';
// import 'package:get/get.dart';
// import 'package:sikai/common/common_export.dart';
// import 'package:sikai/src/forum/controller/forum_controller.dart';
// import 'package:sikai/utils/generic_text.dart';
// import 'package:sikai/utils/generic_text_field.dart';
//
// class CommentTextFieldBottomSheet extends StatefulWidget {
//   final bool? isEdit;
//   final String commentId;
//   final String? initialQuestion;
//   final String? questionImage;
//
//   const CommentTextFieldBottomSheet({
//     super.key,
//     this.isEdit = false,
//     required this.commentId,
//     this.initialQuestion,
//     this.questionImage,
//   });
//   // :assert(isEdit! && initialQuestion!.isNotEmpty);
//
//   @override
//   State<CommentTextFieldBottomSheet> createState() =>
//       _CommentTextFieldBottomSheetState();
// }
//
// class _CommentTextFieldBottomSheetState
//     extends State<CommentTextFieldBottomSheet> {
//   final TextEditingController commentController = TextEditingController();
//   late final ForumController forumController;
//
//   @override
//   void initState() {
//     super.initState();
//     commentController.text = widget.initialQuestion ?? '';
//     commentController.addListener(() {
//       setState(() {});
//     });
//     forumController = Get.find();
//   }
//
//   @override
//   void dispose() {
//     commentController.dispose();
//     super.dispose();
//   }
//
//   @override
//   Widget build(BuildContext context) {
//     return ConstrainedBox(
//       constraints: BoxConstraints(maxHeight: ScreenUtil().screenHeight * 0.9),
//       child: Padding(
//         padding:
//             EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
//         child: SingleChildScrollView(
//           child: Column(
//             mainAxisSize: MainAxisSize.min,
//             children: [
//               GenericTextField(
//                 showLabel: false,
//                 textController: commentController,
//                 hintText: 'Write your comment..',
//                 hasBorder: false,
//                 minLines: 2,
//                 maxLength: 500,
//               ),
//               const Divider(),
//               Padding(
//                 padding: EdgeInsets.all(16.w),
//                 child: Row(
//                   mainAxisAlignment: widget.isEdit! == true
//                       ? MainAxisAlignment.spaceBetween
//                       : MainAxisAlignment.start,
//                   children: [
//                     if (widget.isEdit == false) ...[
//                       const Spacer(),
//                       GestureDetector(
//                         onTap: () {
//                           if (commentController.text.isNotEmpty) {
//                             forumController.postComment(
//                               context,
//                               widget.commentId,
//                               commentController.text,
//                             );
//                           } else {
//                             return;
//                           }
//                         },
//                         child: GenericText(
//                           hasLineHeight: false,
//                           text: 'POST',
//                           fontSize: 14,
//                           isBold: true,
//                           textColor: commentController.text.isEmpty
//                               ? ColorConstants.greyTextColor65
//                               : ColorConstants.primaryColor,
//                         ),
//                       ),
//                     ],
//                     if (widget.isEdit! == true) ...[
//                       GestureDetector(
//                         onTap: () {
//                           Navigator.pop(context);
//                         },
//                         child: const GenericText(
//                           hasLineHeight: false,
//                           text: 'Cancel',
//                           fontSize: 14,
//                           isBold: true,
//                           textColor: ColorConstants.greyColor27,
//                         ),
//                       ),
//                       GestureDetector(
//                         onTap: () {
//                           if (commentController.text.isNotEmpty &&
//                               forumController.forumModel.value.data != null) {
//                             forumController.editForum(
//                               context,
//                               // forumController.forumModel.value.data![0].id
//                               //     .toString(),
//                               widget.commentId,
//                               forumController
//                                   .forumModel.value.data!.results![0].createdBy
//                                   .toString(),
//                               commentController.text,
//                             );
//                           } else {
//                             return;
//                           }
//                         },
//                         child: GenericText(
//                           text: 'Save Changes',
//                           hasLineHeight: false,
//                           fontSize: 14,
//                           isBold: true,
//                           textColor: commentController.text.isEmpty
//                               ? ColorConstants.greyTextColor65
//                               : ColorConstants.primaryColor,
//                         ),
//                       ),
//                     ]
//                   ],
//                 ),
//               ),
//             ],
//           ),
//         ),
//       ),
//     );
//   }
// }
