import 'dart:math';

import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/svg_pictures.dart';

class LoaderPaint extends CustomPainter {
  final double percentage;
  final Color? color;

  const LoaderPaint({
    required this.percentage,
    this.color,
  });

  @override
  void paint(Canvas canvas, Size size) {
    Offset center = Offset(size.width / 2, size.height / 2);
    double animatedRadius = size.width / 2;

    Paint animationArch = Paint()
      ..isAntiAlias = true
      ..strokeWidth = 4.w
      ..color = color ?? ColorConstants.primaryColor
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;

    double angle = 2 * pi * percentage / 100 * 1;

    canvas.drawArc(
      Rect.fromCircle(center: center, radius: animatedRadius),
      (-pi / 2),
      angle,
      false,
      animationArch,
    );
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) {
    return true;
  }
}

class AnimatedCircularProgressIndicator extends StatefulWidget {
  final double percentage;
  final Color? color;
  const AnimatedCircularProgressIndicator({
    super.key,
    required this.percentage,
    this.color,
  });

  @override
  State<AnimatedCircularProgressIndicator> createState() =>
      _AnimatedCircularProgressIndicatorState();
}

class _AnimatedCircularProgressIndicatorState
    extends State<AnimatedCircularProgressIndicator> {
  @override
  Widget build(BuildContext context) {
    return Container(
      height: 36.36.w,
      width: 36.36.w,
      decoration: const BoxDecoration(
        shape: BoxShape.circle,
        color: ColorConstants.whiteColor,
      ),
      child: Stack(
        children: [
          Positioned.fill(
            child: CustomPaint(
              painter: LoaderPaint(
                percentage: widget.percentage,
                color: widget.color,
              ),
            ),
          ),
          Center(
            child: CustomSVGPicture.asset(
              SvgConstants.playIcon,
              width: 5.58.w,
              color: widget.color ?? ColorConstants.primaryColor,
            ),
          )
        ],
      ),
    );
  }
}
