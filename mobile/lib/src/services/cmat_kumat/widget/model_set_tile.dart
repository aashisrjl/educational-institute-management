import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ModelSetTile extends StatelessWidget {
  final VoidCallback? onTap;
  final VoidCallback? onTrailTap;
  final bool isDownloaded;
  const ModelSetTile({
    super.key,
    this.onTap,
    this.onTrailTap,
    required this.title,
    this.isDownloaded = true,
  });
  final String title;
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: 16.w,
        vertical: 12.h,
      ),
      decoration: BoxDecoration(
        border: Border.all(
          color: ColorConstants.greyColor91,
          width: 1.w,
        ),
        borderRadius: BorderRadius.circular(6.r),
      ),
      child: Row(
        children: [
          GenericText(
            text: title,
            fontSize: 14,
            textColor: ColorConstants.greyColor45,
          ),
          const Spacer(),
          GenericButton(
            buttonWidth: 72.w,
            buttonHeight: 31.h,
            buttonTitle: 'Attempt',
            fontSize: 12,
            buttonRadius: 24,
            onPressed: onTap ?? () {},
          ),
          SizedBox(width: 16.w),
          InkWell(
            onTap: onTrailTap ?? () {},
            child: CustomSVGPicture.asset(
              isDownloaded
                  ? SvgConstants.downloadedModelsetIcon
                  : SvgConstants.downloadIcon,
              height: 20.h,
              width: 20.h,
            ),
          ),
        ],
      ),
    );
  }
}
