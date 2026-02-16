import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';

class LinearProgressIndicatorPainter extends CustomPainter {
  final double progress;

  LinearProgressIndicatorPainter(this.progress);

  @override
  void paint(Canvas canvas, Size size) {
    var paintBackground = Paint()
      ..color = ColorConstants.linearProgressIndicatorBackgroundColor
      ..strokeWidth = 6.0.r
      ..strokeCap = StrokeCap.round
      ..style = PaintingStyle.stroke;
    var backStartPoint = Offset(0, size.height / 2);
    var backEndPoint = Offset(size.width, size.height / 2);

    canvas.drawLine(backStartPoint, backEndPoint, paintBackground);
    var paintForeground = Paint()
      ..color = ColorConstants.primaryColor
      ..strokeWidth = 6.0.r
      ..strokeCap = StrokeCap.round
      ..style = PaintingStyle.stroke;

    var startPoint = Offset(0, size.height / 2);
    var endPoint = Offset(size.width * progress, size.height / 2);

    canvas.drawLine(startPoint, endPoint, paintForeground);
  }

  @override
  bool shouldRepaint(LinearProgressIndicatorPainter oldDelegate) {
    return oldDelegate.progress != progress;
  }
}
