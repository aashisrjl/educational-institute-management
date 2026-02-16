import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

class CustomSVGPicture {
  static SvgPicture asset(
    String assetName, {
    double? width,
    double? height,
    Color? color,
    BoxFit fit = BoxFit.contain,
    Clip clipBehavior = Clip.hardEdge,
    BlendMode? blendMode,
  }) {
    return SvgPicture.asset(
      assetName,
      height: height,
      width: width,
      colorFilter: color != null
          ? ColorFilter.mode(color, blendMode ?? BlendMode.srcIn)
          : null,
      clipBehavior: clipBehavior,
      fit: fit,
    );
  }
}
