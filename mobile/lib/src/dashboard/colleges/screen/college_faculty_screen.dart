import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/color_extensions.dart';
import 'package:sikai/src/dashboard/colleges/model/univesity_faculty_model.dart';
import 'package:sikai/src/dashboard/colleges/screen/college_advertisement.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';

class CollegeFacultyScreen extends StatelessWidget {
  final List<Faculty>? faculty;
  final String title;
  const CollegeFacultyScreen({
    super.key,
    required this.faculty,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    var size = MediaQuery.of(context).size;
    double itemHeight = (size.height - kToolbarHeight - 24.h) / 6;
    double itemWidth = size.width / 2;
    return (faculty?.length ?? 0) == 0
        ? const EmptyStateWidget()
        : GridView.builder(
            shrinkWrap: true,
            // physics: const NeverScrollableScrollPhysics(),
            gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisSpacing: 14.w,
              mainAxisSpacing: 14.h,
              crossAxisCount: 2,
              childAspectRatio: itemWidth / itemHeight,
            ),
            itemCount: faculty?.length ?? 0,
            itemBuilder: (BuildContext context, int index) {
              return ReusableCardWidget(
                title: title,
                faculty: faculty?[index],
              );
            },
            padding: EdgeInsets.symmetric(vertical: 10.h),
          );
  }
}

class ReusableCardWidget extends StatelessWidget {
  final String title;
  final Faculty? faculty;
  const ReusableCardWidget({
    super.key,
    required this.title,
    required this.faculty,
  });

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: BoxDecoration(
        boxShadow: [
          BoxShadow(
            offset: Offset(0.w, 20.h),
            blurRadius: 50.r,
            color: ColorConstants.blackColor8,
          ),
        ],
      ),
      child: Material(
        borderRadius: BorderRadius.circular(10.r),
        color: Colors.white,
        child: InkWell(
          splashColor: ColorConstants.lightPrimaryColor,
          borderRadius: BorderRadius.circular(10.r),
          onTap: () => navigate(
            context,
            TopCollegesAdvertisment(
              title: title,
              facilityCode: faculty?.id.toString() ?? 'N/a',
            ),
          ),
          child: Padding(
            padding: EdgeInsets.symmetric(
              horizontal: 10.w,
              vertical: 16.h,
            ),
            child: IntrinsicWidth(
              child: Column(
                children: [
                  Row(
                    children: [
                      Container(
                        width: 32.w,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(7.r),
                          color: HexColor('${faculty?.colorCode}'),
                        ),
                        child: Padding(
                          padding: EdgeInsets.symmetric(
                            horizontal: 5.w,
                            vertical: 4.h,
                          ),
                          child: CustomSVGPicture.asset(
                            SvgConstants.coursesIcon,
                            height: 24.r,
                            width: 24.r,
                            color: ColorConstants.whiteColor,
                          ),
                        ),
                      ),
                      SizedBox(
                        width: 16.w,
                      ),
                      Flexible(
                        child: GenericText(
                          text: faculty?.code ?? 'N/a',
                          fontSize: 16.sp,
                          maxLines: 1,
                          isSemiBold: true,
                          hasLineHeight: false,
                        ),
                      ),
                    ],
                  ),
                  SizedBox(
                    height: 22.h,
                  ),
                  SizedBox(
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      crossAxisAlignment: CrossAxisAlignment.center,
                      children: [
                        RichText(
                          text: TextSpan(
                            text: (int.tryParse(
                                      faculty?.collegeCount.toString() ?? '0',
                                    ) ??
                                    0)
                                .toString(),
                            style: getBoldStyle(
                              fontSize: 14.sp,
                              hasLineHeight: false,
                              color: ColorConstants.greyTextColor36,
                            ),
                            children: [
                              TextSpan(
                                text: (int.tryParse(
                                              faculty?.collegeCount
                                                      .toString() ??
                                                  '0',
                                            ) ??
                                            0) ==
                                        1
                                    ? ' College'
                                    : ' Colleges',
                                style: getRegularStyle(
                                  fontSize: 14.sp,
                                  hasLineHeight: false,
                                  color: ColorConstants.greyTextColor36,
                                ),
                              ),
                            ],
                          ),
                        ),
                        RotatedBox(
                          quarterTurns: -1,
                          child: CustomSVGPicture.asset(
                            SvgConstants.dropdownIcon,
                            color: ColorConstants.greyTextColor36,
                            height: 8.r,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
