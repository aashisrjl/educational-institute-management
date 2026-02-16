import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/svg_pictures.dart';

showCustomDialog(BuildContext context,
    {required Widget widget, Color? barrierColor}) async {
  return await showDialog(
      context: context,
      barrierColor: barrierColor ?? Colors.black.withOpacity(0.4),
      builder: (_) => widget);
}

class ShowAlertDialogBox extends StatefulWidget {
  const ShowAlertDialogBox({
    Key? key,
    required this.func,
    required this.title,
    this.secondFunc,
    this.failureFunc,
    this.goOnline = false,
    this.isLogin = false,
    this.autoDismiss = true,
    this.successWidget,
    this.failureWidget,
  })  : assert((!autoDismiss && secondFunc == null) ||
            (autoDismiss || secondFunc == null)),
        super(key: key);

  final Function func;
  final Function? secondFunc;
  final Function? failureFunc;
  final String title;
  final bool? goOnline;
  final bool? isLogin;
  final bool autoDismiss;
  final Widget? successWidget;
  final Widget? failureWidget;

  @override
  State<ShowAlertDialogBox> createState() => _ShowAlertDialogBoxState();
}

class _ShowAlertDialogBoxState extends State<ShowAlertDialogBox> {
  Widget currentWidget = Center(
    child: LoadingAnimationWidget.loadingAnimation(
      color: ColorConstants.whiteColor,
      size: 50.h,
    ),
  );

  bool? isSuccess;

  @override
  void initState() {
    super.initState();
    widget.func().then(
      (v) {
        FocusScope.of(context).unfocus();

        if (v == null) {
          Future.delayed(
            const Duration(milliseconds: 500),
          ).then((value) => Navigator.pop(context));
        } else if (v.runtimeType != CustomException) {
          var message = v.data as Map<String, dynamic>;
          isSuccess = true;
          if (widget.isLogin == false) {
            setState(
              () {
                
                currentWidget = Material(
                  borderRadius: BorderRadius.circular(12.r),
                  child: Padding(
                    padding: EdgeInsets.all(10.0.r),
                    child: widget.successWidget ??
                        Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            CustomSVGPicture.asset(
                              SvgConstants.successIcon,
                              height: 50.w,
                              width: 50.w,
                              color: ColorConstants.greenTextColor,
                            ),
                            SizedBox(height: 12.h),
                            GenericText(
                              text: 'Success',
                              textColor: ColorConstants.greyColor27,
                              fontSize: 16.sp,
                              isSemiBold: true,
                            ),
                            SizedBox(height: 12.h),
                            GenericText(
                              text: message['message'].toString(),
                              textColor: ColorConstants.greyColor27,
                              fontSize: 14.sp,
                              hasLineHeight: false,
                            ),
                          ],
                        ),
                  ),
                );
              },
            );
          }
          if (widget.autoDismiss) {
            Future.delayed(
              const Duration(
                milliseconds: 1000,
              ),
              () {
                Navigator.pop(context);
                if (isSuccess!) {
                  if (widget.secondFunc != null) {
                    widget.secondFunc?.call();
                  }
                } else {
                  if (widget.failureFunc != null) {
                    widget.failureFunc?.call();
                  }
                }
              },
            );
          }
        } else {
          var err = v as CustomException;
          err.message == 'Mobile already exist.' && widget.goOnline! == true
              ? isSuccess = true
              : isSuccess = false;

          setState(
            () {
              currentWidget = Material(
                borderRadius: BorderRadius.circular(12.r),
                child: Padding(
                  padding: EdgeInsets.all(10.0.r),
                  child: widget.failureWidget ??
                      Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          CustomSVGPicture.asset(
                            SvgConstants.failureIcon,
                            height: 50.w,
                            width: 50.w,
                            color: ColorConstants.redIconColor,
                          ),
                          SizedBox(height: 12.h),
                          GenericText(
                            text: 'Failure',
                            textColor: ColorConstants.greyColor27,
                            fontSize: 16.sp,
                            isSemiBold: true,
                          ),
                          SizedBox(height: 12.h),
                          GenericText(
                            text: err.message.toString(),
                            textColor: ColorConstants.greyColor27,
                            fontSize: 14.sp,
                          ),
                        ],
                      ),
                ),
              );
            },
          );
          if (widget.autoDismiss) {
            Future.delayed(
              const Duration(milliseconds: 1000),
              () {
                // err.message.toString().toLowerCase() == 'email not verified.'
                //     ? null
                //     :
                Navigator.pop(context);
                if (isSuccess!) {
                  if (widget.secondFunc != null) {
                    widget.secondFunc?.call();
                  }
                } else {
                  if (widget.failureFunc != null) {
                    widget.failureFunc?.call();
                  }
                }
              },
            );
          }
        }
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop:false,
      child: Container(
        margin: EdgeInsets.symmetric(horizontal: 12.w),
        child: AnimatedSwitcher(
          duration: const Duration(milliseconds: 300),
          switchInCurve: Curves.easeIn,
          switchOutCurve: Curves.easeOut,
          child: currentWidget,
          transitionBuilder: (Widget child, Animation<double> animation) =>
              ScaleTransition(
            scale: animation,
            child: child,
          ),
        ),
      ),
    );
  }
}
