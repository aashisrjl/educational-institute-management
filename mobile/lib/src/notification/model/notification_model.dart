class NotificationModel {
  String? notificationId;
  String? title;
  String? description;
  String? createdAt;
  int? device;
  int? topic;
  dynamic data;

  NotificationModel(
      {this.notificationId,
      this.title,
      this.description,
      this.createdAt,
      this.device,
      this.topic,
      this.data});

  NotificationModel.fromJson(Map<String, dynamic> json) {
    notificationId = json['notification_id'];
    title = json['title'];
    description = json['description'];
    createdAt = json['created_at'];
    device = json['device'];
    topic = json['topic'];
    data = json['data'];
  }

  Map<String, dynamic> toJson() {
    final Map<String, dynamic> data = <String, dynamic>{};
    data['notification_id'] = notificationId;
    data['title'] = title;
    data['description'] = description;
    data['created_at'] = createdAt;
    data['device'] = device;
    data['topic'] = topic;
    data['data'] = this.data;
    return data;
  }

  static List<NotificationModel> listFromJson(List<dynamic> listJson) =>
      List<NotificationModel>.from(
        listJson.map(
          (listJson) => NotificationModel.fromJson(listJson),
        ),
      );
}
