extension StringExtension on String {
  String convertIntoTime() {
    int h, m, s;

    h = int.parse(this) ~/ 3600;

    m = ((int.parse(this) - h * 3600)) ~/ 60;

    s = int.parse(this) - (h * 3600) - (m * 60);

    String minuteLeft = m.toString().length < 2 ? '0$m' : m.toString();

    String secondsLeft = s.toString().length < 2 ? '0$s' : s.toString();

    String result = '$minuteLeft:$secondsLeft';
    return result;
  }
}
