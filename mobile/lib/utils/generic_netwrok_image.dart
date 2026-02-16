import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/urls.dart';

class GenericNetwrokImage extends StatelessWidget {
  final String? cacheKey;
  final String imageUrl;
  final double? height;
  final double? width;
  final double? borderRadius;
  final BoxFit fit;
  final FilterQuality filterQuality;
  final Widget? errorWidget;
  final Widget? placeHolderWidget;
  const GenericNetwrokImage({
    super.key,
    required this.imageUrl,
    this.fit = BoxFit.cover,
    this.filterQuality = FilterQuality.high,
    this.height,
    this.width,
    this.errorWidget,
    this.placeHolderWidget,
    this.borderRadius,
    this.cacheKey,
  });

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius ?? 8.r),
      child: CachedNetworkImage(
        cacheKey: cacheKey,
        imageUrl: imageUrl.contains("http")
            ? imageUrl
            : Urls.frontEndImageApi.replaceAll("/image", imageUrl),
        fit: fit,
        height: height,
        width: width,
        filterQuality: filterQuality,
        errorWidget: (context, url, error) =>
            errorWidget ??
            Image.asset(
              PngConstants.placeholderImage,
              fit: fit,
              height: height,
              width: width,
              filterQuality: filterQuality,
            ),
        placeholder: (context, url) =>
            Center(
              child: placeHolderWidget ??
              const CircularProgressIndicator(
                color: ColorConstants.primaryColor,
              ),
            ),
      ),
    );
  }
}
