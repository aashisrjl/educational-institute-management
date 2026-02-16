import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/utils/generic_text.dart';

class GenericBadge extends StatelessWidget {
  final Widget child;
  final int badgeCount;

  const GenericBadge({
    Key? key,
    required this.child,
    required this.badgeCount,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        child,
        if (badgeCount > 0)
          Positioned(
            top: 8.r,
            right: 8.r,
            child: TweenAnimationBuilder(
              tween: IntTween(begin: 0, end: badgeCount),
              duration: const Duration(milliseconds: 300),
              builder: (BuildContext context, int value, Widget? child) {
                return Transform.translate(
                  offset: Offset(0, 0.r),
                  child: CircleAvatar(
                    backgroundColor: ColorConstants.redColor,
                    radius: 10.r,
                    child: Center(
                        child: GenericText(
                      text: value > 9 ? "9+" : value.toString(),
                      fontSize: 10.sp,
                      isMedium: true,
                      textColor: ColorConstants.backgroundColor,
                    )),
                  ),
                );
              },
            ),
          )
      ],
    );
  }
}
