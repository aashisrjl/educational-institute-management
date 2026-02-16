import 'dart:io';

import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get_core/src/get_main.dart';
import 'package:get/get_instance/get_instance.dart';
import 'package:path_provider/path_provider.dart';
import 'package:sikai/api/notification_repo.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/model/notification_topic.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/services/push_notification_service.dart';
import 'package:sikai/src/auth/login/screen/login_screen.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/secure_storage_client.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/sikaai_client.dart';

class LogoutHelper {
  Future<void> unsubscribeTopics() async {
    var notificationTopics = await NotificationRepo().fetchTopics();
    if (notificationTopics is! List<NotificationTopic>) return;
    if (notificationTopics.isEmpty) return;
    var topics = notificationTopics
        .map(
          (e) => e.topic!,
        )
        .toList();
    await Get.find<PushNotificationService>().unsubscribeTopic(
      topics,
    );
  }

  showLogoutDialog(BuildContext context) {
    showAnimatedDialogBox(
      context,
      hasOutlinePadding: true,
      child: GenericText(
        text: 'Are you sure  you want to logout?',
        textColor: ColorConstants.greyColor27,
        fontSize: 14.sp,
      ),
      cancelText: 'Cancel',
      confirmText: 'Logout',
      cancelTextColor: ColorConstants.redTextColor,
      onPressed: () async {
        Navigator.of(context).pop();
        showCustomDialog(
          context,
          widget: ShowAlertDialogBox(
              func: () async {
                return await LogoutHelper().logout(context);
              },
              title: ""),
        );
      },
    );
  }

  logout(BuildContext context) async {
    var rememberMe = await SecureClient.instance.getSecureValue(
      key: SecureConstants.remebermeKey,
    );

    await unsubscribeTopics();

    await SecureClient.instance.writeSecureValue(
      value: 'false',
      key: SecureConstants.loggedInStatusKey,
    );
    if (rememberMe.toString().toLowerCase() == 'false' ||
        rememberMe.toString().toLowerCase() == 'null') {
      await SecureClient.instance.deleteSecureValue(
        key: SecureConstants.usernameKey,
      );
    } else {
      await SecureClient.instance.writeSecureValue(
        key: SecureConstants.remebermeKey,
        value: 'true',
      );
    }
    await SecureClient.instance.deleteSecureValue(
      key: SecureConstants.tokenKey,
    );

    // var cacheDir = await getTemporaryDirectory();
    // var savePath =
    //     '${cacheDir.path}/customDownloadAboutUsVideo.mp4';

    try {
      // File videoFile = File(savePath);
      // await videoFile.delete();
      Directory dir = await getTemporaryDirectory();
      dir.deleteSync(recursive: true);
      await dir.create();
    } catch (e) {
      debugPrint(e.toString());
    }

    HiveHelper.instance.deleteAllHiveData();
    Get.deleteAll();
    SikaaiClient.refresh = '';
    SikaaiClient.token = '';
    if (context.mounted) {
      navigateAndRemoveAll(
        context,
        const LoginScreen(),
      );
    }
  }
}
