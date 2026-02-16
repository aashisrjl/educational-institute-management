// import 'package:get/get.dart';
// import 'package:sikai/common/common_export.dart';
// import 'package:sikai/src/forum/controller/forum_controller.dart';
// import 'package:sikai/src/menus/profile/controller/profile_controller.dart';
// import 'package:sikai/src/onboarding/widgets/custom_circular_avatar.dart';
// import 'package:sikai/utils/animated_dialog_box.dart';
// import 'package:sikai/utils/generic_scaffold.dart';
// import 'package:sikai/utils/generic_text.dart';
// import 'package:sikai/utils/generic_text_field.dart';
//
// class AskQuestionScreen extends StatefulWidget {
//   const AskQuestionScreen({super.key});
//
//   @override
//   State<AskQuestionScreen> createState() => _AskQuestionScreenState();
// }
//
// class _AskQuestionScreenState extends State<AskQuestionScreen> {
//   final TextEditingController askQuestionController = TextEditingController();
//   late final ForumController forumController;
//
//   ProfileController profileController = Get.find();
//
//   @override
//   void initState() {
//     super.initState();
//     forumController = Get.find();
//   }
//
//   @override
//   void dispose() {
//     super.dispose();
//     askQuestionController.dispose();
//   }
//
//   @override
//   Widget build(BuildContext context) {
//     return GenericScaffold(
//       appBarTitle: 'Ask question',
//       appBarSuffixWidget: GestureDetector(
//         onTap: () async {
//           if (askQuestionController.text.isNotEmpty) {
//             showAnimatedDialogBox(
//               context,
//               confirmText: 'Yes',
//               cancelText: 'No',
//               child: const GenericText(
//                 text: 'Do you want to post your question ?',
//                 hasLineHeight: false,
//                 fontSize: 14,
//               ),
//               onPressed: () {
//                 Navigator.pop(context);
//                 forumController.postQuestion(
//                   context,
//                   askQuestionController.text,
//                 );
//               },
//             );
//           } else {
//             showAnimatedDialogBox(
//               context,
//               child: const GenericText(
//                 text: 'Please enter your question.',
//                 textColor: ColorConstants.redColor,
//                 fontSize: 14,
//               ),
//             );
//           }
//         },
//         child: const GenericText(
//           text: 'POST',
//           fontSize: 14,
//           isBold: true,
//           textColor: ColorConstants.whiteColor,
//           hasLineHeight: false,
//         ),
//       ),
//       child: SingleChildScrollView(
//         child: Column(
//           children: [
//             Row(
//               children: [
//                 CustomCircularAvatar(
//                   image:
//                       profileController.profileModel.value.data?.profilePicture,
//                   onTap: () {},
//                   width: 45.r,
//                   padding: 0,
//                   name: profileController.profileModel.value.data?.fullName ??
//                       'N/a',
//                 ),
//                 SizedBox(width: 10.w),
//                 GenericText(
//                   text: profileController.profileModel.value.data!.fullName
//                       .toString(),
//                   isMedium: true,
//                   fontSize: 14,
//                   hasLineHeight: false,
//                 )
//               ],
//             ),
//             SizedBox(height: 20.h),
//             GenericTextField(
//               textController: askQuestionController,
//               hintText: 'Ask question',
//               minLines: 5,
//               maxLength: 500,
//             ),
//           ],
//         ),
//       ),
//     );
//   }
// }
