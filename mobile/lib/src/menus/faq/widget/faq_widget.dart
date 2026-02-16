import 'package:flutter/material.dart';
import 'package:flutter_widget_from_html/flutter_widget_from_html.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';

class FaqWidget extends StatefulWidget {
  final String question;
  final String answer;
  const FaqWidget({
    super.key,
    required this.question,
    required this.answer,
  });

  @override
  State<FaqWidget> createState() => _FaqWidgetState();
}

class _FaqWidgetState extends State<FaqWidget> {
  final ValueNotifier<bool> isExpanded = ValueNotifier<bool>(false);
  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder(
      valueListenable: isExpanded,
      builder: (context, value, child) {
        return DecoratedBox(
          decoration: BoxDecoration(
            border: Border(
              bottom: BorderSide(
                width: 1.0,
                color: isExpanded.value
                    ? Colors.transparent
                    : ColorConstants.greyColor91,
              ),
            ),
          ),
          child: ListTileTheme(
            dense: true,
            contentPadding: EdgeInsets.zero,
            child: ExpansionTile(
              onExpansionChanged: (value) {
                isExpanded.value = value;
              },

              iconColor: ColorConstants.greyTextColor36,
              expandedAlignment: Alignment.centerLeft,
              shape: Border.all(color: Colors.transparent),

              title: Row(
                children: [
                  Icon(
                    Icons.circle,
                    color: ColorConstants.primaryColor,
                    size: 8.w,
                  ),
                  SizedBox(width: 12.w),
                  Flexible(
                    child: Text(
                      widget.question,
                      style: getRegularStyle(
                        fontSize: 14,
                        color: ColorConstants.greyTextColor36,
                        hasLineHeight: true,
                      ),
                    ),
                  ),
                ],
              ),
              tilePadding: EdgeInsets.zero,
              // childrenPadding: EdgeInsets.symmetric(
              //   vertical: 10.h,
              //   horizontal: 12.w,
              // ),

              children: [
                Container(
                  padding: EdgeInsets.all(10.r),
                  decoration: BoxDecoration(
                    color: ColorConstants.cardBgColor,
                    borderRadius: BorderRadius.circular(2.r),
                  ),
                  child: HtmlWidget(
                    widget.answer,
                    textStyle: getRegularStyle(
                      color: ColorConstants.greyTextColor36,
                      fontSize: 14.sp,
                      hasLineHeight: true,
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
                // Text(
                //   answer,
                //   style: getRegularStyle(
                //     fontSize: 14,
                //     color: ColorConstants.greyTextColor36,
                //   ),
                // ),
              ],
            ),
          ),
        );
      },
    );
  }
}
