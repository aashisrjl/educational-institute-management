import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/font_constants.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/utils/svg_pictures.dart';

class GenericDropDown extends StatefulWidget {
  const GenericDropDown({
    super.key,
    required this.items,
    this.hintText,
    this.showLabel = true,
    this.hasBorder = true,
    this.borderType = InputBorderType.outline,
    this.borderColor,
    this.fillColor,
    this.preffixColor,
    this.preffixIcon,
    this.validate,
    this.onSave,
    this.onChanged,
    this.isRequired = false,
    this.currentValue,
  });

  final List<DropDownItem> items;
  final String? hintText;
  final bool showLabel;
  final bool hasBorder;
  final bool isRequired;
  final Color? borderColor;
  final InputBorderType borderType;
  final Color? fillColor;
  final Color? preffixColor;
  final String? preffixIcon;
  final Function? validate;
  final Function? onSave;
  final dynamic currentValue;
  final Function(dynamic)? onChanged;

  @override
  State<GenericDropDown> createState() => _GenericDropDownState();
}

class _GenericDropDownState extends State<GenericDropDown> {
  bool showError = true;
  dynamic value;

  @override
  void initState() {
    value ??= widget.currentValue;
    super.initState();
  }

  @override
  Widget build(BuildContext context) {
    return DropdownButtonFormField(
      menuMaxHeight: 200.h,
      borderRadius: BorderRadius.circular(16.r),
      iconSize: 20.w,
      style: getRegularStyle(
        fontSize: 14.sp,
        color: ColorConstants.greyColor45,
      ),
      icon: Icon(
        Icons.keyboard_arrow_down_outlined,
        size: 20.w,
        color: ColorConstants.greyColor45,
      ),
      value: widget.currentValue,
      validator: (v) => showError
          ? (widget.validate != null)
              ? widget.validate!(v?.toString()??"")
              : null
          : null,
      onSaved: (newValue) {
        if (showError == false) {
          setState(() {
            showError = true;
          });
        }
        (widget.onSave != null) ? widget.onSave!(newValue) : null;
      },
      onTap: () {
        if (showError) {
          setState(() {
            showError = false;
          });
        }
      },
      items: widget.items
          .map(
            (element) => DropdownMenuItem(
              value: element.value,
              child: GenericText(
                text: element.name,
                fontSize: 14.sp,
              ),
            ),
          )
          .toList(),
      onChanged: (v) {
        if (showError) {
          setState(() {
            showError = false;
          });
        }
        setState(() {
          value = v;
        });
        widget.onChanged?.call(v);
      },
      hint: GenericText(
        text: widget.hintText ?? '',
        fontSize: 14.sp,
        hasLineHeight: false,
      ),
      decoration: InputDecoration(
        filled: true,
        fillColor: widget.fillColor ?? ColorConstants.textBoxColor,
        alignLabelWithHint: true,
        label: widget.showLabel
            ? RichText(
                text: TextSpan(
                    style: TextStyle(
                        fontSize: 14.sp, color: ColorConstants.greyTextColor),
                    text: widget.hintText ?? '',
                    children: [
                      if (widget.isRequired)
                        TextSpan(
                          text: " *",
                          style: TextStyle(
                              fontSize: 14.sp,
                              color: ColorConstants.redBorderColor),
                        )
                    ]),
              )
            : null,
        prefixIcon: widget.preffixIcon != null
            ? Container(
                padding: EdgeInsets.only(
                  left: 16.w,
                  right: 10.w,
                ),
                child: CustomSVGPicture.asset(
                  widget.preffixIcon!,
                  color: ColorConstants.greyColor45,
                ),
              )
            : null,
        focusedErrorBorder: widget.hasBorder
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: ColorConstants.redColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        focusedBorder: widget.hasBorder
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: ColorConstants.primaryColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        enabledBorder: widget.hasBorder
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: widget.borderColor ?? ColorConstants.greyBorderColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        border: widget.hasBorder
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: widget.borderColor ?? ColorConstants.greyBorderColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        disabledBorder: widget.hasBorder
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: ColorConstants.greyColor91,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        errorBorder: widget.hasBorder
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: ColorConstants.redColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
      ),
    );
  }

  InputBorder _getBorder({
    required BorderSide borderSide,
    required BorderRadius borderRadius,
  }) {
    if (widget.borderType == InputBorderType.outline) {
      return OutlineInputBorder(
        borderSide: borderSide,
        borderRadius: borderRadius,
      );
    } else {
      return UnderlineInputBorder(
        borderSide: borderSide,
        borderRadius: borderRadius,
      );
    }
  }
}

class DropDownItem {
  final String name;
  final dynamic value;

  DropDownItem({required this.name, required this.value});
}
