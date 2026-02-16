import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/extension/string_extebsion.dart';
import 'package:sikai/src/dashboard/controller/dashboard_controller.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/screens/dashboard_screen.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ExamSubmissionScreen extends StatefulWidget {
  final ExamData examData;
  final bool showDateOnly;
  const ExamSubmissionScreen({
    super.key,
    required this.examData,
    this.showDateOnly = false,
  });

  @override
  State<ExamSubmissionScreen> createState() => _ExamSubmissionScreenState();
}

class _ExamSubmissionScreenState extends State<ExamSubmissionScreen> {
  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
        child: Column(
      crossAxisAlignment: CrossAxisAlignment.center,
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        CustomSVGPicture.asset(
          SvgConstants.examSubmission,
        ),
        SizedBox(
          height: 32.h,
        ),
        GenericText(
          text:  "Exam Submitted Sucessfully",
          fontSize: 24.sp,
          isBold: true,
        ),
        SizedBox(
          height: 8.h,
        ),
        RichText(
          text: TextSpan(
            text:
                "You have successfully submitted your exams. However, the results are not available yet, results will be published on ",
            style: getRegularStyle(
              fontSize: 16.sp,
            ),
            children: [
              TextSpan(
                text:
                    "${widget.examData.scheduledResultTime!.toDate().prettyDate()}.",
                style: getSemiBoldStyle(
                  fontSize: 16.sp,
                  color: ColorConstants.primaryColor,
                ),
              )
            ],
          ),
          textAlign: TextAlign.center,
        ),
        SizedBox(
          height: 32.h,
        ),
        GenericButton(
          buttonHeight: 40.h,
          buttonWidth: 240.w,
          buttonTitle: "Go Home",
          fontSize: 16.sp,
          onPressed: () {
            Get.find<DashboardController>().changeTabIndex(0);
            navigateAndRemoveAll(context, const DashboardScreen());
          },
        ),
      ],
    ));
  }
}
