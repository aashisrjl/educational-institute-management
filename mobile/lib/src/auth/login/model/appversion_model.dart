enum UpdateType {
  hardUpdate,
  softUpdate,
  notRequired;

  static UpdateType? fromString(String updateTypeStr) {
    switch (updateTypeStr.toLowerCase()) {
      case 'hard_update':
        return UpdateType.hardUpdate;
      case 'soft_update':
        return UpdateType.softUpdate;
      case 'not_required':
        return UpdateType.notRequired;
      default:
        return null; // or handle the invalid input case as needed
    }
  }
}

class AppVersionModel {
  final UpdateType? update;
  final bool? success;

  AppVersionModel({
    this.update,
    this.success,
  });

  factory AppVersionModel.fromJson(Map<String, dynamic> json) =>
      AppVersionModel(
        update: json["update"] != null
            ? UpdateType.fromString(json["update"])
            : UpdateType.notRequired,
        success: json["success"],
      );

  Map<String, dynamic> toJson() => {
        "update": update,
        "success": success,
      };
}
