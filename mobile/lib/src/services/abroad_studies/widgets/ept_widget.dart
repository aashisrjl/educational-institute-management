import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';

final eptList = [
  {
    'name': 'IELTS',
    'image': PngConstants.ieltsImage,
  },
  {
    'name': 'PTE',
    'image': PngConstants.pteImage,
  },
  {
    'name': 'SAT',
    'image': PngConstants.satImage,
  },
  {
    'name': 'TOFEL',
    'image': PngConstants.toeflImage,
  },
];

class EptWidget extends StatelessWidget {
  // final String text;
  // final String image;
  const EptWidget({
    super.key,
    // required this.text,
    // required this.image,
  });

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      clipBehavior: Clip.none,
      child: Row(
        children: eptList
            .map(
              (e) => Padding(
                padding: EdgeInsets.symmetric(
                  horizontal: 6.w,
                ),
                child: Container(
                  decoration: BoxDecoration(
                    color: ColorConstants.whiteColor,
                    borderRadius: BorderRadius.circular(8.r),
                    boxShadow: [
                      BoxShadow(
                        color: ColorConstants.blackColor.withOpacity(0.1),
                        offset: const Offset(1, 1),
                        blurRadius: 24.r,
                        spreadRadius: 1.r,
                      ),
                    ],
                  ),
                  padding: EdgeInsets.all(20.w),
                  child: Column(
                    children: [
                      // CustomSVGPicture.asset(image),
                      Image.asset(
                        e['image'].toString(),
                        width: 42.w,
                        height: 42.w,
                      ),
                      SizedBox(height: 8.h),
                      GenericText(
                        text: e['name'].toString(),
                        fontSize: 10,
                        isSemiBold: true,
                      ),
                    ],
                  ),
                ),
              ),
            )
            .toList(),
      ),
    );
  }
}
