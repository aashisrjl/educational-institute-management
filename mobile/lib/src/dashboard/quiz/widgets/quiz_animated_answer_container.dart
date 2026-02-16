// import 'package:flutter/material.dart';
// import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
// import 'package:sikai/common/common_export.dart';
// import 'package:sikai/common/urls.dart';
// import 'package:sikai/utils/generic_text.dart';
// import 'package:sikai/utils/svg_pictures.dart';

// class AnimatedAnswerContainer extends StatefulWidget {
//   const AnimatedAnswerContainer({
//     super.key,
//     required this.title,
//     required this.answer,
//     this.questionNumber,
//     required this.selectedAnswer,
//     this.solution,
//     this.solutionImage,
//     this.question,
//     this.questionImage,
//   });
//   final String? questionNumber;
//   final String? answer;
//   final String? selectedAnswer;
//   final String? title;
//   final String? solution;
//   final String? solutionImage;
//   final String? question;
//   final String? questionImage;
//   @override
//   State<AnimatedAnswerContainer> createState() =>
//       _AnimatedAnswerContainerState();
// }

// class _AnimatedAnswerContainerState extends State<AnimatedAnswerContainer>
//     with TickerProviderStateMixin {
//   AnimationController? _controller;
//   Animation<double>? _animation;

//   ValueNotifier<bool> isExpanded = ValueNotifier<bool>(false);
//   @override
//   initState() {
//     super.initState();

//     _controller = AnimationController(
//       duration: const Duration(milliseconds: 300),
//       vsync: this,
//     );
//     _animation = CurvedAnimation(parent: _controller!, curve: Curves.easeIn);
//   }

//   @override
//   Widget build(BuildContext context) {
//     return InkWell(
//       borderRadius: BorderRadius.circular(8.r),
//       onTap: () {
//         if (isExpanded.value) {
//           _controller?.reverse().then((value) {
//             isExpanded.value = false;
//           });
//         } else {
//           _controller?.forward().then((value) {
//             isExpanded.value = true;
//           });
//         }
//       },
//       child: Container(
//         padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 11.h),
//         decoration: BoxDecoration(
//           color: isAnswerCorrect()
//               ? widget.answer.toString().toLowerCase() != 'unselected answer'
//                   ? null
//                   : ColorConstants.quizIncorrectContainerColor
//               : ColorConstants.quizIncorrectContainerColor,
//           border: Border.all(
//             color: isAnswerCorrect()
//                 ? widget.answer.toString().toLowerCase() != 'unselected answer'
//                     ? ColorConstants.greyBorderColor
//                     : ColorConstants.redBorderColor
//                 : ColorConstants.redBorderColor,
//             width: 2.r,
//           ),
//           borderRadius: BorderRadius.circular(
//             8.r,
//           ),
//         ),
//         child: Column(
//           crossAxisAlignment: CrossAxisAlignment.start,
//           children: [
//             Row(
//               children: [
//                 GenericText(
//                   text: '${widget.questionNumber}. ${widget.title}',
//                   fontSize: 14.sp,
//                   textColor: isAnswerCorrect()
//                       ? widget.answer.toString().toLowerCase() !=
//                               'unselected answer'
//                           ? ColorConstants.greyColor45
//                           : ColorConstants.redTextColorShade2
//                       : ColorConstants.redTextColorShade2,
//                   hasLineHeight: false,
//                 ),
//                 const Spacer(),
//                 CircleAvatar(
//                   radius: 9.r,
//                   backgroundColor: isAnswerCorrect()
//                       ? widget.answer.toString().toLowerCase() !=
//                               'unselected answer'
//                           ? ColorConstants.greenTextColorShade2
//                           : ColorConstants.redTextColorShade2
//                       : ColorConstants.redTextColorShade2,
//                   child: Icon(
//                     isAnswerCorrect()
//                         ? widget.answer.toString().toLowerCase() !=
//                                 'unselected answer'
//                             ? Icons.check
//                             : Icons.close
//                         : Icons.close,
//                     color: ColorConstants.whiteColor,
//                     size: 16.r,
//                   ),
//                 ),
//                 SizedBox(
//                   width: 16.39.w,
//                 ),
//                 ValueListenableBuilder(
//                   valueListenable: isExpanded,
//                   builder: (context, value, child) {
//                     return value
//                         ? RotatedBox(
//                             quarterTurns: 0,
//                             child: CustomSVGPicture.asset(
//                               SvgConstants.dropdownIcon,
//                             ),
//                           )
//                         : CustomSVGPicture.asset(SvgConstants.dropdownIcon);
//                   },
//                 )
//               ],
//             ),
//             FadeTransition(
//               opacity: _animation!,
//               child: ValueListenableBuilder(
//                 valueListenable: isExpanded,
//                 builder: (context, value, child) {
//                   return AnimatedSize(
//                     alignment: Alignment.centerLeft,
//                     duration: const Duration(milliseconds: 300),
//                     curve: Curves.fastOutSlowIn,
//                     child: Container(
//                       child: !value
//                           ? null
//                           : Column(
//                               crossAxisAlignment: CrossAxisAlignment.start,
//                               children: [
//                                 SizedBox(
//                                   height: 8.h,
//                                 ),
//                                 Visibility(
//                                   visible: widget.question != null,
//                                   child: Column(
//                                     mainAxisSize: MainAxisSize.min,
//                                     children: [
//                                       GenericText(
//                                         text:
//                                             (widget.question?.trim() ?? 'N/a'),
//                                         fontSize: 14.sp,
//                                         textColor: isAnswerCorrect()
//                                             ? widget.answer
//                                                         .toString()
//                                                         .toLowerCase() !=
//                                                     'unselected answer'
//                                                 ? ColorConstants
//                                                     .greenTextColorShade2
//                                                 : ColorConstants
//                                                     .redTextColorShade2
//                                             : ColorConstants.redTextColorShade2,
//                                         hasOnTap: true,
//                                         maxLines: 3,
//                                       ),
//                                       SizedBox(
//                                         height: 8.h,
//                                       ),
//                                     ],
//                                   ),
//                                 ),
//                                 Visibility(
//                                   visible: widget.solutionImage != null,
//                                   child: Column(
//                                     mainAxisSize: MainAxisSize.min,
//                                     children: [
//                                       Image.network(
//                                         widget.questionImage
//                                                 .toString()
//                                                 .contains('http')
//                                             ? widget.questionImage ?? 'N/a'
//                                             : Urls.frontEndImageApi.replaceAll(
//                                                 'image',
//                                                 widget.questionImage.toString(),
//                                               ),
//                                         errorBuilder:
//                                             (context, error, stackTrace) =>
//                                                 const GenericText(
//                                           text: 'Something went wrong',
//                                           hasLineHeight: false,
//                                         ),
//                                       ),
//                                     ],
//                                   ),
//                                 ),
//                                 RichText(
//                                   text: TextSpan(
//                                     children: [
//                                       TextSpan(
//                                         text: 'Answer: ',
//                                         style: getSemiBoldStyle(
//                                           fontSize: 14.sp,
//                                           color: ColorConstants.blackColor,
//                                           hasLineHeight: false,
//                                         ),
//                                       ),
//                                       TextSpan(
//                                         text:
//                                             'The correct answer is ${widget.answer}',
//                                         style: getRegularStyle(
//                                           fontSize: 14.sp,
//                                           color: ColorConstants.blackColor,
//                                           hasLineHeight: false,
//                                         ),
//                                       ),
//                                     ],
//                                   ),
//                                 ),
//                                 SizedBox(
//                                   height: 8.h,
//                                 ),
//                                 Visibility(
//                                   visible: widget.solution != null,
//                                   child: Column(
//                                     mainAxisSize: MainAxisSize.min,
//                                     children: [
//                                       HtmlWidget(
//                                         '<b>Solution: </b> ${widget.solution}',
//                                         textStyle: getRegularStyle(
//                                           fontSize: 14.sp,
//                                         ),
//                                       ),
//                                       SizedBox(
//                                         height: 8.h,
//                                       ),
//                                     ],
//                                   ),
//                                 ),
//                                 Visibility(
//                                   visible: widget.solutionImage != null,
//                                   child: Image.network(
//                                     Urls.frontEndImageApi.replaceAll(
//                                       'image',
//                                       widget.solutionImage.toString(),
//                                     ),
//                                     errorBuilder:
//                                         (context, error, stackTrace) =>
//                                             const GenericText(
//                                       text: 'Something went wrong',
//                                       hasLineHeight: false,
//                                     ),
//                                   ),
//                                 )
//                               ],
//                             ),
//                     ),
//                   );
//                 },
//               ),
//             )
//           ],
//         ),
//       ),
//     );
//   }

//   bool isAnswerCorrect() {
//     return widget.selectedAnswer.toString().trim() ==
//         widget.answer.toString().trim();
//   }
// }
