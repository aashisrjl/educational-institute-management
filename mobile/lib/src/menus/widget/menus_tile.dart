import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class MenusTile extends StatelessWidget {
  final String title;
  final Color? titleColor;
  final String svgIcon;
  final Widget? suffixWidget;
  final Widget? perfixWidet;
  final VoidCallback onPressed;
  final Color? iconColor;
  const MenusTile({
    super.key,
    required this.title,
    this.suffixWidget,
    this.perfixWidet,
    required this.onPressed,
    required this.svgIcon,
    this.titleColor,
    this.iconColor,
  });

  @override
  Widget build(BuildContext context) {
    // return Padding(
    //   padding: EdgeInsets.only(bottom: 35.h),
    //   child: Row(
    //     children: [
    //       Text(title),
    //       const Spacer(),
    //       (suffixWidget != null)
    //           ? suffixWidget!
    //           : const Icon(Icons.keyboard_arrow_right),
    //     ],
    //   ),
    // );
    // return ListTile(
    //   minVerticalPadding: 20.w,
    //   minLeadingWidth: 20.w,
    //   contentPadding: EdgeInsets.zero,
    //   splashColor: Colors.transparent,
    //   hoverColor: Colors.transparent,
    //   focusColor: Colors.transparent,
    //   dense: true,
    //   leading: CustomSVGPicture.asset(
    //     svgIcon,
    //     width: 24.w,
    //     height: 24.w,
    //   ),
    //   onTap: onPressed,
    //   trailing: suffixWidget,
    //   title: Text(title),
    // );
    return InkWell(
      onLongPress: () {},
      onTap: onPressed,
      child: Container(
        color: Colors.transparent,
        padding: EdgeInsets.symmetric(vertical: 20.h),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            CustomSVGPicture.asset(
              svgIcon,
              height: 24.w,
              width: 24.w,
              color: iconColor ?? ColorConstants.greyColor45,
            ),
            SizedBox(width: 20.w),
            GenericText(
              text: title,
              fontSize: 14,
              textColor: titleColor ?? ColorConstants.greyTextColor2,
              hasLineHeight: false,
            ),
            const Spacer(),
            suffixWidget ??
                Icon(
                  Icons.keyboard_arrow_right,
                  color: ColorConstants.greyTextColor2,
                  weight: 10.w,
                ),
          ],
        ),
      ),
    );
  }
}
