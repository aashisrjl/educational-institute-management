import 'package:flutter/material.dart';

MaterialColor getMaterialColor(Color color) {
  Map<int, Color> shades = {50: color};
  return MaterialColor(color.value, shades);
}
