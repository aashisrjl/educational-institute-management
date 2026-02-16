import 'package:flutter/material.dart';

extension StringExtension on String {
  DateTime toDate() {
    var date = DateTime.parse(
      this,
    );
    return date;
  }

  DateTime toLocalDate() {
    var date = DateTime.parse(
      this,
    );
    return date.toLocal();
  }

  TimeOfDay toTimeOfDay() {
    var date = DateTime.parse(this);
    var time = TimeOfDay(hour: date.hour, minute: date.minute);
    return time;
  }

  String replaceMultiple(Map<String, String> replacements) {
    String result = this;
    replacements.forEach((key, value) {
      result = result.replaceAll(key, value);
    });
    return result;
  }
}
