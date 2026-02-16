import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

enum ImageExtension {
  svg,
  png,
}

class CustomCircularAvatar extends StatelessWidget {
  final String? image;
  final String? name;
  final ImageExtension? type;
  final double? border;
  final Function()? onTap;
  final double? width;
  final double? padding;
  final Color? backGroundColor;

  const CustomCircularAvatar({
    super.key,
    this.type,
    required this.image,
    this.name,
    this.border,
    this.onTap,
    this.width,
    this.padding,
    this.backGroundColor,
  });

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: const BoxDecoration(
        shape: BoxShape.circle,
      ),
      child: Material(
        color: Colors.transparent,
        shape: const CircleBorder(),
        child: InkWell(
          splashColor: ColorConstants.greyColor45,
          onTap: onTap ?? () {},
          customBorder: const CircleBorder(),
          child: Padding(
            padding: EdgeInsets.all(padding ?? 8.0.r),
            child: Ink(
              decoration: const BoxDecoration(shape: BoxShape.circle),
              width: width,
              child: type == ImageExtension.svg
                  ? CustomSVGPicture.asset(
                      image!,
                      width: width,
                      height: width,
                    )
                  : (type == ImageExtension.png)
                      ? Image.asset(
                          image!,
                          width: width,
                          height: width,
                        )
                      : (image != null &&
                              (image!.length == 1 || image!.length == 3))
                          ? Container(
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(50.r),
                                color: backGroundColor ??
                                    ColorConstants.primaryColor,
                              ),
                              width: width,
                              height: width,
                              child: Center(
                                child: GenericText(
                                  text: image.toString().toUpperCase(),
                                  fontSize: image!.length == 1 ? 16 : 14,
                                  isMedium: true,
                                  textColor: ColorConstants.whiteColor,
                                  hasLineHeight: false,
                                ),
                              ),
                            )
                          : ClipRRect(
                              borderRadius: BorderRadius.circular(50.r),
                              child: GenericNetwrokImage(
                                imageUrl: image ?? "N/A",
                                fit: BoxFit.cover,
                                width: width,
                                height: width,
                                errorWidget: Container(
                                  decoration: BoxDecoration(
                                    borderRadius: BorderRadius.circular(50.r),
                                    color: backGroundColor ??
                                        ColorConstants.primaryColor,
                                  ),
                                  width: width,
                                  height: width,
                                  child: Center(
                                    child: GenericText(
                                      text: name?.toUpperCase()[0] ?? 'N/a',
                                      fontSize: name!.length == 1 ? 16 : 14,
                                      isMedium: true,
                                      textColor: ColorConstants.whiteColor,
                                      hasLineHeight: false,
                                    ),
                                  ),
                                ),
                              ),
                            ),
            ),
          ),
        ),
      ),
    );
  }
}
