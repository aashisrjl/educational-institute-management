import 'package:sikai/utils/generic_scaffold.dart';

class HexColor extends Color {
  static int _getColorFromHex(String hexColor) {
    hexColor = hexColor.toUpperCase().replaceAll('#', '');
    if (hexColor.length == 6) {
      hexColor = 'FF$hexColor';
    } else {
      return int.parse('FF696FD7', radix: 16);
    }
    try {
      return int.parse(hexColor, radix: 16);
    } catch (e) {
      return int.parse('FF696FD7', radix: 16);
    }
  }

  HexColor(String hexColor) : super(_getColorFromHex(hexColor));
}
