import 'package:flutter/material.dart';
import 'package:sikai/utils/custom_loading/loading_animation.dart';

class LoadingAnimationWidget {
  LoadingAnimationWidget._();

  static Widget loadingAnimation({
    required Color color,
    required double size,
    Key? key,
  }) {
    return LoadingAnimation(
      color: color,
      size: size,
      key: key,
    );
  }
}
