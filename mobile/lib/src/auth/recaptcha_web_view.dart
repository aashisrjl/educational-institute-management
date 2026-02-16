import 'dart:async';
import 'dart:developer';

import 'package:flutter/material.dart';
import 'package:sikai/api/recaptcha_repo.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/config/env.dart';
import 'package:sikai/common/htmlConstants/recaptcha_html.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_appbar.dart';
import 'package:sikai/utils/show_loading.dart';
import 'package:webview_flutter_plus/webview_flutter_plus.dart';

class RecaptchaWebView extends StatefulWidget {
  final Function(bool success) onVerificationSuccess;
  final Function(String? message) onVerificationFail;
  final bool showAppBar;

  const RecaptchaWebView({
    super.key,
    required this.onVerificationSuccess,
    required this.onVerificationFail,
    this.showAppBar = true,
  });

  @override
  State<RecaptchaWebView> createState() => _RecaptchaWebViewState();
}

class _RecaptchaWebViewState extends State<RecaptchaWebView> {
  late WebViewControllerPlus _controller;
  Timer? _timer;

  startTimer() {
    _timer = Timer(
      const Duration(seconds: 30),
      () {
        widget.onVerificationFail("Expired");
        _controller.reload();
      },
    );
  }

  @override
  void initState() {
    _controller = WebViewControllerPlus()
      // ..loadFlutterAssetServer("assets/html/recaptcha.html", )
      ..loadHtmlString(getRecaptchaHtmlData(Env.siteKey),
          baseUrl: Env.recaptchaUrl)
      ..setBackgroundColor(ColorConstants.backgroundColor)
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..enableZoom(true)
      ..addJavaScriptChannel(
        "Captcha",
        onMessageReceived: (message) {
          if (message.message == "expired") {
            log("The captcha has expired.");
            widget.onVerificationFail("Expired");
          } else {
            log("The token is ${message.message}");
            validateToken(message.message);
          }
        },
      );
    super.initState();
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      onPopInvokedWithResult: (didPop, result) {
        widget.onVerificationFail(null);
      },
      child: Container(
        color: ColorConstants.backgroundColor,
        child: Column(
          children: [
            if (widget.showAppBar)
              const GenericAppBar(
                text: "Recaptcha",
              ),
            Expanded(
              child: WebViewWidget(
                controller: _controller,
              ),
            ),
          ],
        ),
      ),
    );
  }

  void validateToken(String token) async {
    showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
        func: () async {
          try {
            var response = await RecaptchaRepo().recaptcha(token);

            if (response.runtimeType == CustomException) {
              throw response;
            } else {
              return response;
            }
          } on CustomException catch (e) {
            return getCustomException(e.message);
          } catch (e) {
            return getCustomException("Failed to validate captcha");
          }
        },
        title: "",
        failureFunc: () {
          if (widget.showAppBar) {
            Navigator.of(context).pop();
          }
          widget.onVerificationFail("Failed to validate");
        },
        secondFunc: () async {
          if (widget.showAppBar) {
            Navigator.of(context).pop();
            startTimer();
          }
          widget.onVerificationSuccess(true);
        },
      ),
    );
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }
}
