import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/widgets/custom_backgound.dart';

class StackedBackground extends StatelessWidget {
  const StackedBackground({
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        CustomClipperBackground(
          opacity: 0.6,
          height: 120.h,
          color: ColorConstants.primaryColor,
        ),
        CustomClipperBackground(
          opacity: 0.7,
          height: 110.h,
          color: ColorConstants.primaryColor,
        ),
        CustomClipperBackground(
          opacity: 1,
          height: 100.h,
          color: ColorConstants.primaryColor,
        ),
      ],
    );
  }
}
