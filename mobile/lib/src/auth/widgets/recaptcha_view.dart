import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/auth/recaptcha_web_view.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/navigation_util.dart';

class RecaptchaView extends StatefulWidget {
  final ValueNotifier<bool> recaptchaValidate;

  const RecaptchaView({super.key, required this.recaptchaValidate});

  @override
  State<RecaptchaView> createState() => _RecaptchaViewState();
}

class _RecaptchaViewState extends State<RecaptchaView> {
  bool isLoading = false;
  late ValueNotifier<bool> recaptchaValidate;
  String? _message;

  Timer? _timer;

  startTimer() {
    _timer = Timer(
      const Duration(seconds: 30),
      () {
        widget.recaptchaValidate.value = false;
        setState(() {
          _message = "Recaptcha validation Expired";
        });
      },
    );
  }

  @override
  void initState() {
    recaptchaValidate = widget.recaptchaValidate;
    super.initState();
  }

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {
        setState(() {
          isLoading = true;
        });
      
        if (kIsWeb) {
          setState(() {
            isLoading = false;
            recaptchaValidate.value = false;
            _message = "Recaptcha is not supported on web.";
          });
          return;
        }
        navigate(
            context,
            RecaptchaWebView(
              onVerificationFail: (message) {
                _message = message;

                setState(() {
                  isLoading = false;
                  recaptchaValidate.value = false;
                  _message = message;
                });
              },
              onVerificationSuccess: (success) {
                setState(() {
                  isLoading = false;
                  recaptchaValidate.value = success;
                  _message = success ? null : "Recaptcha failed";
                  if (success) startTimer();
                });
              },
            ));
      },
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          Center(
            child: Container(
              padding: EdgeInsets.symmetric(
                horizontal: 20.w,
                vertical: 12.h,
              ),
              decoration: BoxDecoration(
                  color: const Color(0xFFf9f9f9),
                  border: Border.all(color: ColorConstants.greyBorderColor)),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  ValueListenableBuilder<bool>(
                      valueListenable: recaptchaValidate,
                      builder: (context, value, child) {
                        return Row(
                          children: [
                            isLoading
                                ? const SizedBox(
                                    height: 18,
                                    width: 18,
                                    child: CircularProgressIndicator(
                                      color: Colors.blue,
                                    ),
                                  )
                                : value
                                    ? const Icon(
                                        Icons.check,
                                        color: Colors.green,
                                      )
                                    : Container(
                                        height: 18,
                                        width: 18,
                                        decoration: BoxDecoration(
                                            border: Border.all(
                                              color: Colors.grey,
                                            ),
                                            borderRadius:
                                                BorderRadius.circular(4)),
                                      ),
                            SizedBox(
                              width: 8.w,
                            ),
                            Text(
                              "I'm not robot",
                              style: TextStyle(
                                  fontSize: 16.sp,
                                  fontWeight: FontWeight.w500,
                                  color: ColorConstants.greyTextColor),
                            ),
                          ],
                        );
                      }),
                  SizedBox(width: 24.w,),
                  Image.asset(
                    PngConstants.recaptcha,
                    height: 54.r,
                    width: 54.r,
                  )
                ],
              ),
            ),
          ),
          Text(
            _message ?? "",
            style: const TextStyle(
              fontSize: 12,
              color: ColorConstants.redTextColor,
            ),
          )
        ],
      ),
    );
  }

  @override
  dispose() {
    super.dispose();
    _timer?.cancel();
  }
}
