import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/html_parser.dart';

class GenericText extends StatefulWidget {
  final String text;
  final bool? isSemiBold;
  final bool? isMedium;
  final bool? isBold;
  final bool? hasOverflow;
  final Color? textColor;
  final double? fontSize;
  final int? maxLines;
  final bool? hasLineHeight;
  final TextAlign? textAlign;
  final bool isItalic;
  final bool hasOnTap;
  const GenericText({
    super.key,
    required this.text,
    this.isSemiBold = false,
    this.isMedium = false,
    this.isBold = false,
    this.textColor,
    this.fontSize,
    this.maxLines,
    this.hasLineHeight = true,
    this.hasOverflow = false,
    this.textAlign,
    this.isItalic = false,
    this.hasOnTap = false,
  }) : assert(
          (isSemiBold == false && isMedium == false && isBold == false) ||
              ((isSemiBold != null && isSemiBold == true) &&
                  isMedium == false &&
                  isBold == false) ||
              (isSemiBold == false &&
                  (isMedium != null && isMedium == true) &&
                  isBold == false) ||
              (isSemiBold == false &&
                  isMedium == false &&
                  (isBold != null && isBold == true)),
        );

  @override
  State<GenericText> createState() => _GenericTextState();
}

class _GenericTextState extends State<GenericText> {
  ValueNotifier<int> maxLinesNotifier = ValueNotifier<int>(5);

  Future<bool> getTotalNumerOfLines({
    required String value,
    required int maxLines,
  }) async {
    await Future.delayed(Duration.zero).then((value) {});
    var text = value;
    var span = TextSpan(
      text: text,
      style: widget.isMedium!
          ? getMediumStyle(
              color: widget.textColor,
              fontSize: widget.fontSize,
              hasLineHeight: widget.hasLineHeight ?? true,
              isItalic: widget.isItalic,
            )
          : widget.isSemiBold!
              ? getSemiBoldStyle(
                  color: widget.textColor,
                  fontSize: widget.fontSize,
                  hasLineHeight: widget.hasLineHeight ?? true,
                  isItalic: widget.isItalic,
                )
              : widget.isBold!
                  ? getBoldStyle(
                      color: widget.textColor,
                      fontSize: widget.fontSize,
                      hasLineHeight: widget.hasLineHeight ?? true,
                      isItalic: widget.isItalic,
                    )
                  : getRegularStyle(
                      color: widget.textColor,
                      fontSize: widget.fontSize,
                      hasLineHeight: widget.hasLineHeight ?? true,
                      isItalic: widget.isItalic,
                    ),
    );
    var tp = TextPainter(
      text: span,
      maxLines: maxLines,
      textDirection: TextDirection.ltr,
      textAlign: widget.textAlign ?? TextAlign.start,
    );
    var widgetWidth = textKey.currentContext?.size?.width;
    tp.layout(
      maxWidth: widgetWidth ?? double.infinity,
    ); // equals the parent screen width
    if (tp.didExceedMaxLines) {
      isReadMore = true;
    }
    return Future.value(tp.didExceedMaxLines);
  }

  final textKey = GlobalKey();
  bool? isReadMore;
  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder(
      valueListenable: maxLinesNotifier,
      builder: (context, value, child) {
        return Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              widget.text.removeHtml,
              key: textKey,
              textAlign: widget.textAlign,
              style: widget.isMedium!
                  ? getMediumStyle(
                      color: widget.textColor,
                      fontSize: widget.fontSize,
                      hasLineHeight: widget.hasLineHeight ?? true,
                      isItalic: widget.isItalic,
                    )
                  : widget.isSemiBold!
                      ? getSemiBoldStyle(
                          color: widget.textColor,
                          fontSize: widget.fontSize,
                          hasLineHeight: widget.hasLineHeight ?? true,
                          isItalic: widget.isItalic,
                        )
                      : widget.isBold!
                          ? getBoldStyle(
                              color: widget.textColor,
                              fontSize: widget.fontSize,
                              hasLineHeight: widget.hasLineHeight ?? true,
                              isItalic: widget.isItalic,
                            )
                          : getRegularStyle(
                              color: widget.textColor,
                              fontSize: widget.fontSize,
                              hasLineHeight: widget.hasLineHeight ?? true,
                              isItalic: widget.isItalic,
                            ),
              // overflow: hasOverflow! ? TextOverflow.ellipsis : null,
              overflow: TextOverflow.ellipsis,
              maxLines: widget.hasOnTap ? value : widget.maxLines ?? 1000000,
            ),
            FutureBuilder(
              future: getTotalNumerOfLines(
                value: widget.text.removeHtml,
                maxLines: widget.hasOnTap ? value : 1000000,
              ),
              builder: (context, snapshot) {
                bool hasExcitedLimit = snapshot.data ?? false;

                return widget.hasOnTap
                    ? GestureDetector(
                        onTap: widget.hasOnTap
                            ? () {
                                if (hasExcitedLimit) {
                                  maxLinesNotifier.value = 100000000;
                                  isReadMore = false;
                                } else {
                                  maxLinesNotifier.value = 5;
                                  isReadMore = true;
                                }
                              }
                            : null,
                        child: Text(
                          isReadMore != null
                              ? isReadMore!
                                  ? 'Read more'
                                  : 'Read less'
                              : '',
                          style: getMediumStyle(
                            color: !hasExcitedLimit
                                ? ColorConstants.primaryColor
                                : ColorConstants.redTextColorShade2,
                            fontSize: widget.fontSize,
                            hasLineHeight: widget.hasLineHeight ?? true,
                            isItalic: widget.isItalic,
                          ),
                        ),
                      )
                    : const SizedBox.shrink();
              },
            ),
          ],
        );
      },
    );
  }
}
