import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

class LogicQuestionWidget extends StatelessWidget {
  final String title;
  final String? question;
  final List<Widget> options;
  final String solution;
  const LogicQuestionWidget({
    super.key,
    required this.title,
    this.question,
    required this.options,
    required this.solution,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(
        16.h,
      ),
      decoration: BoxDecoration(
        border: Border.all(
          color: ColorConstants.greyColor91,
        ),
        borderRadius: BorderRadius.circular(
          6.r,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          GenericText(
            text: '$title:',
            hasLineHeight: false,
            fontSize: 16.sp,
            textColor: ColorConstants.primaryColor,
            isSemiBold: true,
          ),
          Visibility(
            visible: question != null,
            child: Column(
              children: [
                GenericText(
                  text: '$question',
                  fontSize: 16.sp,
                  textColor: ColorConstants.greyColor27,
                ),
              ],
            ),
          ),
          SizedBox(
            height: 8.h,
          ),
          ListView.separated(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            separatorBuilder: (context, index) => SizedBox(
              height: 8.h,
            ),
            itemBuilder: (context, index) {
              return options[index];
            },
            itemCount: options.length,
          ),
          SizedBox(
            height: 16.h,
          ),
          Container(
            width: double.infinity,
            decoration: BoxDecoration(
              color: ColorConstants.tileBorderColor,
              border: Border.all(
                color: ColorConstants.greyColor91,
              ),
              borderRadius: BorderRadius.circular(
                6.r,
              ),
            ),
            padding: EdgeInsets.symmetric(horizontal: 10.w, vertical: 3.h),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                HtmlWidget(
                  solution,
                  textStyle: getMediumStyle(
                    hasLineHeight: true,
                    isItalic: false,
                    fontSize: 16.sp,
                    color: ColorConstants.greyColor27,
                  ),
                ),
                SizedBox(
                  height: 8.h,
                ),
              ],
            ),
          )
        ],
      ),
    );
  }
}
