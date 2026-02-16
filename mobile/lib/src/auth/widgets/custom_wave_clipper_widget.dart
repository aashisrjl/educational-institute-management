import 'package:flutter/material.dart';

class CustomWaveClipper extends CustomClipper<Path> {
  @override
  Path getClip(Size size) {
    try {
      var path = Path();
      path.lineTo(-10, size.height * .3);
      var firstStart = Offset(size.width * .13, size.height * .8);
      var firstEnd = Offset(size.width * .6, size.height * .78);
      path.quadraticBezierTo(
        firstStart.dx,
        firstStart.dy,
        firstEnd.dx,
        firstEnd.dy,
      );

      var secondStart = Offset(size.width * .9, size.height * .80);
      var secondEnd = Offset(size.width, size.height);
      path.quadraticBezierTo(
        secondStart.dx,
        secondStart.dy,
        secondEnd.dx,
        secondEnd.dy,
      );

      path.lineTo(size.width, 0);
      path.close();
      return path;
    } catch (e) {
      throw UnimplementedError();
    }
  }

  @override
  bool shouldReclip(covariant CustomClipper<Path> oldClipper) {
    return true;
  }
}
