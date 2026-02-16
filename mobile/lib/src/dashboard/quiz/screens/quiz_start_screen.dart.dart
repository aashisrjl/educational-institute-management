import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

class QuizStartScreen extends StatelessWidget {
  final VoidCallback onConfirm;
  final ExamData examData;
  const QuizStartScreen({
    super.key,
    required this.onConfirm,
    required this.examData,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: ColorConstants.backgroundColor,
        borderRadius: BorderRadius.circular(8.r),
      ),
      padding: EdgeInsets.symmetric(
        horizontal: 12.w,
        vertical: 12.h,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          GenericText(
            text: "Instructions",
            isBold: true,
            fontSize: 18.sp,
            textColor: ColorConstants.primaryColor,
          ),
          // Row(
          //   children: [
          //     CustomSVGPicture.asset(
          //       SvgConstants.clockIcon,
          //       height: 16.w,
          //       width: 16.w,
          //       color: ColorConstants.primaryColor,
          //     ),
          //     SizedBox(
          //       width: 8.w,
          //     ),
          //     Expanded(
          //       child: GenericText(
          //         text: "This test must be completed in 60 minutes",
          //         isBold: true,
          //         fontSize: 14.sp,
          //         textColor: ColorConstants.primaryColor,
          //       ),
          //     ),
          //   ],
          // ),
          SizedBox(
            height: 16.h,
          ),
          
          Row(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              Expanded(
                child: GenericButton(
                  buttonColor: ColorConstants.failBGColor,
                  textColor: ColorConstants.redTextColor,
                  borderColor: ColorConstants.failBGColor,
                  buttonHeight: 40.h,
                  fontSize: 14.sp,
                  buttonTitle: "Cancel",
                  onPressed: () {
                    Navigator.of(context).pop();
                  },
                ),
              ),
              SizedBox(
                width: 16.w,
              ),
              Expanded(
                child: GenericButton(
                  buttonHeight: 40.h,
                  buttonTitle: "Start Test",
                  fontSize: 14.sp,
                  onPressed: () {
                    Navigator.of(context).pop();
                    onConfirm.call();
                  },
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}


