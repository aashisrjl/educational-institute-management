import 'package:intl/intl.dart';
import 'package:nepali_utils/nepali_utils.dart';

extension DateExtension on DateTime {
  String yyyymmdd() {
    DateFormat formatter = DateFormat("yyyy-MM-dd");
    String formatted = formatter.format(this);
    return formatted;
  }

  String prettyDateTime() {
    DateFormat formatter = DateFormat("hh:mm a, dd MMM y");
    String formatted = formatter.format(this);
    return formatted;
  }

  String prettyTime() {
    DateFormat formatter = DateFormat("hh:mm a");
    String formatted = formatter.format(this);
    return formatted;
  }

  String prettyDate() {
    DateFormat formatter = DateFormat("MMMM dd y");
    String formatted = formatter.format(this);
    return formatted;
  }

  String prettyDateMY() {
    DateFormat formatter = DateFormat("MMMM, y");
    String formatted = formatter.format(this);
    return formatted;
  }

  String admitCardDate() {
    var nepDate = toNepaliDateTime();
    return "${nepDate.yyyymmdd()} (${prettyDate()})";
  }

  String examNepaliDate() {
    var nepDate = toNepaliDateTime();
    return nepDate.format("yyyy-MMM-dd");
  }

  bool isSameDay(DateTime other) {
    return year == other.year && month == other.month && day == other.day;
  }

  String timeAgo() {
    final now = DateTime.now();
    final difference = now.difference(this);

    if (difference.inSeconds < 60) {
      return '${difference.inSeconds} seconds ago';
    } else if (difference.inMinutes < 60) {
      return '${difference.inMinutes} minutes ago';
    } else if (difference.inHours < 24) {
      return '${difference.inHours} hours ago';
    } else if (difference.inDays < 7) {
      return '${difference.inDays} days ago';
    } else {
      return DateFormat('yMMMd').format(this);
    }
  }

  String formattedDate() {
    final now = DateTime.now();
    final difference = now.difference(this).inDays;

    if (difference == 0) {
      return 'Today';
    } else if (difference == 1) {
      return 'Yesterday';
    } else {
      return DateFormat('MMMM d').format(this);
    }
  }

  String formatDifference(DateTime endDate) {
    var startDate = this;
    Duration difference = endDate.difference(startDate);

    // If the difference is less than a day, show in hours and minutes
    if (difference.inDays == 0) {
      var startTime = startDate.millisecondsSinceEpoch;
      var endTime = endDate.millisecondsSinceEpoch;
      var totalTime = (endTime - startTime).abs() ~/ 1000;

      var hours = totalTime ~/ 3600;

      var minutes = (totalTime - (hours * 3600)) ~/ 60;

      var hrsString = hours >0?"$hours ${hours > 1 ? "hours" : "hour"}":"";
      var minString =
          minutes > 0 ? " $minutes ${minutes > 1 ? "minutes" : "minute"}" : "";
      return "$hrsString$minString";
    }

    int years = (difference.inDays / 365).floor();
    int months = ((difference.inDays % 365) / 30).floor();
    int days = (difference.inDays % 365) % 30;

    StringBuffer buffer = StringBuffer();

    if (years > 0) buffer.write('$years year${years > 1 ? 's' : ''} ');
    if (months > 0) buffer.write('$months month${months > 1 ? 's' : ''} ');
    if (days > 0) buffer.write('$days day${days > 1 ? 's' : ''}');

    return buffer.toString().trim();
  }
}
