import 'dart:math';

import 'package:flutter/material.dart';

import 'package:sikai/common/common_export.dart';

class LoadingPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    var radius = 10.0;
    double centerX = size.width / 2;
    double centerY = size.height / 2;
    Paint paint = Paint()
      ..color = ColorConstants.whiteColor
      ..style = PaintingStyle.fill;
    int numberOfDots = 6;
    double radiantStep = 2 * pi / numberOfDots;
    for (int i = 0; i < numberOfDots; i++) {
      canvas.drawCircle(
        Offset(
          centerX + sin(i * radiantStep) * radius,
          centerY + cos(i * radiantStep) * radius,
        ),
        radius,
        paint
          ..color = i == 0
              ? ColorConstants.darkBlue
              : i == 1
                  ? ColorConstants.redBorderColor
                  : i == 2
                      ? ColorConstants.greenTextColor
                      : i == 3
                          ? ColorConstants.blueTextColor
                          : i == 4
                              ? ColorConstants.yellowButtonColor
                              : i == 5
                                  ? ColorConstants.bottomNavigationBarItemColor
                                  : i == 6
                                      ? ColorConstants.redBorderColor
                                      : Colors.red,
      );
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) {
    return false;
  }
}

class ForegroundPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    var paint = Paint()
      ..color = ColorConstants.whiteColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = 5
      ..strokeCap = StrokeCap.round;
    var center = Offset(size.width / 2, size.height / 2);
    var rect = Rect.fromCircle(center: center, radius: 20);

    canvas.drawArc(rect, 0, 60 * pi / 180, false, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) {
    return false;
  }
}
