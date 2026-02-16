import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';

class LinearProgressIndicatorWidget extends StatefulWidget {
  final double progress;
  final double totalProgress;
  const LinearProgressIndicatorWidget({
    super.key,
    required this.progress,
    required this.totalProgress,
  });

  @override
  State<LinearProgressIndicatorWidget> createState() =>
      _LinearProgressIndicatorWidgetState();
}

class _LinearProgressIndicatorWidgetState
    extends State<LinearProgressIndicatorWidget> {
  Duration animationDuration = const Duration(milliseconds: 300);
  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        double indicatorWidth = 50.w;
        double maxWidth = constraints.maxWidth;
        double remainingWidth = maxWidth - indicatorWidth;

        return Stack(
          alignment: Alignment.centerLeft,
          children: [
            AnimatedContainer(
              decoration: BoxDecoration(
                color: ColorConstants.greyBorderColor,
                borderRadius: BorderRadius.circular(20.r),
              ),
              padding: EdgeInsets.symmetric(
                vertical: 4.h,
              ),
              duration: animationDuration,
            ),
            AnimatedContainer(
              decoration: BoxDecoration(
                color: ColorConstants.primaryColor,
                borderRadius: BorderRadius.circular(20.r),
              ),
              padding: EdgeInsets.symmetric(
                vertical: 4.h,
              ),
              duration: animationDuration,
              width: getAnimatedRemainingWidth(
                    progress: widget.progress,
                    remainingWidth: remainingWidth,
                  ) +
                  indicatorWidth,
            ),
            Row(
              children: [
                AnimatedContainer(
                  duration: animationDuration,
                  width: getAnimatedRemainingWidth(
                    progress: widget.progress,
                    remainingWidth: remainingWidth,
                  ),
                ),
                Container(
                  width: indicatorWidth,
                  padding: EdgeInsets.symmetric(
                    horizontal: 10.w,
                    vertical: 1.h,
                  ),
                  decoration: BoxDecoration(
                    color: ColorConstants.primaryColor,
                    borderRadius: BorderRadius.circular(20.r),
                  ),
                  child: Center(
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          Icons.copy_rounded,
                          color: ColorConstants.whiteColor,
                          size: 10.sp,
                        ),
                        SizedBox(
                          width: 2.38.w,
                        ),
                        GenericText(
                          // ignore: avoid_dynamic_calls
                          text: (widget.progress - 1).toInt().toString(),
                          textColor: ColorConstants.whiteColor,
                          fontSize: 10.sp,
                          hasLineHeight: false,
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ],
        );
      },
    );
  }

  double getAnimatedRemainingWidth({
    required double progress,
    required double remainingWidth,
  }) {
    double eachWidth = remainingWidth / (widget.totalProgress - 1);
    return eachWidth * (widget.totalProgress - progress);
  }
}
