import 'package:flutter/material.dart';

import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class GenericButton extends StatelessWidget {
  final String buttonTitle;
  final double? buttonHeight;
  final double? buttonWidth;
  final Color? borderColor;
  final Color? buttonColor;
  final double? buttonRadius;
  final Color? textColor;
  final double? fontSize;
  final VoidCallback onPressed;
  final bool? isSemiBold;
  final bool? isMedium;
  final bool? isBold;
  final bool isdisabled;
  final ShapeBorder? shape;
  final String? suffixIcon;
  final String? preffixIcon;
  const GenericButton({
    super.key,
    required this.buttonTitle,
    this.buttonHeight,
    this.buttonWidth,
    this.borderColor,
    this.buttonColor,
    this.textColor,
    this.fontSize,
    this.buttonRadius,
    required this.onPressed,
    this.isSemiBold = false,
    this.isMedium = false,
    this.isBold = false,
    this.shape,
    this.suffixIcon,
    this.preffixIcon,
    this.isdisabled = false,
  });
  // }) : assert(buttonWidth == null || buttonWidth > 88.0);

  @override
  Widget build(BuildContext context) {
    // ButtonThemeData buttonTheme = ButtonTheme.of(context);
    return MaterialButton(
      elevation: 0,
      shape: shape ??
          RoundedRectangleBorder(
            side: BorderSide(
              width: 1.w,
              color: isdisabled
                  ? ColorConstants.greyBoxColor
                  : borderColor ?? ColorConstants.primaryColor,
            ),
            borderRadius: BorderRadius.circular(buttonRadius?.r ?? 8.r),
          ),
      highlightElevation: 0.0,
      hoverElevation: 0.0,
      height: buttonHeight ?? 50.h,
      onLongPress: isdisabled ? null : () {},
      hoverColor: Colors.transparent,
      highlightColor: Colors.transparent,
      // minWidth: buttonWidth != null ? buttonTheme.minWidth : double.infinity,
      minWidth: buttonWidth ?? double.infinity,
      onPressed: isdisabled ? null : onPressed,
      disabledColor: ColorConstants.greyBoxColor,
      disabledTextColor: ColorConstants.greyTextColor3,
      color: buttonColor ?? ColorConstants.primaryColor,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (preffixIcon != null)
            Container(
              padding: EdgeInsets.only(left: 14.w, right: 14.w),
              child: CustomSVGPicture.asset(
                preffixIcon!,
                height: 14.w,
                width: 14.w,
                color: isdisabled
                    ? ColorConstants.greyTextColor3
                    : ColorConstants.primaryColor,
              ),
            ),
          GenericText(
            text: buttonTitle,
            fontSize: fontSize ?? 16.sp,
            textColor: isdisabled
                ? ColorConstants.greyTextColor3
                : textColor ?? ColorConstants.whiteColor,
            isSemiBold: isSemiBold,
            isMedium: isMedium,
            isBold: isBold,
            hasLineHeight: false,
          ),
          if (suffixIcon != null)
            Container(
              padding: EdgeInsets.only(left: 14.w, right: 14.w),
              child: CustomSVGPicture.asset(
                suffixIcon!,
                height: 14.w,
                width: 14.w,
                color: isdisabled
                    ? ColorConstants.greyTextColor3
                    : ColorConstants.primaryColor,
              ),
            ),
        ],
      ),
    );
  }
}
