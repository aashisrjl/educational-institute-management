// // ignore_for_file: use_build_context_synchronously
//
// import 'package:get/get.dart';
// import 'package:sikai/api/forum_comment_api.dart';
// import 'package:sikai/api/forum_question_api.dart';
// import 'package:sikai/common/enums.dart';
// import 'package:sikai/common/urls.dart';
// import 'package:sikai/src/forum/model/forum_model.dart';
// import 'package:sikai/utils/custom_exceptions.dart';
// import 'package:sikai/utils/generic_scaffold.dart';
// import 'package:sikai/utils/show_loading.dart';
// import 'package:sikai/utils/sikaai_client.dart';
//
// class ForumController extends GetxController
//     with StateMixin<List<ForumResults>> {
//   late final SikaaiClient _sikaaiClient;
//   var forumModel = ForumModel().obs;
//   var myForumModel = ForumModel().obs;
//   @override
//   void onInit() {
//     super.onInit();
//     _sikaaiClient = Get.put(SikaaiClient.instance);
//     fetchForum().then((value) => fetchMyForum());
//   }
//
//   Future fetchForum({
//     String? url,
//     BuildContext? context,
//     String? startDate,
//     String? endDate,
//   }) async {
//     assert(
//       context != null && (startDate == null && endDate == null) ||
//           (context == null && startDate == null && endDate == null) ||
//           (context != null && startDate != null && endDate != null),
//     );
//     try {
//       change(null, status: RxStatus.loading());
//       if (url != null || (startDate != null && endDate != null)) {
//         await showCustomDialog(
//           context!,
//           widget: ShowAlertDialogBox(
//             func: () async {
//               return _fetchForum(
//                 url: url,
//                 startDate: startDate,
//                 endDate: endDate,
//               );
//             },
//             secondFunc: () {},
//             title: '',
//             isLogin: true,
//           ),
//         );
//       } else {
//         return await _fetchForum(
//           url: url,
//           startDate: startDate,
//           endDate: endDate,
//         );
//       }
//     } catch (e) {
//       change(null, status: RxStatus.error());
//       return getCustomException(e);
//     }
//   }
//
//   Future _fetchForum({String? url, String? startDate, String? endDate}) async {
//     var response = await _sikaaiClient.request(
//       requestType: RequestType.getWithToken,
//       url: url ??
//           '${Urls.forum}/?start_date=${startDate ?? ''}&end_date=${endDate ?? ''}',
//     );
//     if (response.statusCode! >= 200 && response.statusCode! < 300) {
//       var previousData = (startDate == null && endDate == null) && url != null
//           ? forumModel.value.data?.results
//           : [];
//       var currentForumData = ForumModel.fromJson(response.data);
//       var currentData = currentForumData.data?.results;
//       currentForumData.data?.results = [...?previousData, ...?currentData];
//       forumModel.value = currentForumData;
//       if (forumModel.value.data != null &&
//           forumModel.value.data?.results != null &&
//           (forumModel.value.data?.results as List).isNotEmpty) {
//         var data = forumModel.value.data?.results;
//         change(data, status: RxStatus.success());
//       } else {
//         change(null, status: RxStatus.empty());
//       }
//       return response;
//     } else {
//       change(null, status: RxStatus.error());
//       throw 'Server Error';
//     }
//   }
//
//   Future _fetchMyForum({
//     String? url,
//     String? startDate,
//     String? endDate,
//   }) async {
//     var response = await _sikaaiClient.request(
//       requestType: RequestType.getWithToken,
//       url: url ??
//           '${Urls.forum}/?self_forum=true&?start_date=${startDate ?? ''}&end_date=${endDate ?? ''}',
//     );
//     if (response.statusCode! >= 200 && response.statusCode! < 300) {
//       var previousData = (startDate == null && endDate == null) && url != null
//           ? myForumModel.value.data?.results
//           : [];
//       var currentForumData = ForumModel.fromJson(response.data);
//       var currentData = currentForumData.data?.results;
//       currentForumData.data?.results = [...?previousData, ...?currentData];
//       myForumModel.value = currentForumData;
//       if (myForumModel.value.data != null &&
//           myForumModel.value.data?.results != null &&
//           (myForumModel.value.data?.results as List).isNotEmpty) {
//         var data = myForumModel.value.data?.results;
//         change(data, status: RxStatus.success());
//       } else {
//         change(null, status: RxStatus.empty());
//       }
//       return response;
//     } else {
//       change(null, status: RxStatus.error());
//       throw 'Server Error';
//     }
//   }
//
//   Future fetchMyForum({
//     String? url,
//     BuildContext? context,
//     String? startDate,
//     String? endDate,
//   }) async {
//     assert(
//       context != null && (startDate == null && endDate == null) ||
//           (context == null && startDate == null && endDate == null) ||
//           (context != null && startDate != null && endDate != null),
//     );
//     try {
//       change(null, status: RxStatus.loading());
//       if (url != null || (startDate != null && endDate != null)) {
//         await showCustomDialog(
//           context!,
//           widget: ShowAlertDialogBox(
//             title: '',
//             func: () async {
//               return _fetchMyForum(
//                 url: url,
//                 startDate: startDate,
//                 endDate: endDate,
//               );
//             },
//             secondFunc: () {},
//             isLogin: true,
//           ),
//         );
//       } else {
//         await _fetchMyForum(
//           url: url,
//           startDate: startDate,
//           endDate: endDate,
//         );
//       }
//     } catch (e) {
//       change(null, status: RxStatus.error());
//       return getCustomException(e);
//     }
//   }
//
//   deleteForum(BuildContext context, String id) async {
//     await showCustomDialog(
//       context,
//       widget: ShowAlertDialogBox(
//         func: () async {
//           var response = await _sikaaiClient.request(
//             requestType: RequestType.deleteWithToken,
//             url: Urls.forumById.replaceFirst('id', id),
//           );
//
//           return response;
//         },
//         secondFunc: () async {
//           await Future.wait([fetchForum(), fetchMyForum()]);
//         },
//         title: '',
//       ),
//     );
//   }
//
//   postQuestion(BuildContext context, String questionText) async {
//     await showCustomDialog(
//       context,
//       widget: ShowAlertDialogBox(
//         func: () async {
//           var response =
//               await ForumQuestionApi().forumQuestionApi(questionText);
//           return response;
//         },
//         secondFunc: () async {
//           await Future.wait([fetchForum(), fetchMyForum()]);
//           if (context.mounted) {
//             Navigator.pop(context);
//           }
//         },
//         title: '',
//       ),
//     );
//   }
//
//   fetchComments(String id) async {
//     try {
//       // change(null, status: RxStatus.loading());
//       var response = await _sikaaiClient.request(
//         requestType: RequestType.getWithToken,
//         url: Urls.comments.replaceFirst('id', id),
//       );
//       if (response.statusCode! >= 200 && response.statusCode! < 300) {
//         // forumModel.value = ForumModel.fromJson(response.data);
//         if (response.data['data'] != null &&
//             (response.data['data'] as List).isNotEmpty) {
//           // var data = List.from(response.data['data'])
//           //     .map((e) => ForumData.fromJson(e))
//           //     .toList();
//           // change(data, status: RxStatus.success());
//         } else {
//           // change(null, status: RxStatus.empty());
//         }
//         return response;
//       } else {
//         throw 'Server Error';
//       }
//     } catch (e) {
//       // change(null, status: RxStatus.error());
//       return getCustomException(e);
//     }
//   }
//
//   postComment(BuildContext context, String id, String commentText) async {
//     await showCustomDialog(
//       context,
//       widget: ShowAlertDialogBox(
//         func: () async {
//           var response =
//               await ForumCommentApi().postCommentApi(id, commentText);
//           return response;
//         },
//         secondFunc: () async {
//           await fetchForum();
//
//           if (context.mounted) {
//             Navigator.pop(context);
//           }
//         },
//         title: '',
//       ),
//     );
//   }
//
//   editForum(
//     BuildContext context,
//     String id,
//     String createdBy,
//     String questionText,
//   ) async {
//     await showCustomDialog(
//       context,
//       widget: ShowAlertDialogBox(
//         func: () async {
//           var response =
//               await ForumCommentApi().patchForum(id, questionText, createdBy);
//           return response;
//         },
//         secondFunc: () async {
//           await Future.wait([fetchForum(), fetchMyForum()]);
//           if (context.mounted) {
//             Navigator.pop(context);
//           }
//         },
//         title: '',
//       ),
//     );
//   }
// }
