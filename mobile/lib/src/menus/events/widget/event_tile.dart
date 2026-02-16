import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';

class EventTile extends StatelessWidget {
  const EventTile({super.key});

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(4.r),
        border: Border.all(
          width: 1.sp,
          color: ColorConstants.tileBorderColor,
        ),
      ),
      child: Row(
        children: [
          Container(
            padding: EdgeInsets.symmetric(
              vertical: 10.h,
              horizontal: 16.w,
            ),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(4.r),
              color: ColorConstants.primaryColor,
              border: Border.all(
                width: 0.5,
                color: ColorConstants.primaryColor,
              ),
            ),
            child: Column(
              children: [
                Text(
                  '20',
                  style: getBoldStyle(
                    fontSize: 16.sp,
                    color: ColorConstants.greyColor100,
                  ),
                ),
                SizedBox(height: 5.h),
                Text(
                  'NOV',
                  style: getMediumStyle(
                    fontSize: 12.sp,
                    color: ColorConstants.greyColor100,
                  ),
                ),
              ],
            ),
          ),
          SizedBox(width: 24.w),
          Flexible(
            child: Text(
              'Event callender is comming soon.',
              style: getRegularStyle(
                fontSize: 14.sp,
                color: ColorConstants.greyTextColor36,
              ),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
          )
        ],
      ),
    );
  }
}
