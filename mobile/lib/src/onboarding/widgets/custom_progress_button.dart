import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/image_constants.dart';
import 'package:sikai/utils/svg_pictures.dart';

class AnimatedProgressButton extends AnimatedWidget {
  AnimatedProgressButton({
    Key? key,
    Animation<double>? animation,
    this.onPressed,
    required this.height,
    this.strokeWidth = 25,
  }) : super(
          key: key,
          listenable: animation!,
        );
  final Function()? onPressed;
  final double height;
  final double? strokeWidth;

  @override
  Widget build(BuildContext context) {
    Animation<double> animation = listenable as Animation<double>;
    return SizedBox(
      width: height,
      height: height,
      child: Stack(
        alignment: Alignment.center,
        children: [
          SizedBox(
            height: height,
            width: height,
            child: CircularProgressIndicator(
              strokeWidth: strokeWidth!,
              value: animation.value,
              color: ColorConstants.primaryColor,
            ),
          ),
          SizedBox(
            height: height,
            width: height,
            child: Transform.rotate(
              angle: animation.value >= 1 ? 0 : 2 * pi + 0.04,
              child: CircularProgressIndicator(
                strokeWidth: strokeWidth! - 3,
                value: animation.value - (animation.value >= 1 ? 0 : 0.013),
                color: ColorConstants.primaryColor,
                // backgroundColor: Colors.red,
              ),
            ),
          ),
          InkWell(
            splashColor: Colors.transparent,
            overlayColor: const WidgetStatePropertyAll(Colors.transparent),
            onTap: onPressed ?? () {},
            child: Container(
              height: height / 1.2,
              decoration: BoxDecoration(
                color: ColorConstants.backgroundColor,
                border: Border.all(
                  width: 2.w,
                  color: ColorConstants.primaryColor,
                ),
                shape: BoxShape.circle,
              ),
              child: Center(
                child: SizedBox(
                  width: 24.w,
                  child: CustomSVGPicture.asset(
                    SvgConstants.arrowRight,
                    width: 24.w,
                    color: ColorConstants.primaryColor,
                  ),
                ),
              ),
            ),
          )
        ],
      ),
    );
  }
}
