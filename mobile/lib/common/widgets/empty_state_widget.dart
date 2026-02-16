import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class EmptyStateWidget extends StatelessWidget {
  final String? message;
  const EmptyStateWidget({super.key, this.message});

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          CustomSVGPicture.asset(SvgConstants.emptyImage),
          SizedBox(height: 10.h),
          const GenericText(
            text: 'There are no items here',
            fontSize: 16,
            isMedium: true,
            textColor: ColorConstants.primaryColor,
          ),
          SizedBox(
            height: 10.h,
          ),
          GenericText(
            text: message ?? "Please check back later for updates",
            fontSize: 14,
            hasLineHeight: false,
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}
