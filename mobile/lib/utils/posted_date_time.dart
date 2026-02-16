import 'package:intl/intl.dart';

class PostedDateTime {
  String postedDateTime(String dateTime) {
    DateTime postedTime = DateTime.parse(
      dateTime,
    );
    Duration timeDifference = DateTime.now().difference(postedTime);
    String formattedTimeDifference = '';
    if (timeDifference.inDays == 1) {
      formattedTimeDifference = '${timeDifference.inDays} day ago';
      return formattedTimeDifference;
    } else if (timeDifference.inDays > 3) {
      return DateFormat.yMMMMd().format(postedTime);
    } else if (timeDifference.inDays > 0) {
      formattedTimeDifference = '${timeDifference.inDays} days ago';
      return formattedTimeDifference;
    } else if (timeDifference.inHours == 1) {
      formattedTimeDifference = '${timeDifference.inHours} hour ago';
      return formattedTimeDifference;
    } else if (timeDifference.inHours > 0) {
      formattedTimeDifference = '${timeDifference.inHours} hours ago';
      return formattedTimeDifference;
    } else if (timeDifference.inMinutes == 1) {
      formattedTimeDifference = '${timeDifference.inMinutes} minute ago';
      return formattedTimeDifference;
    } else if (timeDifference.inMinutes > 0) {
      formattedTimeDifference = '${timeDifference.inMinutes} minutes ago';
      return formattedTimeDifference;
    } else if (timeDifference.inMinutes < 0) {
      formattedTimeDifference = '${timeDifference.inMinutes} minutes ago';
      return DateFormat.yMMMMd().format(postedTime);
    } else {
      formattedTimeDifference = 'just now';
      return formattedTimeDifference;
    }
  }

  String timeAgo(String timestamp) {
    DateTime parsedTime = DateTime.parse(timestamp);
    DateTime now = DateTime.now();
    Duration difference = now.difference(parsedTime);

    if (difference.inSeconds < 60) {
      return "${difference.inSeconds} seconds ago";
    } else if (difference.inMinutes < 60) {
      return "${difference.inMinutes} minutes ago";
    } else if (difference.inHours < 24) {
      return "${difference.inHours} hours ago";
    } else if (difference.inDays < 30) {
      return "${difference.inDays} ${difference.inDays == 1 ? "day" : "days"} ago";
    } else if (difference.inDays < 365) {
      int months = (difference.inDays / 30).floor();
      return "$months months ago";
    } else {
      int years = (difference.inDays / 365).floor();
      return "$years years ago";
    }
  }
}
