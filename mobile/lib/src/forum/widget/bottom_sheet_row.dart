import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';

class BottomSheetRow extends StatelessWidget {
  final IconData iconData;
  final VoidCallback? onTap;
  final String title;
  const BottomSheetRow({
    super.key,
    required this.iconData,
    this.onTap,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Row(
        children: [
          Icon(
            iconData,
            size: 14.r,
            color: ColorConstants.greyColor45,
          ),
          SizedBox(
            width: 11.w,
          ),
          Text(
            title,
            style: TextStyle(
              fontSize: 14.sp,
              color: ColorConstants.greyColor45,
            ),
          )
        ],
      ),
    );
  }
}
