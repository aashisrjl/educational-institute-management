import 'package:flutter/material.dart';
import 'package:sikai/src/auth/widgets/custom_wave_clipper_widget.dart';

class CustomClipperBackground extends StatelessWidget {
  final double opacity;
  final double height;
  final Color color;
  const CustomClipperBackground({
    super.key,
    required this.opacity,
    required this.height,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Opacity(
      opacity: opacity,
      child: ClipPath(
        clipper: CustomWaveClipper(),
        child: Container(
          color: color,
          height: height,
        ),
      ),
    );
  }
}
