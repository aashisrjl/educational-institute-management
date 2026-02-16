import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/font_constants.dart';
import 'package:sikai/common/image_constants.dart';
import 'package:sikai/utils/svg_pictures.dart';

class CustomAppBar extends StatelessWidget {
  final String? title;
  final VoidCallback? onTap;
  final VoidCallback? onTitleTap;
  final bool isPop;
  const CustomAppBar({
    super.key,
    this.onTap,
    this.title,
    this.isPop = true,
    this.onTitleTap,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Visibility(
          visible: isPop,
          child: DecoratedBox(
            decoration: const BoxDecoration(
              shape: BoxShape.circle,
            ),
            child: Material(
              color: Colors.transparent,
              shape: const CircleBorder(),
              child: InkWell(
                splashColor: ColorConstants.primaryColor,
                onTap: onTap ??
                    () {
                      Navigator.pop(context);
                    },
                customBorder: const CircleBorder(),
                child: Padding(
                  padding: const EdgeInsets.all(8.0),
                  child: Ink(
                    decoration: const BoxDecoration(shape: BoxShape.circle),
                    child: RotatedBox(
                      quarterTurns: 0,
                      child: CustomSVGPicture.asset(
                        // theme: const SvgTheme(currentColor: Colors.white),
                        SvgConstants.arrowRight,
                        width: 15.58.sp,
                        color: ColorConstants.whiteColor,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        TextButton(
          style: TextButton.styleFrom(
            padding: EdgeInsets.zero,
            minimumSize: const Size(50, 30),
            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
            alignment: Alignment.centerRight,
          ),
          onPressed: onTitleTap ?? () {},
          child: Text(
            title ?? '',
            style: getSemiBoldStyle(
              fontSize: 14.sp,
              color: ColorConstants.whiteColor,
            ),
          ),
        ),
      ],
    );
  }
}
