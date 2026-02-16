import 'dart:developer';

import 'package:sikai/common/enums.dart';
import 'package:sikai/common/model/notification_topic.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class NotificationRepo {
  final _sikaaiClient = SikaaiClient.instance;

  registerNotificationDevice(
      {required String token, required int userId}) async {
    try {
      Map<String, dynamic> body = {"token": token, "user": userId};

      var response = await _sikaaiClient.request(
          requestType: RequestType.postWithToken,
          url: Urls.notificationRegister,
          parameter: body);

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        return response;
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchNotifications() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.get,
        url: Urls.notificationFetch,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data['data'].isNotEmpty) {
          return response;
        } else {
          throw "No Data to Show";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  Future<int> getNotificationCount() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.get,
        url: Urls.notificationCount,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null &&
            response.data['data'].runtime == int) {
          return response.data['data'] ?? 0;
        } else {
          throw "No Data to Show";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return 0;
    }
  }

  saveNotificationTopic(String topic) async {
    try {
      var body = {"topic": [topic]};

      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        parameter: body,
        url: Urls.saveNotificationTopic,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null) {
          return response.data['data']["topic_id"];
        } else {
          throw "Something went wrong";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  Future<dynamic> fetchTopics() async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getWithToken,
        url: Urls.fetchNotificationTopic,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['data'] != null && response.data['data'].isNotEmpty) {
          return NotificationTopic.toListFromJson(response.data['data']);
        } else {
          throw "Something went wrong";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  subscribeTopics({
    required String fcmToken,
    required List<String> topics
}) async {
    try {

      var data = {
        "registration_tokens": [fcmToken],
        "topics": topics
      };

      log("The request data  ===> $data");

      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.subNotificationTopic,
        parameter: data
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        return true;
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  unsubscribeTopics({
    required String fcmToken,
    required List<String> topics
  }) async {
    try {

      var data = {
        "registration_tokens": [fcmToken],
        "topics": topics
      };


      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.unSubNotificationTopic,
        parameter: data
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        return true;
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }


}
