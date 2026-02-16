import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/change_password_api.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/secure_constants.dart';
import 'package:sikai/src/auth/login/screen/login_screen.dart';
import 'package:sikai/utils/animated_dialog_box.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/hive_helper.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/secure_storage_client.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:sikai/utils/sikaai_client.dart';

class ChangePasswordController extends GetxController {
  changePassword(
    BuildContext context,
    String oldPassword,
    String newPassword,
    String confirmPassword,
    String? otp,
    String? email, {
    bool isReset = false,
  }) async {
    showAnimatedDialogBox(
      context,
      child: GenericText(
        text: 'Are you sure you want to change your password?',
        textColor: ColorConstants.greyColor27,
        fontSize: 14.sp,
      ),
      cancelText: 'No',
      confirmText: 'Yes',
      cancelTextColor: ColorConstants.redTextColor,
      onPressed: () async {
        Navigator.pop(context);
        await showCustomDialog(
          context,
          widget: ShowAlertDialogBox(
            func: () async {
              var response = isReset == false
                  ? await ChangePasswordApi().changePasswordApi(
                      oldPassword,
                      newPassword,
                      confirmPassword,
                    )
                  : ChangePasswordApi().resetPasswordApi(
                      otp.toString(),
                      email.toString(),
                      oldPassword,
                      newPassword,
                      confirmPassword,
                    );
              return response;
            },
            secondFunc: () async {
              var rememberme = await SecureClient.instance.getSecureValue(
                key: SecureConstants.remebermeKey,
              );
              if (rememberme.toString().toLowerCase() == 'false' ||
                  rememberme.toString().toLowerCase() == 'null') {
                await SecureClient.instance.deleteSecureValue(
                  key: SecureConstants.usernameKey,
                );
              } else {
                await SecureClient.instance.writeSecureValue(
                  key: SecureConstants.remebermeKey,
                  value: 'true',
                );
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
            },
            title: '',
          ),
        );
      },
    );
  }
}
