import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/font_constants.dart';
import 'package:sikai/utils/svg_pictures.dart';

class FacilitiesContainer extends StatelessWidget {
  const FacilitiesContainer({
    super.key,
    required this.image,
    required this.onTap,
    required this.title,
    this.backgroundColor,
    this.gradientColor,
    this.textColor,
  });
  final Color? backgroundColor;
  final Color? textColor;
  final List<Color>? gradientColor;
  final String title;
  final String image;
  final Function()? onTap;
  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: BoxDecoration(
        // color: ColorConstants.greenButtonColor,
        borderRadius: BorderRadius.circular(8.r),
        gradient: gradientColor != null
            ? LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: gradientColor!,
              )
            : null,
      ),
      // child: Material(
      //   borderRadius: BorderRadius.circular(8.r),
      //   color: backgroundColor ?? Colors.transparent,
      child: InkWell(
        customBorder: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(8.r),
        ),
        splashColor: textColor != null
            ? textColor!.withOpacity(0.3)
            : ColorConstants.greyTextColor65,
        onTap: onTap ?? () {},
        child: Container(
          padding: EdgeInsets.symmetric(vertical: 20.5.h),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              CustomSVGPicture.asset(
                image,
                color: textColor ?? ColorConstants.whiteColor,
                // color: textColor ?? ColorConstants.greenTextColor,

                width: 35.12.w,
              ),
              SizedBox(
                height: 8.h,
              ),
              Text(
                title,
                style: getSemiBoldStyle(
                  fontSize: 14.sp,
                  color: textColor ?? ColorConstants.whiteColor,
                ),
                textAlign: TextAlign.center,
              ),
            ],
          ),
        ),
      ),
      // ),
    );
  }
}
