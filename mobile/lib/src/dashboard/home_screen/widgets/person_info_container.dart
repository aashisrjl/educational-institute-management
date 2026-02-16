import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/utils/generic_text.dart';

class PersonInfoContainer extends StatelessWidget {
  const PersonInfoContainer({
    super.key,
    this.prefix,
    required this.text,
    required this.userName,
    this.isNetworkImage = false,
    this.suffix,
  });
  final Widget? prefix;
  final String? text;
  final String? userName;
  final bool isNetworkImage;
  final Widget? suffix;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        if (prefix != null) ...[
          prefix!,
          SizedBox(
            width: 12.w,
          ),
        ],
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            if (text != null) ...[
              GenericText(
                text: text!,
                fontSize: 12.sp,
                textColor: ColorConstants.greyColor45,
                isMedium: true,
                hasLineHeight: false,
              ),
            ],
            SizedBox(
              height: 4.h,
            ),
            GenericText(
              text: userName!,
              fontSize: 16.sp,
              isBold: true,
              hasLineHeight: false,
            ),
          ],
        ),
        const Spacer(),
        if (suffix != null) suffix!,
      ],
    );
  }
}
