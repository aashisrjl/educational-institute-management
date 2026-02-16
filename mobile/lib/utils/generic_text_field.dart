// ignore_for_file: avoid_dynamic_calls

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/svg_pictures.dart';

class GenericTextField extends StatefulWidget {
  final TextInputType? keyboardType;
  final TextInputAction? keyboardAction;
  final InputBorderType borderType;
  final bool? obscureText;
  final String? preffixIcon;
  final String? suffixIcon;
  final bool? hasPreffix;
  final bool? hasSuffix;
  final bool? isPasswordField;
  final String? hintText;

  // final VoidCallback? onSuffixPressed;
  final TextEditingController textController;
  final int? minLines;
  final int? maxLines;
  final bool? readOnly;
  final bool? hasBorder;
  final Function? validate;
  final int? maxLength;
  final bool isNumber;
  final bool isRemoveDot;
  final bool showLabel;
  final bool isRequired;
  final Function(String)? onChanged;
  final Function(String)? onSubmit;
  final bool isEmote;
  final Function? onSave;
  final VoidCallback? onTextFieldTap;
  final FocusNode? focusNode;
  final Color? fillColor;
  final Color? borderColor;
  final Color? preffixColor;
  final Color? suffixColor;
  final VoidCallback? onSuffixIconPressed;

  const GenericTextField({
    super.key,
    this.borderType = InputBorderType.outline,
    this.keyboardType = TextInputType.text,
    this.keyboardAction = TextInputAction.done,
    this.obscureText = false,
    this.preffixIcon,
    this.suffixIcon,
    this.hasPreffix = false,
    this.hintText,
    this.isPasswordField = false,
    this.hasSuffix = false,
    this.hasBorder = true,
    this.isRequired = false,
    // this.onSuffixPressed,
    this.maxLines = 1,
    this.minLines = 1,
    this.readOnly = false,
    this.validate,
    this.maxLength,
    this.isNumber = false,
    this.isEmote = false,
    this.isRemoveDot = false,
    this.showLabel = true,
    this.onTextFieldTap,
    this.onChanged,
    this.onSave,
    this.focusNode,
    required this.textController,
    this.fillColor,
    this.borderColor,
    this.preffixColor,
    this.suffixColor,
    this.onSubmit,
    this.onSuffixIconPressed,
  }) : assert(
          (hasPreffix == false && preffixIcon == null) ||
              (hasPreffix != null && hasPreffix == true) && preffixIcon != null,
          (hasSuffix == false && suffixIcon == null) ||
              (hasSuffix != null && hasSuffix == true) && suffixIcon != null,
        );

  @override
  State<GenericTextField> createState() => _GenericTextFieldState();
}

class _GenericTextFieldState extends State<GenericTextField> {
  bool obscureText = false;

  @override
  void initState() {
    super.initState();
    obscureText = widget.obscureText ?? false;
  }

  bool showError = true;

  @override
  Widget build(BuildContext context) {
    return TextFormField(
      autofocus: false,
      onTapOutside: (event) {
        FocusScope.of(context).unfocus();
        setState(() {
          showError = true;
        });
      },
      keyboardType: widget.keyboardType,
      textInputAction: widget.keyboardAction,
      cursorColor: ColorConstants.primaryColor,
      onTap: () {
        if (showError) {
          setState(() {
            showError = false;
          });
        }
        if (widget.onTextFieldTap != null) {
          // ignore: prefer_null_aware_method_calls
          widget.onTextFieldTap!();
        }
      },

      onFieldSubmitted: widget.onSubmit,
      obscuringCharacter: '●',
      controller: widget.textController,
      autovalidateMode: AutovalidateMode.onUserInteraction,
      readOnly: widget.readOnly!,
      onChanged: (v) {
        if (showError) {
          setState(() {
            showError = false;
          });
        }
        if (widget.onChanged != null) {
          // ignore: prefer_null_aware_method_calls
          widget.onChanged!(v);
        }
      },
      onSaved: (newValue) {
        if (showError == false) {
          setState(() {
            showError = true;
          });
        }
        (widget.onSave != null) ? widget.onSave!(newValue) : null;
      },
      // validator: widget.validate == null
      //     ? (value) {
      //         if (value!.isEmpty) {
      //           return 'Field is empty';
      //         }
      //         return null;
      //       }
      //     : (newvalue) => widget.validate!(newvalue),
      validator: (value) => showError
          ? (widget.validate != null)
              ? widget.validate!(value)
              : null
          : null,
      scrollPadding: EdgeInsets.only(
        bottom: MediaQuery.of(context).viewInsets.bottom,
      ),
      // cursorHeight: 20.w,

      obscureText: obscureText,
      minLines: widget.minLines,
      maxLines: widget.minLines! > 1 ? null : widget.maxLines,
      maxLength: widget.maxLength,
      focusNode: widget.focusNode,
      inputFormatters: [
        LengthLimitingTextInputFormatter(widget.maxLength),
        if (!widget.isEmote)
          FilteringTextInputFormatter.deny(
            RegExp(
              r'(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])',
            ),
          ),
        if (widget.isNumber)
          FilteringTextInputFormatter.allow(
            RegExp(r'[\d.\d]+$'),
          ),
        if (widget.isRemoveDot)
          FilteringTextInputFormatter.allow(
            RegExp(r'[\d]+$'),
          ),
      ],
      style: getRegularStyle(
        fontSize: 14,
        color: ColorConstants.greyColor45,
      ),
      decoration: InputDecoration(
        errorMaxLines: 3,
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
        border: widget.hasBorder! ? null : InputBorder.none,
        focusedErrorBorder: widget.hasBorder!
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: ColorConstants.redColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        fillColor: widget.fillColor ?? ColorConstants.textBoxColor,
        filled: true,
        isDense: true,
        isCollapsed: true,
        prefixIcon: widget.hasPreffix!
            ? Container(
                padding: EdgeInsets.only(left: 16.w, right: 10.w),
                child: CustomSVGPicture.asset(
                  widget.preffixIcon!,
                  color: widget.preffixColor ?? ColorConstants.greyColor45,
                ),
              )
            : null,
        prefixIconConstraints: widget.hasPreffix!
            ? BoxConstraints(
                maxHeight: 24.w,
                // maxWidth: 24.w,
              )
            : null,
        suffixIconConstraints: widget.hasSuffix!
            ? BoxConstraints(
                maxHeight: 24.w,
                // maxWidth: 24.w,
              )
            : null,
        suffixIcon: widget.isPasswordField!
            ? Material(
                type: MaterialType.transparency,
                color: Colors.transparent,
                shape: const CircleBorder(),
                clipBehavior: Clip.hardEdge,
                child: IconButton(
                  // splashColor: ColorConstants.primaryColor,
                  splashColor: Colors.transparent,
                  // splashRadius: 24,
                  // constraints: BoxConstraints(maxHeight: 24.w),
                  // onPressed: widget.onSuffixPressed,
                  onPressed: () {
                    setState(
                      () {
                        obscureText = !obscureText;
                      },
                    );
                  },
                  // padding: EdgeInsets.only(right: 16.w),
                  icon: CustomSVGPicture.asset(
                    obscureText
                        ? SvgConstants.eyeCloseIcon
                        : SvgConstants.eyeOpenIcon,
                    color: widget.suffixColor,
                  ),
                ),
              )
            : widget.hasSuffix!
                ? GestureDetector(
                    onTap: widget.onSuffixIconPressed,
                    child: Container(
                      padding: EdgeInsets.only(left: 16.w, right: 10.w),
                      child: CustomSVGPicture.asset(
                        widget.suffixIcon!,
                        color: widget.suffixColor ?? ColorConstants.greyColor45,
                      ),
                    ),
                  )
                : const SizedBox.shrink(),
        hintText: widget.hintText ?? '',
        hintStyle: getRegularStyle(
          fontSize: 14.sp,
          color: ColorConstants.greyColor45,
        ),
        contentPadding: EdgeInsets.symmetric(
          vertical: 16.w,
          horizontal: (widget.hasPreffix! || widget.hasSuffix!) ? 0.w : 16.w,
        ),
        // border: OutlineInputBorder(
        //   borderSide: BorderSide(
        //     width: 0.1.w,
        //     color: ColorConstants.redColor,
        //   ),
        //   borderRadius: BorderRadius.circular(8.r),
        // ),
        focusedBorder: widget.hasBorder!
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: ColorConstants.primaryColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        enabledBorder: widget.hasBorder!
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: widget.borderColor ?? ColorConstants.greyBorderColor,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        disabledBorder: widget.hasBorder!
            ? _getBorder(
                borderSide: BorderSide(
                  width: 1.w,
                  color: ColorConstants.greyColor91,
                ),
                borderRadius: BorderRadius.circular(8.r),
              )
            : InputBorder.none,
        // errorBorder: InputBorder.none,
        errorBorder: widget.hasBorder!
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
      );
    }
  }
}

enum InputBorderType { underline, outline }
