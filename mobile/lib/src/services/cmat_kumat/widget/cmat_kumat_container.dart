import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class CmatKumatContainer extends StatelessWidget {
  final String title;
  final String preffixImage;
  final VoidCallback? onTap;
  const CmatKumatContainer({
    super.key,
    required this.title,
    required this.preffixImage,
    this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: EdgeInsets.symmetric(
          vertical: 8.h,
          horizontal: 16.w,
        ),
        decoration: BoxDecoration(
          color: ColorConstants.primaryColor75,
          borderRadius: BorderRadius.circular(10.r),
        ),
        child: Row(
          children: [
            CustomSVGPicture.asset(
              preffixImage,
              width: 80,
            ),
            SizedBox(width: 16.w),
            GenericText(
              text: title,
              textColor: ColorConstants.primaryColor,
              fontSize: 18,
              isSemiBold: true,
            ),
          ],
        ),
      ),
    );
  }
}
