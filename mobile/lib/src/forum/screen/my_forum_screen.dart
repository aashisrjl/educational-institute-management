// import 'package:get/get.dart';
// import 'package:sikai/common/common_export.dart';
// import 'package:sikai/src/forum/controller/forum_controller.dart';
// import 'package:sikai/src/forum/screen/comments_bottomsheet.dart';
// import 'package:sikai/src/forum/widget/forum_widget.dart';
// import 'package:sikai/utils/custom_loading/build_loading.dart';
// import 'package:sikai/utils/generic_scaffold.dart';
// import 'package:sikai/common/widgets/empty_state_widget.dart';
// import 'package:sikai/common/widgets/error_state_widget.dart';
//
// class MyForumScreen extends StatefulWidget {
//   const MyForumScreen({super.key});
//
//   @override
//   State<MyForumScreen> createState() => _MyForumScreenState();
// }
//
// class _MyForumScreenState extends State<MyForumScreen> {
//   late final ForumController forumController;
//   final ScrollController _controller = ScrollController();
//   @override
//   void initState() {
//     forumController = Get.find();
//     _controller.addListener(
//       _scrollListener,
//     );
//     super.initState();
//   }
//
//   _scrollListener() async {
//     if (_controller.offset >= _controller.position.maxScrollExtent) {
//       var nextPagination = forumController.myForumModel.value.data?.next;
//       if (nextPagination != null) {
//         forumController.fetchMyForum(
//           url: nextPagination,
//           context: context,
//         );
//       }
//     }
//   }
//
//   @override
//   Widget build(BuildContext context) {
//     return Obx(() {
//       return RefreshIndicator(
//         onRefresh: () async {
//           await forumController.fetchMyForum();
//         },
//         child: SingleChildScrollView(
//           controller: _controller,
//           physics: const AlwaysScrollableScrollPhysics(),
//           child: Stack(
//             children: [
//               SizedBox(
//                 height: ScreenUtil.defaultSize.height * .9,
//                 child: forumController.obx(
//                   (formValue) {
//                     return const SizedBox.shrink();
//                   },
//                   onLoading: Center(
//                     child: LoadingAnimationWidget.loadingAnimation(
//                       color: ColorConstants.primaryColor,
//                       size: 50.h,
//                     ),
//                   ),
//                   onEmpty: const EmptyStateWidget(),
//                   onError: (error) =>
//                       forumController.myForumModel.value.data != null
//                           ? const SizedBox.shrink()
//                           : const ErrorStateWidget(),
//                   // Center(
//                   //   child: GenericText(
//                   //     text: forumController.myForumModel.value.data != null
//                   //         ? ''
//                   //         : 'Ops!! Something Went Wrong.',
//                   //     fontSize: 16,
//                   //     isMedium: true,
//                   //     hasLineHeight: false,
//                   //   ),
//                   // ),
//                 ),
//               ),
//               Column(
//                 mainAxisSize: MainAxisSize.min,
//                 children: List.generate(
//                     forumController.myForumModel.value.data?.results?.length ??
//                         0, (index) {
//                   return Column(
//                     mainAxisSize: MainAxisSize.min,
//                     children: [
//                       ForumWidget(
//                         myForum: true,
//                         forumData: forumController
//                             .myForumModel.value.data!.results![index],
//                         onCommentTap: () {
//                           showModalBottomSheet(
//                             context: context,
//                             constraints: BoxConstraints(
//                               maxHeight: ScreenUtil().screenHeight * 0.9,
//                               minHeight: 100.h,
//                             ),
//                             isScrollControlled: true,
//                             shape: RoundedRectangleBorder(
//                               borderRadius: BorderRadius.vertical(
//                                 top: Radius.circular(10.r),
//                               ),
//                             ),
//                             builder: (context) {
//                               return CommentsBottomSheet(
//                                 commentNumber: forumController.myForumModel
//                                     .value.data!.results![index].totalComments,
//                                 commentId: forumController
//                                     .myForumModel.value.data!.results![index].id
//                                     .toString(),
//                               );
//                             },
//                           );
//                         },
//                       ),
//                       SizedBox(height: 8.h),
//                     ],
//                   );
//                 }),
//               ),
//             ],
//           ),
//         ),
//       );
//     });
//   }
// }
