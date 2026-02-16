import 'package:flutter/material.dart';
import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_text.dart';

class ModelSetQuestionTile extends StatelessWidget {
  final VoidCallback? onTap;
  final String? questionNo;
  final String? question;
  final bool? isTickVisible;
  const ModelSetQuestionTile({
    super.key,
    this.onTap,
    this.question,
    this.questionNo,
    this.isTickVisible = false,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: 16.w,
          vertical: 16.h,
        ),
        decoration: BoxDecoration(
          border: Border.all(
            color: ColorConstants.greyColor91,
          ),
          borderRadius: BorderRadius.circular(8.r),
        ),
        child: Row(
          children: [
            Expanded(
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  GenericText(
                    text: '$questionNo. ',
                    fontSize: 14,
                    isBold: true,
                  ),
                  // Flexible(
                  //   child: GenericText(
                  //     text: question ?? '',
                  //     fontSize: 14,
                  //     hasOverflow: true,
                  //   ),
                  Flexible(
                    child: HtmlWidget(
                      question ?? '',
                      textStyle: getRegularStyle(
                        fontSize: 14.sp,
                      ),
                      onLoadingBuilder: (context, element, loadingProgress) =>
                          Center(
                        child: LoadingAnimationWidget.loadingAnimation(
                          color: ColorConstants.primaryColor,
                          size: 50.h,
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
            if (isTickVisible!)
              Icon(
                Icons.check,
                color: ColorConstants.greenTextColor,
                size: 17.w,
              )
          ],
        ),
      ),
    );
  }
}
