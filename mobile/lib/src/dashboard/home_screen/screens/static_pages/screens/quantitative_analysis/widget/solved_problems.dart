import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/quantitative_analysis/model/solved_problems_model.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class SolvedProblems extends StatefulWidget {
  final String title;
  final List<SolvedProblemsModelData> solvedProblems;
  const SolvedProblems({
    super.key,
    required this.title,
    required this.solvedProblems,
  });

  @override
  State<SolvedProblems> createState() => _SolvedProblemsState();
}

class _SolvedProblemsState extends State<SolvedProblems> {
  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: widget.title,
      child: SingleChildScrollView(
        child: ListView.separated(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemBuilder: (context, index) {
            return Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                GenericText(
                  text: widget.solvedProblems[index].title ?? 'N/a',
                  isSemiBold: true,
                  fontSize: 16.sp,
                  hasLineHeight: false,
                ),
                ListView.separated(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemBuilder: (context, questionIndex) {
                    return Column(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            GenericText(
                              text: '${(questionIndex + 1)}. ',
                              isSemiBold: true,
                              fontSize: 15.sp,
                            ),
                            Flexible(
                              child: getDynamicWidget(
                                data: widget.solvedProblems[index]
                                    .problemList?[questionIndex].question,
                                image: widget.solvedProblems[index]
                                    .problemList?[questionIndex].questionImage,
                              ),
                            ),
                          ],
                        ),
                        Visibility(
                          visible: widget.solvedProblems[index]
                                  .problemList?[questionIndex].options !=
                              null,
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              SizedBox(
                                height: 16.h,
                              ),
                              getDynamicOptionsWidget(
                                options: widget.solvedProblems[index]
                                    .problemList?[questionIndex].options,
                              ),
                            ],
                          ),
                        ),
                        Visibility(
                          visible: widget.solvedProblems[index]
                                      .problemList?[questionIndex].solution !=
                                  null ||
                              widget
                                      .solvedProblems[index]
                                      .problemList?[questionIndex]
                                      .solutionImage !=
                                  null,
                          child: Column(
                            children: [
                              getDynamicSolutionWidget(
                                optionType: widget.solvedProblems[index]
                                        .problemList?[questionIndex].type ??
                                    -1,
                                solution: widget.solvedProblems[index]
                                    .problemList?[questionIndex].solution,
                                solutionImage: widget.solvedProblems[index]
                                    .problemList?[questionIndex].solutionImage,
                              ),
                            ],
                          ),
                        )
                      ],
                    );
                  },
                  separatorBuilder: (context, seperatedIndex) {
                    return SizedBox(
                      height: 24.h,
                    );
                  },
                  itemCount:
                      widget.solvedProblems[index].problemList?.length ?? 0,
                ),
              ],
            );
          },
          separatorBuilder: (context, index) {
            return SizedBox(
              height: 24.h,
            );
          },
          itemCount: widget.solvedProblems.length,
        ),
      ),
    );
  }

  Widget getDynamicWidget({
    String? data,
    String? image,
    double? fontSize,
    Color? textColor,
  }) {
    if (data != null) {
      return GenericText(
        text: data,
        fontSize: fontSize ?? 14.sp,
        textColor: textColor ?? ColorConstants.blackColor,
      );
    }
    if (image != null) {
      return Image.asset(
        'assets/png/$image',
        errorBuilder: (context, error, stackTrace) => const GenericText(
          text: 'Something went wrong',
        ),
      );
    }
    return const SizedBox.shrink();
  }

  String getDynamicOptionIndex(index) {
    switch (index) {
      case 0:
        return 'A. ';
      case 1:
        return 'B. ';
      case 2:
        return 'C. ';
      case 3:
        return 'D. ';
      case 4:
        return 'E. ';
      case 5:
        return 'F. ';
      case 6:
        return 'G. ';
      case 7:
        return 'H. ';
      case 8:
        return 'I. ';
      case 9:
        return 'J. ';
      default:
        return 'N/a. ';
    }
  }

  Widget getDynamicOptionsWidget({List<Options>? options}) {
    if (options?.isNotEmpty ?? false) {
      return ListView.separated(
        physics: const NeverScrollableScrollPhysics(),
        shrinkWrap: true,
        itemBuilder: (context, index) {
          return Container(
            decoration: BoxDecoration(
              border: Border.all(
                color: ColorConstants.greyColor91,
              ),
              borderRadius: BorderRadius.circular(8.r),
            ),
            padding: EdgeInsets.symmetric(horizontal: 16.w, vertical: 13.5.h),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                GenericText(
                  text: getDynamicOptionIndex(index),
                  isBold: true,
                  fontSize: 15.sp,
                ),
                Flexible(
                  child: getDynamicWidget(
                    data: options?[index].optionText,
                    image: options?[index].optionImage,
                    textColor: ColorConstants.greyColor27,
                  ),
                ),
              ],
            ),
          );
        },
        separatorBuilder: (context, index) {
          return SizedBox(
            height: 8.h,
          );
        },
        itemCount: options?.length ?? 0,
      );
    }
    return const SizedBox.shrink();
  }

  Widget getDynamicSolutionWidget({
    String? solution,
    String? solutionImage,
    required int optionType,
  }) {
    if (solution != null) {
      switch (optionType) {
        case -1:
          return const SizedBox.shrink();
        case 1:
          return Padding(
            padding: EdgeInsets.only(top: 10.h),
            child: Container(
              width: double.infinity,
              decoration: BoxDecoration(
                color: ColorConstants.tileBorderColor,
                borderRadius: BorderRadius.circular(
                  6.r,
                ),
                border: Border.all(
                  color: ColorConstants.containerColor,
                  width: 1.sp,
                ),
              ),
              padding: EdgeInsets.symmetric(
                vertical: 15.h,
                horizontal: 18.w,
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  RichText(
                    text: TextSpan(
                      text: 'Solution: ',
                      style: getBoldStyle(
                        fontSize: 14.sp,
                        color: ColorConstants.greyColor27,
                        hasLineHeight: false,
                      ),
                      children: [
                        TextSpan(
                          text: solution,
                          style: getRegularStyle(
                            fontSize: 14.sp,
                            color: ColorConstants.greyColor27,
                            hasLineHeight: false,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          );

        case 2:
          return GenericStaticExplainationWidget(
            explanation: solution,
          );

        default:
      }
    }
    if (solutionImage != null) {
      return Column(
        children: [
          SizedBox(
            height: 10.h,
          ),
          Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: ColorConstants.tileBorderColor,
              borderRadius: BorderRadius.circular(
                6.r,
              ),
              border: Border.all(
                color: ColorConstants.containerColor,
                width: 1.sp,
              ),
            ),
            padding: EdgeInsets.all(5.r),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                GenericText(
                  text: 'Solution :',
                  fontSize: 14.sp,
                  isSemiBold: true,
                  textColor: ColorConstants.greyColor27,
                  hasLineHeight: false,
                ),
                Image.asset(
                  'assets/png/$solutionImage',
                  errorBuilder: (context, error, stackTrace) => GenericText(
                    text: '$error',
                  ),
                ),
              ],
            ),
          ),
        ],
      );
    }
    return const SizedBox.shrink();
  }
}

class GenericStaticExplainationWidget extends StatefulWidget {
  final String? explanation;

  const GenericStaticExplainationWidget({
    super.key,
    required this.explanation,
  });

  @override
  State<GenericStaticExplainationWidget> createState() =>
      _GenericStaticExplainationWidgetState();
}

class _GenericStaticExplainationWidgetState
    extends State<GenericStaticExplainationWidget>
    with SingleTickerProviderStateMixin {
  late AnimationController? _controller;

  @override
  void initState() {
    _controller = AnimationController(
      duration: const Duration(milliseconds: 200),
      vsync: this,
    );
    super.initState();
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        Theme(
          data: ThemeData().copyWith(dividerColor: Colors.transparent),
          child: ExpansionTile(
            backgroundColor: Colors.transparent,
            onExpansionChanged: (value) {
              if (value) {
                _controller?.forward();
              } else {
                _controller?.reverse();
              }
            },
            trailing: const SizedBox.shrink(),
            title: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                GenericText(
                  text: 'View Answer',
                  textColor: ColorConstants.greenColorShade3,
                  hasLineHeight: false,
                  fontSize: 14.sp,
                  isMedium: true,
                ),
                SizedBox(
                  width: 9.w,
                ),
                RotationTransition(
                  turns: Tween(begin: 0.0, end: .5).animate(_controller!),
                  child: RotatedBox(
                    quarterTurns: 0,
                    child: CustomSVGPicture.asset(
                      SvgConstants.dropdownIcon,
                      color: ColorConstants.greenColorShade3,
                    ),
                  ),
                )
              ],
            ),
            children: [
              SizedBox(
                height: 9.h,
              ),
              Container(
                width: double.infinity,
                decoration: BoxDecoration(
                  color: ColorConstants.tileBorderColor,
                  borderRadius: BorderRadius.circular(
                    6.r,
                  ),
                  border: Border.all(
                    color: ColorConstants.containerColor,
                    width: 1.sp,
                  ),
                ),
                padding: EdgeInsets.symmetric(
                  vertical: 15.h,
                  horizontal: 18.w,
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    RichText(
                      text: TextSpan(
                        text: 'Solution: ',
                        style: getBoldStyle(
                          fontSize: 14.sp,
                          color: ColorConstants.greyColor27,
                          hasLineHeight: false,
                        ),
                        children: [
                          TextSpan(
                            text: widget.explanation,
                            style: getRegularStyle(
                              fontSize: 14.sp,
                              color: ColorConstants.greyColor27,
                              hasLineHeight: false,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
