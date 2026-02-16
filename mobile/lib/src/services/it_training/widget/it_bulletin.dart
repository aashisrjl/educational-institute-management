import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/html_parser.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_text.dart';

class ItBulletin extends StatelessWidget {
  final EdgeInsetsGeometry? padding;
  final bool hasBorder;
  final Color? borderColor;
  final String title;
  final void Function()? onTap;
  final bool hasBulletin;
  final bool hasLineHeight;
  final String? thumbnail;
  const ItBulletin({
    super.key,
    this.padding,
    required this.hasBorder,
    required this.title,
    this.borderColor,
    this.onTap,
    this.hasBulletin = true,
    this.hasLineHeight = true,
    this.thumbnail,
  }) : assert(
          (hasBorder && borderColor == null) ||
              (hasBorder && borderColor != null) ||
              (!hasBorder && borderColor == null),
        );

  @override
  Widget build(BuildContext context) {
    return InkWell(
      borderRadius: BorderRadius.circular(8.r),
      onTap: onTap,
      child: Container(
        padding: padding ??
            EdgeInsets.only(right: 5.h, top: 10.w, bottom: 10.w, left: 5),
        decoration: BoxDecoration(
          border: hasBorder
              ? Border.all(
                  color: borderColor ?? ColorConstants.greyBorderColor,
                )
              : null,
          borderRadius: hasBorder ? BorderRadius.circular(8.r) : null,
        ),
        child: ListTile(
          leading: CircleAvatar(
            backgroundColor: ColorConstants.lightPrimaryColor,
            child: ClipRRect(
              borderRadius: BorderRadius.circular(306.r),
              child: GenericNetwrokImage(
                imageUrl: thumbnail != null
                    ? Urls.frontEndMediaImageApi.replaceAll(
                        'image',
                        thumbnail?.split('media').last ?? 'N/a',
                      )
                    : 'N/a',
                width: 50.r,
                height: 50.r,
                fit: BoxFit.cover,
                errorWidget: Center(
                  child: GenericText(
                    text: title[0].capitalizeFirstWord,
                    textColor: ColorConstants.primaryColor,
                    isSemiBold: true,
                  ),
                ),
              ),
            ),
          ),
          contentPadding: EdgeInsets.zero,
          dense: true,
          visualDensity: VisualDensity.comfortable,
          title: GenericText(
            text: title,
            fontSize: 14.sp,
            textColor: ColorConstants.greyTextColor36,
            hasLineHeight: hasLineHeight,
          ),
        ),
      ),
    );
  }
}
