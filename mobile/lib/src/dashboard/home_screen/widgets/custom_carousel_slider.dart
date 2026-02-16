import 'package:carousel_slider/carousel_slider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/image_constants.dart';
import 'package:sikai/src/advertisement_slider/model/advertisement_model.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/animated_dot_buttons.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/url_launcher.dart';

class CustomCarosuelSlider extends StatefulWidget {
  // final List<CustomAdvertisement> customAdvertisements;
  final List<AdvertisementData> customAdvertisements;

  const CustomCarosuelSlider({
    super.key,
    required this.customAdvertisements,
  });

  @override
  State<CustomCarosuelSlider> createState() => _CustomCarosuelSliderState();
}

class _CustomCarosuelSliderState extends State<CustomCarosuelSlider> {
  int initialCorosoulIndex = 0;
  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: double.infinity,
      child: Stack(
        children: [
          CarouselSlider(
            items: widget.customAdvertisements
                .map(
                  (e) => Stack(
                    children: [
                      Container(
                        margin: EdgeInsets.symmetric(horizontal: 0.w),
                        // decoration: BoxDecoration(
                        //   borderRadius: BorderRadius.circular(20.r),
                        //   image: DecorationImage(
                        //     image: NetworkImage(

                        //     ),
                        //     fit: BoxFit.cover,
                        //   ),

                        // ),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(20.r),
                        ),
                        child: GestureDetector(
                          onTap: e.adLink != null
                              ? () {
                                  launchInBrowser(
                                    Uri.parse(
                                      e.adLink!,
                                    ),
                                  );
                                }
                              : null,
                          child: GenericNetwrokImage(
                            imageUrl: e.banner ?? '',
                            fit: BoxFit.cover,
                            errorWidget: Container(
                              margin: EdgeInsets.symmetric(horizontal: 0.w),
                              padding: EdgeInsets.symmetric(horizontal: 10.w),
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(20.r),
                                color: ColorConstants.blueButtonColor,
                                image: const DecorationImage(
                                  image: AssetImage(
                                    PngConstants.sikaiAdsComingSoon,
                                  ),
                                  fit: BoxFit.fill,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                )
                .toList(),
            options: CarouselOptions(
              height: 180.h,
              viewportFraction: 1,
              enlargeCenterPage: true,
              autoPlay: true,
              aspectRatio: 16 / 9,
              autoPlayAnimationDuration: const Duration(
                milliseconds: 500,
              ),
              onPageChanged: (value, changedReason) {
                initialCorosoulIndex = value;

                setState(() {});
              },
            ),
          ),
          Positioned(
            bottom: 14.11.h,
            right: 0,
            left: 0,
            child: SizedBox(
              width: ScreenUtil.defaultSize.width,
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                mainAxisAlignment: MainAxisAlignment.center,
                children: widget.customAdvertisements
                    .map(
                      (e) => Container(
                        padding: EdgeInsets.only(right: 4.w),
                        child: AnimatedDotButton(
                          sAnimationDuration: const Duration(
                            milliseconds: 500,
                          ),
                          condition:
                              widget.customAdvertisements.toList().indexOf(e) ==
                                  initialCorosoulIndex % 10,
                        ),
                      ),
                    )
                    .toList()
                    .sublist(
                      0,
                      widget.customAdvertisements.length >= 10
                          ? 10
                          : widget.customAdvertisements.length,
                    ), //[1,11)
              ),
            ),
          ),
        ],
      ),
    );
  }
}
