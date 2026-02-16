// import 'package:get/get.dart';
// import 'package:sikai/common/enums.dart';
// import 'package:sikai/common/urls.dart';
// import 'package:sikai/src/forum/model/comment_section_model.dart';
// import 'package:sikai/utils/custom_exceptions.dart';
// import 'package:sikai/utils/sikaai_client.dart';
//
// class CommentController extends GetxController
//     with StateMixin<List<CommentSectionData>> {
//   late final SikaaiClient _sikaaiClient;
//   var commentSecionModel = CommentSectionModel().obs;
//   String? commentId;
//
//   CommentController({required this.commentId});
//   @override
//   void onInit() {
//     super.onInit();
//     _sikaaiClient = Get.put(SikaaiClient.instance);
//     fetchComments(commentId ?? '0');
//   }
//
//   @override
//   void onClose() {
//     Get.delete<CommentController>();
//     super.onClose();
//   }
//
//   fetchComments(String id) async {
//     try {
//       change(null, status: RxStatus.loading());
//       var response = await _sikaaiClient.request(
//         requestType: RequestType.getWithToken,
//         url: Urls.comments.replaceFirst('id', id),
//       );
//       if (response.statusCode! >= 200 && response.statusCode! < 300) {
//         commentSecionModel.value = CommentSectionModel.fromJson(response.data);
//         if (response.data['data'] != null &&
//             (response.data['data'] as List).isNotEmpty) {
//           var data = List.from(response.data['data'])
//               .map((e) => CommentSectionData.fromJson(e))
//               .toList();
//           change(data, status: RxStatus.success());
//         } else {
//           change(null, status: RxStatus.empty());
//         }
//         return response;
//       } else {
//         change(null, status: RxStatus.error());
//         throw 'Server Error';
//       }
//     } catch (e) {
//       // change(null, status: RxStatus.error());
//       return getCustomException(e);
//     }
//   }
// }
