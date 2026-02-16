import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/double_extension.dart';

/// Font weights......
class FontWeightConstants {
  static const FontWeight regular = FontWeight.w400;
  static const FontWeight medium = FontWeight.w500;
  static const FontWeight semiBold = FontWeight.w600;
  static const FontWeight bold = FontWeight.w700;
}

/// Font family......
class FontFamilyConstant {
  static const String fontFamily = 'Urbanist';
}

/// Textstyle for text widget......
TextStyle _getTextStyle(
  double? fontSize,
  String fontFamily,
  FontWeight fontWeight,
  Color? color,
  bool hasLineHeight,
  bool isItalic,
) {
  return TextStyle(
    fontSize: fontSize?.getFontSize() ?? 12.sp,
    fontFamily: fontFamily,
    fontWeight: fontWeight,
    color: color ?? ColorConstants.greyColor9,
    height: hasLineHeight ? 1.5 : null,
    fontStyle: isItalic ? FontStyle.italic : FontStyle.normal,
  );
}

// regular text style
TextStyle getRegularStyle({
  double? fontSize,
  Color? color,
  bool hasLineHeight = true,
  bool isItalic = false,
}) {
  return _getTextStyle(
    fontSize,
    FontFamilyConstant.fontFamily,
    FontWeightConstants.regular,
    color,
    hasLineHeight,
    isItalic,
  );
}

// bold text style
TextStyle getBoldStyle({
  double? fontSize,
  Color? color,
  bool hasLineHeight = true,
  bool isItalic = false,
}) {
  return _getTextStyle(
    fontSize,
    FontFamilyConstant.fontFamily,
    FontWeightConstants.bold,
    color,
    hasLineHeight,
    isItalic,
  );
}

// semi bold text style
TextStyle getSemiBoldStyle({
  double? fontSize,
  Color? color,
  bool hasLineHeight = true,
  bool isItalic = false,
}) {
  return _getTextStyle(
    fontSize,
    FontFamilyConstant.fontFamily,
    FontWeightConstants.semiBold,
    color,
    hasLineHeight,
    isItalic,
  );
}

// medium text style
TextStyle getMediumStyle({
  double? fontSize,
  Color? color,
  bool hasLineHeight = true,
  bool isItalic = false,
}) {
  return _getTextStyle(
    fontSize,
    FontFamilyConstant.fontFamily,
    FontWeightConstants.medium,
    color,
    hasLineHeight,
    isItalic,
  );
}
