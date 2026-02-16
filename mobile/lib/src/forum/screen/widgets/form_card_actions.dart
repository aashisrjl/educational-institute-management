import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/svg_pictures.dart';

import '../../../../utils/generic_text.dart';

class ForumCardActions extends StatefulWidget {

  final String title;
  final String icon;
  final Function()? onTap;
  final bool isLikeButton;
  final bool? hasLiked;

  const ForumCardActions({
    super.key,

    required this.title,
    required this.icon,
    this.onTap,
    this.isLikeButton = false,
    this.hasLiked,
  });

  @override
  State<ForumCardActions> createState() => _ForumCardActionsState();
}

class _ForumCardActionsState extends State<ForumCardActions> {
  final hasLikedComment = ValueNotifier<bool>(false);

  @override
  void dispose() {
    hasLikedComment.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    hasLikedComment.value = widget.hasLiked ?? false;
    return InkWell(
      onTap: widget.onTap ??
          () {
            hasLikedComment.value = !hasLikedComment.value;
          },
      child: ValueListenableBuilder(
          valueListenable: hasLikedComment,
          builder: (context, value, child) {
            return Row(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.start,
              children: [
                CustomSVGPicture.asset(
                  widget.icon,
                  height: 17.r,
                  width: 17.r,
                  color: value
                      ? ColorConstants.secondaryColor
                      : ColorConstants.neutralGrey500,
                ),
                SizedBox(
                  width: 4.w,
                ),
                GenericText(
                  text: widget.title,
                  fontSize: 12.sp,
                  isBold: false,
                  textColor: value
                      ? ColorConstants.secondaryColor
                      : ColorConstants.neutralGrey500,
                ),
              ],
            );
          }),
    );
  }
}
