import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ScoreTitleWidget extends StatelessWidget {
  final String text;
  final String iconPath;
  final Color color;
  const ScoreTitleWidget({
    super.key,
    required this.text,
    required this.iconPath,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        CustomSVGPicture.asset(
          iconPath,
          height: 20.h,
          width: 20.w,
          color: color,
        ),
        SizedBox(
          width: 8.w,
        ),
        GenericText(
          text: text,
          fontSize: 16.sp,
          isMedium: true,
          textColor: color,
        )
      ],
    );
  }
}
