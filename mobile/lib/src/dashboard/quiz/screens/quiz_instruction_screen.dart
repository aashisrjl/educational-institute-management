import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/controller/quiz_instruction_controller.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/screens/quiz_count_down.dart';
import 'package:sikai/src/dashboard/quiz/widgets/exam_error_widget.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';

class QuizInstructionScreen extends StatefulWidget {
  const QuizInstructionScreen({
    super.key,
    required this.quizType,
    required this.title,
    required this.examData,
  });

  final QuizType quizType;
  final String title;
  final ExamData examData;

  @override
  State<QuizInstructionScreen> createState() => _QuizInstructionScreenState();
}

class _QuizInstructionScreenState extends State<QuizInstructionScreen> {
  final _controller = Get.put(QuizInstructionController());

  @override
  initState() {
    super.initState();
    _controller.getExamDetails(widget.examData, widget.quizType);
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: widget.examData.name,
      bottomWidget: Obx(() {
        if (_controller.showBottomNav.value) {
          return Container(
            padding: EdgeInsets.symmetric(
              horizontal: 20.w,
              vertical: 16.h,
            ),
            child: Row(
              children: [
                Expanded(
                    child: GenericButton(
                  buttonTitle: "Cancel",
                  buttonColor: ColorConstants.failBGColor,
                  textColor: ColorConstants.failTextColor,
                  borderColor: ColorConstants.failTextColor,
                  onPressed: () {
                    Navigator.of(context).pop();
                  },
                )),
                SizedBox(
                  width: 20.w,
                ),
                Expanded(
                    child: GenericButton(
                  buttonTitle: "Start",
                  onPressed: () {
                    navigateReplacement(
                      context,
                      QuizCountDownScreen(
                        title: widget.title,
                        examData: widget.examData,
                        quizType: widget.quizType,
                      ),
                    );
                  },
                ))
              ],
            ),
          );
        } else {
          return const SizedBox();
        }
      }),
      child: _controller.obx(
        (state) => SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              GenericText(
                text: "Instructions",
                fontSize: 14.sp,
                isBold: true,
              ),
              SizedBox(
                height: 8.h,
              ),
              HtmlWidget(
                widget.examData.instruction != null &&
                        widget.examData.instruction!.isNotEmpty
                    ? widget.examData.instruction!
                    : "No instructions",
                textStyle: getRegularStyle(
                  fontSize: 14.sp,
                  color: ColorConstants.greyTableTextColor,
                ),
              ),
              SizedBox(
                height: 32.h,
              ),
              GenericText(
                text: "Exam Details",
                fontSize: 14.sp,
                isBold: true,
              ),
              SizedBox(
                height: 8.h,
              ),
              const DataRow(
                leftValue: "Test Section",
                rightValue: "Number of Questions",
                isHeading: true,
              ),
              SizedBox(
                height: 16.h,
              ),
              for (var data in widget.examData.admissionTest?.section ?? [])
                Padding(
                  padding: EdgeInsets.only(bottom: 12.h),
                  child: DataRow(
                    leftValue: data.name!,
                    rightValue: "${data.questionCount ?? "N/A"}",
                  ),
                ),
              DataRow(
                leftValue: "Total Marks",
                rightValue:
                    double.parse(widget.examData.admissionTest!.fullMarks!)
                        .round()
                        .toString(),
                isFooting: true,
              ),
              SizedBox(
                height: 16.h,
              ),
            ],
          ),
        ),
        onLoading: Center(
          child: LoadingAnimationWidget.loadingAnimation(
            color: ColorConstants.primaryColor,
            size: 50.h,
          ),
        ),
        onError: (error) => ExamErrorWidget(
          errorType: error ?? "",
          examData: widget.examData,
          quizType: widget.quizType,
        ),
      ),
    );
  }
}

class DataRow extends StatelessWidget {
  final String leftValue;
  final String rightValue;
  final bool isHeading;
  final bool isFooting;
  const DataRow({
    super.key,
    required this.leftValue,
    required this.rightValue,
    this.isHeading = false,
    this.isFooting = false,
  }) : assert(
          (!isHeading || !isFooting),
        );

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Expanded(
          child: Align(
            alignment: Alignment.centerLeft,
            child: GenericText(
              text: leftValue,
              fontSize: isHeading ? 16.sp : 14.sp,
              isSemiBold: isHeading || isFooting,
              textColor:
                  (isHeading || isFooting) ? ColorConstants.primaryColor : null,
            ),
          ),
        ),
        Expanded(
          child: Align(
            alignment: Alignment.centerRight,
            child: GenericText(
              text: rightValue,
              fontSize: isHeading ? 16.sp : 14.sp,
              isSemiBold: true,
              textAlign: TextAlign.right,
              textColor: isHeading
                  ? ColorConstants.primaryColor
                  : isFooting
                      ? null
                      : ColorConstants.blackColor64,
            ),
          ),
        ),
      ],
    );
  }
}
