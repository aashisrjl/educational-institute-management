// import 'package:flutter/material.dart';
// import 'package:get/get.dart';
// import 'package:sikai/common/common_export.dart';
// import 'package:sikai/src/forum/controller/comment_controller.dart';
// import 'package:sikai/src/forum/widget/comment_widget.dart';
// import 'package:sikai/utils/custom_loading/build_loading.dart';
// import 'package:sikai/utils/generic_text.dart';
// import 'package:sikai/utils/posted_date_time.dart';
// import 'package:sikai/common/widgets/empty_state_widget.dart';
// import 'package:sikai/common/widgets/error_state_widget.dart';
//
// class CommentsBottomSheet extends StatefulWidget {
//   final String? commentId;
//   final int? commentNumber;
//   const CommentsBottomSheet({
//     super.key,
//     this.commentId,
//     this.commentNumber,
//   });
//
//   @override
//   State<CommentsBottomSheet> createState() => _CommentsBottomSheetState();
// }
//
// class _CommentsBottomSheetState extends State<CommentsBottomSheet> {
//   late final CommentController commentController;
//
//   @override
//   void initState() {
//     commentController = Get.put(CommentController(commentId: widget.commentId));
//     super.initState();
//   }
//
//   @override
//   void dispose() {
//     Get.delete<CommentController>();
//     super.dispose();
//   }
//
//   @override
//   Widget build(BuildContext context) {
//     return Container(
//       padding: EdgeInsets.symmetric(
//         vertical: 16.h,
//         horizontal: 20.w,
//       ),
//       child: Column(
//         mainAxisSize: MainAxisSize.min,
//         children: [
//           Row(
//             children: [
//               GenericText(
//                 text: widget.commentNumber != null && widget.commentNumber != 0
//                     ? '${widget.commentNumber} ${widget.commentNumber == 1 ? 'Comment' : 'Comments'}'
//                     : 'Comments',
//                 fontSize: 16,
//                 hasLineHeight: false,
//               ),
//               const Spacer(),
//               IconButton(
//                 splashRadius: 1.r,
//                 onPressed: () => Navigator.pop(context),
//                 icon: const Icon(
//                   Icons.close,
//                   color: ColorConstants.redColor,
//                 ),
//               ),
//             ],
//           ),
//           const Divider(),
//           SizedBox(height: 16.h),
//           Flexible(
//             child: Theme(
//               data: ThemeData(
//                 highlightColor: ColorConstants.primaryColor80,
//               ),
//               child: Scrollbar(
//                 thumbVisibility: true,
//                 radius: Radius.circular(6.63.r),
//                 child: SingleChildScrollView(
//                   child: commentController.obx(
//                     (state) => ListView.separated(
//                       shrinkWrap: true,
//                       physics: const NeverScrollableScrollPhysics(),
//                       itemBuilder: (context, index) {
//                         return CommentWidget(
//                           description: state?[index].textContent ?? '',
//                           subTitle: state?[index].createdAt != null
//                               ? PostedDateTime().postedDateTime(
//                                   state?[index].createdAt.toString() ?? '',
//                                 )
//                               : '',
//                           title: 'Admin',
//                           image: state?[index].imageContent,
//                           isEditable: false,
//                         );
//                       },
//                       separatorBuilder: (context, index) {
//                         return SizedBox(
//                           height: 16.h,
//                         );
//                       },
//                       itemCount: state?.length ?? 0,
//                     ),
//                     onLoading: Center(
//                       child: LoadingAnimationWidget.loadingAnimation(
//                         color: ColorConstants.primaryColor,
//                         size: 50.h,
//                       ),
//                     ),
//                     onEmpty: const EmptyStateWidget(),
//                     onError: (error) => const ErrorStateWidget(),
//                   ),
//                 ),
//               ),
//             ),
//           )
//         ],
//       ),
//     );
//   }
// }
