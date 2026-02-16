import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_text.dart';

class QuizScoreHeader extends StatefulWidget {
  final double score;
  final double negativeTotal;
  final num fullMarks;
  const QuizScoreHeader({
    super.key,
    required this.score,
    required this.negativeTotal,
    required this.fullMarks,
  });

  @override
  State<QuizScoreHeader> createState() => _QuizScoreHeaderState();
}

class _QuizScoreHeaderState extends State<QuizScoreHeader>
    with TickerProviderStateMixin {
  AnimationController? _animationController;
  Animation<double>? _animation1;
  Animation<double>? _animation2;
  Animation<double>? _animation3;
  Animation<double>? _animation4;
  Duration animationDuration = const Duration(seconds: 3);

  @override
  void initState() {
    super.initState();
    _animationController = AnimationController(
      vsync: this,
      duration: animationDuration,
    )..repeat(reverse: true);
    _animation1 = Tween<double>(begin: 186.r, end: 190.r).animate(
      CurvedAnimation(
        parent: _animationController!,
        curve: Curves.decelerate,
      ),
    );
    _animation2 = Tween<double>(begin: 23.r, end: 30.r).animate(
      CurvedAnimation(
        parent: _animationController!,
        curve: Curves.bounceInOut,
      ),
    );
    _animation3 = Tween<double>(begin: 165.r, end: 175.r).animate(
      CurvedAnimation(
        parent: _animationController!,
        curve: Curves.elasticInOut,
      ),
    );
    _animation4 = Tween<double>(begin: 8.r, end: 15.r).animate(
      CurvedAnimation(
        parent: _animationController!,
        curve: Curves.easeInOut,
      ),
    );
  }

  @override
  void dispose() {
    _animationController?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.only(
        bottomLeft: Radius.circular(10.r),
        bottomRight: Radius.circular(10.r),
      ),
      child: SingleChildScrollView(
        child: ColoredBox(
          color: ColorConstants.primaryColor,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              SizedBox(
                height: 55.h,
              ),
              Stack(
                children: [
                  Center(
                    child: SizedBox(
                      height: 301.h,
                      child: Container(
                        padding: EdgeInsets.all(8.r),
                        decoration: const BoxDecoration(
                          color: ColorConstants.primaryColor80,
                          shape: BoxShape.circle,
                        ),
                        child: AnimatedBuilder(
                          animation: _animation4!,
                          builder: (context, child) {
                            return Container(
                              padding: EdgeInsets.all(_animation4!.value),
                              decoration: const BoxDecoration(
                                color: ColorConstants.primaryColor40,
                                shape: BoxShape.circle,
                              ),
                              child: Container(
                                height: 160.w,
                                width: 160.w,
                                padding: EdgeInsets.all(12.r),
                                decoration: const BoxDecoration(
                                  shape: BoxShape.circle,
                                  color: ColorConstants.whiteColor,
                                ),
                                child: Column(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    GenericText(
                                      text: 'Your Score',
                                      textColor: ColorConstants.primaryColor,
                                      fontSize: 18.sp,
                                      isSemiBold: true,
                                      hasLineHeight: false,
                                    ),
                                    SizedBox(
                                      height: 9.h,
                                    ),
                                    GenericText(
                                      text: widget.score.round().toString(),
                                      textColor: ColorConstants.primaryColor,
                                      fontSize: 32.sp,
                                      isBold: true,
                                      hasLineHeight: false,
                                    ),
                                    GenericText(
                                      text: 'out of ${widget.fullMarks.round()}',
                                      textColor: ColorConstants.primaryColor,
                                      fontSize: 12.sp,
                                      isSemiBold: true,
                                      hasLineHeight: false,
                                    ),
                                  ],
                                ),
                              ),
                            );
                          },
                        ),
                      ),
                    ),
                  ),
                  Positioned(
                    left: -120.r,
                    child: AnimatedBuilder(
                      animation: _animation1!,
                      builder: (context, child) {
                        return Container(
                          height: _animation1!.value,
                          width: _animation1!.value,
                          decoration: const BoxDecoration(
                            shape: BoxShape.circle,
                            color: ColorConstants.primaryColor13,
                          ),
                        );
                      },
                    ),
                  ),
                  Positioned(
                    right: 32.r,
                    height: 72.h,
                    child: AnimatedBuilder(
                      animation: _animation2!,
                      builder: (context, child) {
                        return Container(
                          height: _animation2!.value,
                          width: _animation2!.value,
                          decoration: const BoxDecoration(
                            shape: BoxShape.circle,
                            color: ColorConstants.primaryColor13,
                          ),
                        );
                      },
                    ),
                  ),
                  Positioned(
                    top: 200.r,
                    right: -100.r,
                    child: AnimatedBuilder(
                      animation: _animation3!,
                      builder: (context, child) => Container(
                        height: _animation3!.value,
                        width: _animation3!.value,
                        decoration: const BoxDecoration(
                          shape: BoxShape.circle,
                          color: ColorConstants.primaryColor13,
                        ),
                      ),
                    ),
                  ),
                  // IconButton(
                  //   onPressed: () {},
                  //   icon: Icon(
                  //     Icons.adaptive.arrow_back,
                  //     color: ColorConstants.whiteColor,
                  //   ),
                  // ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  String getTotalScore({required double score}) {
    return score.isNegative ? '0' : score.toInt().toString();
  }
}
