import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/onboarding/widgets/custom_circular_avatar.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_text.dart';

class CommentWidget extends StatelessWidget {
  final String title;
  final String subTitle;
  final bool isEditable;
  final String description;
  final String? image;
  const CommentWidget({
    super.key,
    this.isEditable = false,
    required this.title,
    required this.subTitle,
    required this.description,
    this.image,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        CustomCircularAvatar(
          image: '',
          type: null,
          onTap: () {},
          width: 35.r,
          padding: 0,
          name: title[0],
        ),
        SizedBox(width: 10.w),
        Flexible(
          child: Container(
            color: ColorConstants.containerColor,
            padding: EdgeInsets.all(10.w),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    GenericText(
                      text: '$title, ',
                      isMedium: true,
                      fontSize: 14,
                      textColor: ColorConstants.greyColor27,
                      hasLineHeight: false,
                    ),
                    // if (isEditable)
                    //   GestureDetector(
                    //     onTap: () {},
                    //     child: SizedBox(
                    //       width: 16.w,
                    //       child: Icon(
                    //         Icons.more_vert_rounded,
                    //         size: 16.h,
                    //       ),
                    //     ),
                    //   ),
                    GenericText(
                      text: subTitle,
                      textColor: ColorConstants.greyColor27,
                    ),
                  ],
                ),
                SizedBox(height: 10.h),
                GenericText(
                  text: description,
                  fontSize: 14,
                  textColor: ColorConstants.greyColor27,
                ),
                if (image != null)
                  GestureDetector(
                    onTap: () {
                      Navigator.push(
                        context,
                        PageRouteBuilder(
                          opaque: false,
                          transitionDuration: const Duration(milliseconds: 500),
                          reverseTransitionDuration:
                              const Duration(milliseconds: 500),
                          barrierColor:
                              ColorConstants.blackColor.withOpacity(0.6),
                          transitionsBuilder:
                              (context, animation, secondaryAnimation, child) =>
                                  FadeTransition(
                            opacity: animation,
                            child: child,
                          ),
                          pageBuilder: (_, __, ___) => GestureDetector(
                            onTap: () {
                              Navigator.pop(context);
                            },
                            onDoubleTap: () {},
                            child: Container(
                              height: MediaQuery.of(context).size.height,
                              width: MediaQuery.of(context).size.width,
                              color: Colors.transparent,
                              child: InteractiveViewer(
                                minScale: 0.1,
                                maxScale: 10,
                                child: GenericNetwrokImage(
                                  imageUrl: image ?? 'N/a',
                                  width: double.infinity,
                                  fit: BoxFit.fitWidth,
                                ),
                              ),
                            ),
                          ),
                        ),
                      );
                    },
                    child: GenericNetwrokImage(
                      fit: BoxFit.fill,
                      imageUrl: image ?? 'N/a',
                    ),
                  ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
