// import 'dart:math';
// import 'package:flutter/material.dart';
// import 'package:flutter_screenutil/flutter_screenutil.dart';
// import 'package:flutter_svg/flutter_svg.dart';
// import 'package:sikai/common/color_constants.dart';
// import 'package:sikai/common/image_constants.dart';

// class CustomCircularProgressButton extends StatefulWidget {
//   final double? percentage;
//   final double? width;
//   // final int? phase;
//   final VoidCallback onTap;
//   const CustomCircularProgressButton({
//     super.key,
//     required this.percentage,
//     required this.width,
//     // required this.phase,
//     required this.onTap,
//   });

//   @override
//   State<CustomCircularProgressButton> createState() =>
//       _CustomCircularProgressButtonState();
// }

// class _CustomCircularProgressButtonState
//     extends State<CustomCircularProgressButton> {
//   @override
//   void initState() {
//     super.initState();
//     // _percentage.value = widget.percentage!;
//   }

//   // final ValueNotifier<double> _percentage = ValueNotifier<double>(0.0);
//   @override
//   Widget build(BuildContext context) {
//     return SizedBox(
//       width: widget.width,
//       height: widget.width,
//       child: Center(
//         child: Stack(
//           children: [
//             Center(
//               child: SizedBox(
//                 height: getDynamicWidth(
//                   initialWidth: widget.width,
//                   phase: WidthDifference.outerCircle,
//                 ),
//                 width: getDynamicWidth(
//                   initialWidth: widget.width,
//                   phase: WidthDifference.outerCircle,
//                 ),
//                 child: CircularProgressIndicator(
//                   value: getValueFromPercentage(
//                     initialValue: widget.percentage! / 100,
//                   ),
//                   strokeWidth: 30.r,
//                   color: ColorConstants.whiteColor,
//                 ),
//               ),
//             ),
//             Center(
//               child: SizedBox(
//                 height: getDynamicWidth(
//                   initialWidth: widget.width,
//                   phase: WidthDifference.innerCircle,
//                 ),
//                 width: getDynamicWidth(
//                   initialWidth: widget.width,
//                   phase: WidthDifference.innerCircle,
//                 ),
//                 child: Transform.rotate(
//                   angle: 2 * pi + 0.04,
//                   child: CircularProgressIndicator(
//                     value: getValueFromPercentage(
//                       initialValue: widget.percentage! / 100 -
//                           (widget.percentage! >= 100 ? 0 : 0.010),
//                     ),
//                     strokeWidth: 28.r,
//                     color: ColorConstants.primaryColor,
//                   ),
//                 ),
//               ),
//             ),
//             Center(
//               child: Container(
//                 height: getDynamicWidth(
//                   initialWidth: widget.width,
//                   phase: WidthDifference.child,
//                 ),
//                 width: getDynamicWidth(
//                   initialWidth: widget.width,
//                   phase: WidthDifference.child,
//                 ),
//                 decoration: const BoxDecoration(
//                   shape: BoxShape.circle,
//                   color: ColorConstants.whiteColor,
//                 ),
//                 child: InkWell(
//                   overlayColor: MaterialStateProperty.all(Colors.transparent),
//                   child: Center(
//                     child: SizedBox(
//                       width: 24.w,
//                       child: CustomSVGPicture.asset(
//                         ImageConstants.arrowRight,
//                       ),
//                     ),
//                   ),
//                   onTap: () {
//                     // _percentage.value =
//                     //     getPercentageValue(initialValue: _percentage.value) ??
//                     //         0.0;
//                     // // if (_percentage.value > 100) {
//                     // //   _percentage.value = 100 / widget.phase!;
//                     // // }
//                     widget.onTap();
//                   },
//                 ),
//               ),
//             ),
//           ],
//         ),
//       ),
//     );
//   }

//   double? getPercentageValue({
//     required double initialValue,
//   }) {
//     double individualPhaseValue = 100 / 3;
//     if (initialValue == individualPhaseValue) {
//       return initialValue + individualPhaseValue;
//     } else if (initialValue < individualPhaseValue) {
//       double correction = individualPhaseValue - initialValue;
//       return initialValue + correction + individualPhaseValue;
//     } else if (initialValue > individualPhaseValue) {
//       double correction = initialValue - individualPhaseValue;
//       double phaseValue = initialValue + correction + individualPhaseValue;

//       return phaseValue > 100
//           ? (initialValue + correction)
//           : (initialValue + correction + individualPhaseValue);
//     }
//     return null;
//   }

//   double? getValueFromPercentage({required double initialValue}) {
//     return initialValue;
//   }

//   getDynamicWidth({double? initialWidth, required WidthDifference? phase}) {
//     switch (phase) {
//       case WidthDifference.outerCircle:
//         return initialWidth;
//       case WidthDifference.innerCircle:
//         return initialWidth! - 1.w;
//       case WidthDifference.child:
//         return initialWidth! - 16.61.w;
//       default:
//     }
//   }
// }

// enum WidthDifference { innerCircle, outerCircle, child }
