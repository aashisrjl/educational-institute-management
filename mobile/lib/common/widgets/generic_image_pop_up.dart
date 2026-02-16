import 'dart:io';

import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../../utils/generic_netwrok_image.dart';
import '../../utils/generic_scaffold.dart';
import '../color_constants.dart';

class GenericImagePopUp extends StatelessWidget {
  final bool isNetworkImage;
  final double? imageHeight;
  final double? imageWidth;
  final String imagePath;

  const GenericImagePopUp({
    super.key,
    required this.isNetworkImage,
    required this.imagePath,
    this.imageHeight,
    this.imageWidth,
  });

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      child: GestureDetector(
        onTap: () => showDialog(
          context: context,
          builder: (context) => Padding(
            padding: EdgeInsets.symmetric(horizontal: 14.w),
            child: Center(
              child: Stack(
                children: [
                  isNetworkImage
                      ? GenericNetwrokImage(
                          borderRadius: 12.r,
                          height: ScreenUtil.defaultSize.height * 0.8.h,
                          width: double.infinity,
                          fit: BoxFit.contain,
                          imageUrl: imagePath,
                        )
                      : Image(
                          image: FileImage(File(imagePath)),
                          height: ScreenUtil.defaultSize.height * 0.8.h,
                          width: double.infinity,
                          fit: BoxFit.cover,
                          loadingBuilder: (context, child, loadingProgress) {
                            if (loadingProgress == null) {
                              return child;
                            }
                            return CircularProgressIndicator(
                              value: loadingProgress.cumulativeBytesLoaded
                                      .toDouble() ??
                                  0.0,
                            );
                          },
                        ),
                  Positioned(
                    right: 8.w,
                    top: 8.h,
                    child: GestureDetector(
                      onTap: () {
                        Navigator.pop(context);
                      },
                      child: Container(
                        decoration: const BoxDecoration(
                          shape: BoxShape.circle,
                          color: ColorConstants.redColor,
                        ),
                        child: Icon(
                          Icons.close_rounded,
                          color: ColorConstants.whiteColor,
                          size: 30.r,
                        ),
                      ),
                    ),
                  )
                ],
              ),
            ),
          ),
        ),
        child: isNetworkImage
            ? GenericNetwrokImage(
                borderRadius: 12.r,
                height: imageHeight ?? 130.r,
                width: imageWidth ?? double.infinity,
                fit: BoxFit.cover,
                imageUrl: imagePath,
              )
            : Image(
                image: FileImage(File(imagePath)),
                height: imageHeight ?? 100.r,
                width: imageWidth ?? 100.r,
                fit: BoxFit.cover,
                loadingBuilder: (context, child, loadingProgress) {
                  if (loadingProgress == null) {
                    return child;
                  }
                  return CircularProgressIndicator(
                    value:
                        loadingProgress.cumulativeBytesLoaded.toDouble() ?? 0.0,
                  );
                },
              ),
      ),
    );
  }
}
