import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/image_picker.dart';

Future<T?> showCustomModelSheet<T>({
  required BuildContext context,
  Widget? child,
  String? cancelText,
  EdgeInsets? contentPadding,
  bool hasDefaultButtons = true,
  bool hasTransparentBackground = true,
  bool barrierDismissible = false,
}) async {
  return hasTransparentBackground
      ? showCupertinoModalPopup(
          barrierDismissible: barrierDismissible,
          builder: (BuildContext context) {
            return CustomModelSheet(
              cancelText: cancelText,
              hasDefaultButtons: hasDefaultButtons,
              child: child,
            );
          },
          context: context,
        )
      : showModalBottomSheet(
          backgroundColor: ColorConstants.whiteColor,
          context: context,
          constraints: BoxConstraints(
            maxHeight: ScreenUtil().screenHeight * 0.9,
            minHeight: 100.h,
          ),
          isScrollControlled: true,
          isDismissible: barrierDismissible,
          enableDrag: barrierDismissible,
          builder: (BuildContext context) {
            return CustomModelSheet(
              cancelText: cancelText,
              hasDefaultButtons: hasDefaultButtons,
              child: child,
            );
          },
        );
}

class CustomModelSheet extends StatelessWidget {
  final Widget? child;
  final EdgeInsets? contentPadding;
  final String? cancelText;
  final bool hasDefaultButtons;
  const CustomModelSheet({
    super.key,
    required this.child,
    this.cancelText,
    this.contentPadding,
    this.hasDefaultButtons = true,
  });

  @override
  Widget build(BuildContext context) {
    return Theme(
      data: ThemeData(
        highlightColor: ColorConstants.primaryColor80,
      ),
      child: Padding(
        padding: EdgeInsets.symmetric(horizontal: 3.w),
        child: Scrollbar(
          thumbVisibility: true,
          radius: Radius.circular(6.73.r),
          child: SingleChildScrollView(
            child: Padding(
              padding: EdgeInsets.symmetric(horizontal: 17.w),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (child != null)
                    Padding(
                      padding: contentPadding ?? EdgeInsets.zero,
                      child: child,
                    ),
                  if (hasDefaultButtons) ...[
                    GenericButton(
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.vertical(
                          top: Radius.circular(8.r),
                        ),
                      ),
                      isMedium: true,
                      buttonTitle: 'Take Photo',
                      fontSize: 16.sp,
                      textColor: ColorConstants.greyTextColor36,
                      buttonColor: ColorConstants.whiteColor,
                      borderColor: ColorConstants.whiteColor,
                      onPressed: () async {
                        var temp = await onImageButtonPressed(
                          context,
                          picker: ImagePicker(),
                          source: ImageSource.camera,
                        );
                        if (context.mounted) {
                          Navigator.pop(context, temp);
                        }
                      },
                    ),
                    const Divider(height: 0),
                    GenericButton(
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.vertical(
                          bottom: Radius.circular(8.r),
                        ),
                      ),
                      isMedium: true,
                      buttonTitle: 'Choose from library',
                      fontSize: 16.sp,
                      textColor: ColorConstants.greyTextColor36,
                      buttonColor: ColorConstants.whiteColor,
                      borderColor: ColorConstants.whiteColor,
                      onPressed: () async {
                        var temp = await onImageButtonPressed(
                          context,
                          picker: ImagePicker(),
                          source: ImageSource.gallery,
                        );
                        if (context.mounted) {
                          Navigator.pop(context, temp);
                        }
                      },
                    ),
                    Padding(
                      padding: contentPadding ??
                          EdgeInsets.only(
                            bottom: 15.h,
                            top: 6.h,
                          ),
                      child: GenericButton(
                        isMedium: true,
                        buttonTitle: cancelText ?? 'Cancel',
                        fontSize: 16.sp,
                        textColor: ColorConstants.greyTextColor36,
                        buttonColor: ColorConstants.whiteColor,
                        borderColor: ColorConstants.whiteColor,
                        onPressed: () {
                          Navigator.pop(context);
                        },
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
