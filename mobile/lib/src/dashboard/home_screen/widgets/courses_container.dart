import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/home_screen.dart';
import 'package:sikai/utils/svg_pictures.dart';

class CoursesContainer extends StatelessWidget {
  final String title;
  final String image;
  final void Function()? onTap;
  final String subtitle;
  const CoursesContainer({
    super.key,
    required this.title,
    required this.image,
    this.onTap,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      child: Column(
        children: [
          CoursesWidget(
            title: title,
            image: image,
            subtitle: subtitle,
          ),
        ],
      ),
    );
  }
}

class CoursesWidget extends StatelessWidget {
  final String title;
  final String image;
  final String subtitle;
  const CoursesWidget({
    super.key,
    required this.title,
    required this.image,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    return IntrinsicHeight(
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SizedBox(
            child: Center(
              child: DecoratedBox(
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(13.r),
                  border: Border.all(
                    color: ColorConstants.primaryColor,
                    width: 3.w,
                  ),
                ),
                child: Padding(
                  padding: EdgeInsets.all(2.0.r),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(13.r),
                    child: Image.asset(
                      image,
                      width: 53.r,
                      height: 53.r,
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
              ),
            ),
          ),
          SizedBox(
            width: 8.w,
          ),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                Text(
                  title,
                  style: getSemiBoldStyle(
                    color: ColorConstants.blackColor,
                    fontSize: 14.sp,
                  ),
                ),
                Wrap(
                  spacing: 17.33.w,
                  children: [
                    Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        CustomSVGPicture.asset(
                          SvgConstants.chapterIcon,
                          width: 13.w,
                        ),
                        SizedBox(
                          width: 5.5.w,
                        ),
                        Text(
                          subtitle,
                          style: getMediumStyle(
                            color: ColorConstants.greyTextColor36,
                            fontSize: 12.sp,
                          ),
                        ),
                      ],
                    ),
                  ],
                )
              ],
            ),
          ),
          CoursesButton(
            percentage: 25,
            onTap: () {},
          ),
        ],
      ),
    );
  }
}
