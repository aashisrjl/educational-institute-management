extension IntExtension on int {
  String formatMsTime() {
    var remainingMinutes = this ~/ 60;
    var remainingSeconds = (this - remainingMinutes * 60);

    return "${remainingMinutes < 10 ? "0$remainingMinutes" : "$remainingMinutes"}:${remainingSeconds < 10 ? "0$remainingSeconds" : remainingSeconds}";
  }

  String countFormat() {
    int length = toString().length;
    if (length < 4) {
      return toString();
    }
    return "${(this / 1000).toStringAsFixed(1)} k";
  }
}
