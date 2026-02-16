import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_button.dart';

void showAnimatedDialogBox(
  BuildContext context, {
  required Widget child,
  Duration? transitionDuration,
  bool? barrierDismissable,
  String? cancelText,
  String? confirmText,
  double? fontSize,
  void Function()? onPressed,
  bool? hasDefaultActionButtons = true,
  EdgeInsets? contentPadding,
  Color? cancelButtonColor,
  Color? cancelBorderColor,
  Color? cancelTextColor,
  bool? hasOutlinePadding = false,
}) {
  showGeneralDialog(
    context: context,
    barrierDismissible: barrierDismissable ?? true,
    barrierLabel: 'Dialog',
    transitionDuration: transitionDuration ?? const Duration(milliseconds: 500),
    pageBuilder: (_, __, ___) {
      return Center(
        child: Padding(
          padding: hasOutlinePadding!
              ? EdgeInsets.symmetric(horizontal: 36.w)
              : EdgeInsets.zero,
          child: Material(
            borderRadius: BorderRadius.circular(8.r),
            color: ColorConstants.whiteColor,
            child: Container(
              width: ScreenUtil.defaultSize.width,
              padding: contentPadding ??
                  EdgeInsets.only(
                    left: 23.w,
                    right: 23.w,
                    top: 25.h,
                    bottom: 10.h,
                  ),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  child,
                  SizedBox(
                    height: 16.h,
                  ),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      if (confirmText == null || confirmText.isEmpty) ...[
                        const Flexible(child: SizedBox())
                      ],
                      if (hasDefaultActionButtons!) ...[
                        Flexible(
                          child: GenericButton(
                            isMedium: true,
                            buttonTitle: cancelText ?? 'Cancel',
                            fontSize: fontSize ?? 16.sp,
                            buttonColor: cancelButtonColor ??
                                ColorConstants.redButtonColor,
                            textColor:
                                cancelTextColor ?? ColorConstants.redTextColor,
                            borderColor: cancelBorderColor ??
                                ColorConstants.redButtonColor,
                            onPressed: () {
                              Navigator.of(context).pop();
                            },
                            buttonHeight: 35.h,
                          ),
                        ),
                        if (confirmText != null) ...[
                          SizedBox(
                            width: 21.w,
                          ),
                          Flexible(
                            child: GenericButton(
                              buttonTitle: confirmText,
                              buttonHeight: 35.h,
                              fontSize: fontSize ?? 14,
                              onPressed: () {
                                if (onPressed != null) {
                                  onPressed.call();
                                }
                              },
                            ),
                          ),
                        ]
                      ],
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      );
    },
  );
}
