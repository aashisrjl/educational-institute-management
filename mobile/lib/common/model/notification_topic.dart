class NotificationTopic {
  String? topic;
  int? user;

  NotificationTopic({this.topic, this.user});

  NotificationTopic.fromJson(Map<String, dynamic> json) {
    topic = json['topic'];
    user = json['user'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['topic'] = topic;
    data['user'] = user;
    return data;
  }

  static List<NotificationTopic> toListFromJson(Object? listJson) =>
      listJson is List
          ? List<NotificationTopic>.from(
              listJson.map(
                (json) => NotificationTopic.fromJson(json),
              ),
            )
          : [];
}
