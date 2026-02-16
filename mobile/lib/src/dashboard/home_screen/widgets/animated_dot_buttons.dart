import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';

class AnimatedDotButton extends StatelessWidget {
  const AnimatedDotButton({
    Key? key,
    required this.sAnimationDuration,
    required this.condition,
  }) : super(key: key);

  final Duration sAnimationDuration;

  final bool condition;

  @override
  Widget build(BuildContext context) {
    return AnimatedContainer(
      curve: Curves.easeInOut,
      duration: sAnimationDuration,
      height: 6.h,
      width: condition ? 16.w : 6.w,
      decoration: BoxDecoration(
        color: ColorConstants.whiteColor,
        borderRadius: BorderRadius.circular(6.r),
      ),
    );
  }
}
