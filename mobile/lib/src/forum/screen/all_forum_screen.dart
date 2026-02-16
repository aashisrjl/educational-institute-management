// import 'package:flutter/material.dart';
// import 'package:get/get.dart';
// import 'package:sikai/common/common_export.dart';
// import 'package:sikai/src/forum/controller/forum_controller.dart';
// import 'package:sikai/src/forum/screen/comments_bottomsheet.dart';
// import 'package:sikai/src/forum/widget/forum_widget.dart';
// import 'package:sikai/utils/custom_loading/build_loading.dart';
// import 'package:sikai/common/widgets/empty_state_widget.dart';
// import 'package:sikai/common/widgets/error_state_widget.dart';
//
// class AllForumScreen extends StatefulWidget {
//   const AllForumScreen({super.key});
//
//   @override
//   State<AllForumScreen> createState() => _AllForumScreenState();
// }
//
// class _AllForumScreenState extends State<AllForumScreen> {
//   final ScrollController _controller = ScrollController();
//   late final ForumController forumController;
//   final TextEditingController _errorController = TextEditingController();
//   @override
//   void initState() {
//     forumController = Get.find();
//     _controller.addListener(
//       _scrollListener,
//     );
//     _errorController.text = '';
//     super.initState();
//   }
//
//   _scrollListener() async {
//     if (_controller.offset >= _controller.position.maxScrollExtent) {
//       var nextPagination = forumController.forumModel.value.data?.next;
//       if (nextPagination != null) {
//         forumController.fetchForum(
//           url: nextPagination,
//           context: context,
//         );
//       }
//     }
//   }
//
//   @override
//   void dispose() {
//     _errorController.clear();
//     super.dispose();
//   }
//
//   @override
//   Widget build(BuildContext context) {
//     return Obx(
//       () {
//         var forumState = forumController.forumModel.value.data;
//         return RefreshIndicator(
//           onRefresh: () async {
//             await forumController.fetchForum();
//           },
//           child: SingleChildScrollView(
//             controller: _controller,
//             physics: const AlwaysScrollableScrollPhysics(),
//             child: Stack(
//               children: [
//                 SizedBox(
//                   height: ScreenUtil.defaultSize.height * .9,
//                   child: forumController.obx(
//                     (state) => const SizedBox.shrink(),
//                     onLoading: Center(
//                       child: LoadingAnimationWidget.loadingAnimation(
//                         color: ColorConstants.primaryColor,
//                         size: 50.h,
//                       ),
//                     ),
//                     onError: (error) {
//                       _errorController.text =
//                           error ?? 'Oops!! Something Went Wrong.';
//
//                       return const ErrorStateWidget();
//                     },
//                   ),
//                 ),
//                 Column(
//                   children: (forumState?.results?.length ?? 0) == 0
//                       ? [
//                           AnimatedBuilder(
//                             animation: _errorController,
//                             builder: (context, snapshot) {
//                               return Visibility(
//                                 visible: _errorController.text == '',
//                                 child: SizedBox(
//                                   height: ScreenUtil.defaultSize.height * .9,
//                                   child:
//                                       const Center(child: EmptyStateWidget()),
//                                 ),
//                               );
//                             },
//                           )
//                         ]
//                       : List.generate(forumState?.results?.length ?? 0,
//                           (index) {
//                           return Column(
//                             children: [
//                               ForumWidget(
//                                 myForum: false,
//                                 forumData: forumState!.results![index],
//                                 onCommentTap: () async {
//                                   showModalBottomSheet(
//                                     constraints: BoxConstraints(
//                                       maxHeight:
//                                           ScreenUtil().screenHeight * 0.9,
//                                     ),
//                                     context: context,
//                                     isScrollControlled: true,
//                                     shape: RoundedRectangleBorder(
//                                       borderRadius: BorderRadius.vertical(
//                                         top: Radius.circular(10.r),
//                                       ),
//                                     ),
//                                     builder: (context) {
//                                       return CommentsBottomSheet(
//                                         commentNumber: forumState
//                                             .results?[index].totalComments,
//                                         commentId: forumState.results?[index].id
//                                             .toString(),
//                                       );
//                                     },
//                                   );
//                                 },
//                               ),
//                               SizedBox(height: 8.h),
//                             ],
//                           );
//                         }),
//                 ),
//               ],
//             ),
//           ),
//         );
//       },
//     );
//   }
// }
