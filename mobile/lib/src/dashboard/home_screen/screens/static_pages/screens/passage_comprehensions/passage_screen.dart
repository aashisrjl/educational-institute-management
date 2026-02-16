import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/passage_comprehension_completion_model.dart';
import 'package:sikai/src/dashboard/quiz/screens/score_screen.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class PassageScreen extends StatefulWidget {
  final String title;
  final PassageList passage;
  const PassageScreen({
    super.key,
    required this.title,
    required this.passage,
  });

  @override
  State<PassageScreen> createState() => _PassageScreenState();
}

class _PassageScreenState extends State<PassageScreen> {
  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: widget.title,
      child: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Visibility(
              visible: widget.passage.passage != null &&
                  (widget.passage.passage?.isNotEmpty ?? false),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  GenericText(
                    text: widget.passage.passage.toString(),
                    fontSize: 16.sp,
                    textColor: ColorConstants.greyColor9,
                    isSemiBold: true,
                    hasLineHeight: false,
                  ),
                  SizedBox(
                    height: 8.h,
                  ),
                ],
              ),
            ),
            Visibility(
              visible: widget.passage.description != null &&
                  (widget.passage.description?.isNotEmpty ?? false),
              child: Column(
                children: [
                  HtmlWidget(widget.passage.description ?? 'N/a'),
                  SizedBox(
                    height: 20.h,
                  ),
                ],
              ),
            ),
            Container(
              padding: EdgeInsets.symmetric(
                horizontal: 20.w,
                vertical: 14.h,
              ),
              decoration: BoxDecoration(
                color: ColorConstants.circularAvatarPrimaryBackgroundColor,
                borderRadius: BorderRadius.circular(8.r),
              ),
              child: SizedBox(
                width: double.infinity,
                child: GenericText(
                  hasLineHeight: false,
                  text: 'Questions',
                  fontSize: 14.sp,
                  textColor: ColorConstants.primaryColor,
                  isSemiBold: true,
                ),
              ),
            ),
            SizedBox(
              height: 10.h,
            ),
            ListView.separated(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemBuilder: (context, index) {
                return GenericPassageWidget(
                  passageQuestions: widget.passage.questions?[index],
                  index: index + 1,
                );
              },
              separatorBuilder: (context, index) => SizedBox(
                height: 8.h,
              ),
              itemCount: widget.passage.questions?.length ?? 0,
            )
          ],
        ),
      ),
    );
  }
}

class GenericPassageWidget extends StatelessWidget {
  final Questions? passageQuestions;
  final int index;
  const GenericPassageWidget({
    super.key,
    required this.passageQuestions,
    required this.index,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        RichText(
          text: TextSpan(
            text: '$index. ',
            style: getBoldStyle(
              fontSize: 16.sp,
              color: ColorConstants.greyColor27,
            ),
            children: [
              TextSpan(
                text: passageQuestions?.title,
                style: getRegularStyle(
                  fontSize: 16.sp,
                  color: ColorConstants.greyColor27,
                ),
              ),
            ],
          ),
        ),
        SizedBox(
          height: 16.h,
        ),
        ListView.separated(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          separatorBuilder: (context, index) => SizedBox(
            height: 8.h,
          ),
          itemCount: passageQuestions?.options?.length ?? 0,
          itemBuilder: (context, index) {
            return Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  width: double.infinity,
                  padding: EdgeInsets.symmetric(
                    horizontal: 13.w,
                    vertical: 13.5.h,
                  ),
                  decoration: BoxDecoration(
                    border: Border.all(
                      color: ColorConstants.greyColor91,
                      width: 1.sp,
                    ),
                    borderRadius: BorderRadius.circular(
                      6.r,
                    ),
                  ),
                  child: RichText(
                    text: TextSpan(
                      text: '${getSelectedIndex(index.toString())}. ',
                      style: getSemiBoldStyle(
                        fontSize: 14.sp,
                      ),
                      children: [
                        TextSpan(
                          text: passageQuestions?.options?[index].optionText,
                          style: getRegularStyle(
                            fontSize: 14.sp,
                            color: ColorConstants.greyColor45,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            );
          },
        ),
        SizedBox(
          height: 15.5.h,
        ),
        GenericStaticExplainationWidget(
          answerIndex:
              getCorrectAnswerIndex(passageQuestions: passageQuestions),
          explanation: passageQuestions?.explanation,
        )
      ],
    );
  }

  String getCorrectAnswerIndex({Questions? passageQuestions}) {
    int? correctAnswerId = passageQuestions?.answerId;
    Options? correctOption = passageQuestions?.options
        ?.firstWhere((element) => element.id == correctAnswerId);
    if (correctOption != null) {
      var correctIndex = passageQuestions?.options?.indexOf(correctOption);
      return getSelectedIndex(correctIndex.toString());
    }
    return 'N/a';
  }
}

class GenericStaticExplainationWidget extends StatefulWidget {
  final String? explanation;
  final String? answerIndex;
  const GenericStaticExplainationWidget({
    super.key,
    required this.answerIndex,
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
                    GenericText(
                      text: 'Ans: ${widget.answerIndex ?? 'N/a'}',
                      fontSize: 15.sp,
                      isMedium: true,
                      hasLineHeight: false,
                    ),
                    SizedBox(
                      height: 4.h,
                    ),
                    RichText(
                      text: TextSpan(
                        text: 'Explanation: ',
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
