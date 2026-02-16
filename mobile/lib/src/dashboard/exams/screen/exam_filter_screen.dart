import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ExamFilterScreen extends StatefulWidget {
  final DateTimeRange? dateTimeRange;
  final Function(DateTimeRange? dateRange) onFilter;
  const ExamFilterScreen({
    super.key,
    required this.onFilter,
    this.dateTimeRange,
  });

  @override
  State<ExamFilterScreen> createState() => _ExamFilterScreenState();
}

class _ExamFilterScreenState extends State<ExamFilterScreen> {
  final TextEditingController fromController = TextEditingController();
  final TextEditingController toController = TextEditingController();
  bool canReset = false;

  @override
  initState() {
    super.initState();
    if (widget.dateTimeRange != null) {
      fromController.text = widget.dateTimeRange!.start.yyyymmdd();
      toController.text = widget.dateTimeRange!.end.yyyymmdd();
      canReset = true;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: ColorConstants.backgroundColor,
        borderRadius: BorderRadius.only(
          topLeft: Radius.circular(12.r),
          topRight: Radius.circular(12.r),
        ),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          SizedBox(
            height: 14.h,
          ),
          Padding(
            padding: EdgeInsets.symmetric(
              horizontal: 16.w,
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    CustomSVGPicture.asset(
                      SvgConstants.filterIcon,
                      color: ColorConstants.blackColor80,
                      height: 20.w,
                      width: 20.w,
                    ),
                    SizedBox(
                      width: 6.w,
                    ),
                    GenericText(
                      text: "Filter",
                      isSemiBold: true,
                      fontSize: 16.sp,
                      textColor: ColorConstants.blackColor80,
                    ),
                  ],
                ),
                // IconButton(
                //   splashColor: Colors.transparent,
                //   onPressed: () {
                //     Navigator.pop(context);
                //   },
                //   icon: const Icon(
                //     Icons.close,
                //     color: ColorConstants.redIconColor2,
                //   ),
                // )
                if (canReset)
                  TextButton(
                    onPressed: () {
                      toController.clear();
                      fromController.clear();
                      setState(() {
                        canReset = false;
                      });
                    },
                    child: GenericText(
                      text: "Reset",
                      fontSize: 14.sp,
                      textColor: ColorConstants.primaryColor,
                    ),
                  )
              ],
            ),
          ),
          SizedBox(
            height: 14.h,
          ),
          const Divider(
            color: ColorConstants.greyDividerColor,
            thickness: 2,
            height: 2,
          ),
          Padding(
            padding: EdgeInsets.only(
              top: 12.h,
              left: 16.w,
              right: 16.w,
            ),
            child: Column(
              children: [
                GenericTextField(
                  borderColor: ColorConstants.greyTextColor65,
                  suffixColor: ColorConstants.greyTextColor65,
                  fillColor: Colors.transparent,
                  textController: fromController,
                  borderType: InputBorderType.underline,
                  hintText: "From",
                  hasSuffix: true,
                  suffixIcon: SvgConstants.calendarIcon,
                  showLabel: false,
                  readOnly: true,
                  onTextFieldTap: () => _pickDateRange(),
                ),
                SizedBox(
                  height: 16.h,
                ),
                GenericTextField(
                  borderColor: ColorConstants.greyTextColor65,
                  suffixColor: ColorConstants.greyTextColor65,
                  fillColor: Colors.transparent,
                  textController: toController,
                  borderType: InputBorderType.underline,
                  hintText: "To",
                  hasSuffix: true,
                  suffixIcon: SvgConstants.calendarIcon,
                  showLabel: false,
                  readOnly: true,
                  onTextFieldTap: () => _pickDateRange(),
                ),
                SizedBox(
                  height: 24.h,
                ),
                SizedBox(
                  height: 49.h,
                  child: Row(
                    children: [
                      Expanded(
                        child: GenericButton(
                          buttonColor: ColorConstants.lightPrimaryColor,
                          borderColor: ColorConstants.lightPrimaryColor,
                          textColor: ColorConstants.redTextColor,
                          buttonHeight: 49.h,
                          buttonTitle: "Cancel",
                          onPressed: () {
                            Navigator.pop(context);
                          },
                        ),
                      ),
                      SizedBox(
                        width: 16.w,
                      ),
                      Expanded(
                        child: GenericButton(
                          buttonHeight: 49.h,
                          buttonTitle: "Apply",
                          onPressed: _apply,
                        ),
                      ),
                    ],
                  ),
                ),
                SizedBox(
                  height: 20.h,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  void _apply() {
    var dateTimeRange =
        fromController.text.isNotEmpty && toController.text.isNotEmpty
            ? DateTimeRange(
                start: DateTime.parse(fromController.text),
                end: DateTime.parse(toController.text),
              )
            : null;

    widget.onFilter(dateTimeRange);
    Navigator.of(context).pop();
  }

  void _pickDateRange() async {
    var initialDate = DateTimeRange(
      start: DateTime.now(),
      end: DateTime.now().add(
        const Duration(days: 2),
      ),
    );

    var firstDate = DateTime.now();
    var lastDate = DateTime(
      DateTime.now().year + 1,
      DateTime.now().month,
      DateTime.now().day,
    );

    if (fromController.text.isNotEmpty) {
      initialDate = DateTimeRange(
        start: DateTime.parse(fromController.text),
        end: DateTime.parse(toController.text),
      );
    }

    var pickedDateRange = await showDateRangePicker(
      context: context,
      initialDateRange: initialDate,
      firstDate: firstDate,
      lastDate: lastDate,
      initialEntryMode: DatePickerEntryMode.calendarOnly,
    );

    if (pickedDateRange != null) {
      fromController.text = pickedDateRange.start.yyyymmdd();
      toController.text = pickedDateRange.end.yyyymmdd();
      setState(() {
        canReset = true;
      });
    }
  }
}
