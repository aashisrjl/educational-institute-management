import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/src/notification/model/notification_model.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class NotificationRow extends StatelessWidget {
  final bool showHeader;
  final NotificationModel notification;
  const NotificationRow({
    super.key,
    required this.showHeader,
    required this.notification,
  });

  @override
  Widget build(BuildContext context) {
    var date = DateTime.tryParse(notification.createdAt ?? "");
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (showHeader && date != null)
          Padding(
            padding: EdgeInsets.only(bottom: 12.h),
            child: GenericText(
              text: date.formattedDate(),
              fontSize: 16.sp,
              isBold: true,
              textColor: ColorConstants.blackColor,
            ),
          ),
        Container(
          padding: EdgeInsets.only(bottom: 12.h),
          decoration: const BoxDecoration(
            border: Border(
              bottom: BorderSide(
                color: ColorConstants.blackColor8,
              ),
            ),
          ),
          child: Row(
            children: [
              CircleAvatar(
                radius: 20.r,
                backgroundColor: ColorConstants.secondaryColor,
                child: CustomSVGPicture.asset(SvgConstants.clipBoardIcon,
                    height: 20.w,
                    width: 20.w,
                    color: ColorConstants.backgroundColor),
              ),
              SizedBox(
                width: 12.w,
              ),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    GenericText(
                      text: notification.title ?? "",
                      fontSize: 12.sp,
                      maxLines: 2,
                      isSemiBold: true,
                      textColor: ColorConstants.blackColor64,
                    ),
                    GenericText(
                      text: notification.description ?? "",
                      fontSize: 14.sp,
                      maxLines: 1,
                      isSemiBold: true,
                    ),
                    GenericText(
                      text: date?.timeAgo() ?? "",
                      fontSize: 12.sp,
                      maxLines: 1,
                      isSemiBold: true,
                      textColor: ColorConstants.blackColor80,
                    ),
                  ],
                ),
              ),
              // SizedBox(
              //   width: 4.w,
              // ),
              // CircleAvatar(
              //   backgroundColor: isUnRead
              //       ? ColorConstants.successTextColor
              //       : Colors.transparent,
              //   radius: 4.r,
              // ),
            ],
          ),
        ),
      ],
    );
  }
}
