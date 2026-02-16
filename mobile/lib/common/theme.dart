import 'package:flutter/material.dart';
import 'package:sikai/common/color_constants.dart';

ThemeData getBasicTheme() {
  return ThemeData(
    scaffoldBackgroundColor: ColorConstants.whiteColor,
    primaryColor: ColorConstants.primaryColor,
    colorScheme: const ColorScheme.light(
      primary: ColorConstants.primaryColor,
      secondary: ColorConstants.primaryColor,
    ),
    appBarTheme: const AppBarTheme(
      iconTheme: IconThemeData(color: Colors.white),
      color: ColorConstants.primaryColor, //<-- SEE HERE
      shadowColor: Colors.transparent,
    ),
    datePickerTheme: const DatePickerThemeData(
      surfaceTintColor: ColorConstants.backgroundColor,
      // todayForegroundColor:
      //     WidgetStatePropertyAll(ColorConstants.backgroundColor),
      rangeSelectionBackgroundColor: ColorConstants.primaryColor75,
      // dayBackgroundColor: WidgetStatePropertyAll(ColorConstants.primaryColor),
    ),
    fontFamily: 'Urbanist',
  );
}
