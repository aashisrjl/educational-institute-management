import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/controller/internet_connectivity_controller.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

class ErrorStateWidget extends StatefulWidget {
  final String exception;
  final String exceptionMsg;
  final bool showButoon;
  final String buttonText;
  final VoidCallback? onButtonPressed;
  final String? svgPath;
  const ErrorStateWidget({
    super.key,
    this.exception = "Oopsie!",
    this.exceptionMsg = "Our system's having a bad day. \nWe're Cheering it up!",
    this.showButoon = false,
    this.buttonText = "Try Again",
    this.onButtonPressed,
    this.svgPath,
  }) : assert(
          (showButoon && onButtonPressed != null) ||
              (!showButoon && onButtonPressed == null),
        );

  @override
  State<ErrorStateWidget> createState() => _ErrorStateWidgetState();
}

class _ErrorStateWidgetState extends State<ErrorStateWidget> {
  late final InternetConnectivityController advertisementController;

  @override
  void initState() {
    super.initState();
    advertisementController = Get.put(InternetConnectivityController());
  }

  @override
  void dispose() {
    Get.delete<InternetConnectivityController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          CustomSVGPicture.asset(widget.svgPath ?? SvgConstants.errorImage),
          SizedBox(height: 10.h),
          advertisementController.obx(
            (state) => Column(
              children: [
                GenericText(
                  text: (state ?? false)
                      ? widget.exception
                      : 'No internet connection',
                  fontSize: 24.sp,
                  hasLineHeight: false,
                  isBold: true,
                ),
                SizedBox(
                  height: 10.h,
                ),
                GenericText(
                  text: (state ?? false)
                      ? widget.exceptionMsg
                      : 'Please check your connection and try again.',
                  fontSize: 14,
                  hasLineHeight: false,
                  textAlign: TextAlign.center,
                ),
                if (widget.showButoon)
                  Padding(
                    padding: EdgeInsets.only(
                      top: 24.h,
                    ),
                    child: GenericButton(
                      buttonHeight: 40.h,
                      buttonTitle: widget.buttonText,
                      fontSize: 14.sp,
                      onPressed: () {
                        widget.onButtonPressed?.call();
                      },
                    ),
                  )
              ],
            ),
          ),
        ],
      ),
    );
  }
}
