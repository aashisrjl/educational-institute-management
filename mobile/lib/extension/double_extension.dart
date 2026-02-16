import 'package:flutter_screenutil/flutter_screenutil.dart';

extension FontSize on double {
  double getFontSize() {
    return sp;
  }
}

extension FormatNumber on double {
  String formatNumber() {
    if (this == toInt()) {
      // If the number is a whole number, return it as an integer
      return toInt().toString();
    } else {
      // Otherwise, return it formatted to 1 decimal place if necessary
      return toStringAsFixed(1)
          .replaceAll(RegExp(r'[0]+$'), '')
          .replaceAll(RegExp(r'[.]$'), '');
    }
  }
}
