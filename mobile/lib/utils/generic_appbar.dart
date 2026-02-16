import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/extension/double_extension.dart';
  
class GenericAppBar extends StatelessWidget implements PreferredSizeWidget {
  final bool? hasBackbutton;
  final Color? backgroundColor;
  final String text;
  final double? textSize;
  final Color? textColor;
  final Widget? suffixWidget;
  final VoidCallback? getxController;
  const GenericAppBar({
    super.key,
    this.hasBackbutton = true,
    this.backgroundColor = ColorConstants.primaryColor,
    required this.text,
    this.textSize = 16,
    this.suffixWidget,
    this.textColor = ColorConstants.whiteColor,
    this.getxController,
  });

  @override
  Size get preferredSize => const Size.fromHeight(kToolbarHeight);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      systemOverlayStyle: const SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: ColorConstants.primaryColor,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      automaticallyImplyLeading: hasBackbutton!,
      backgroundColor: backgroundColor,
      title: Text(
        text,
        style: getMediumStyle(
          fontSize: textSize!.getFontSize(),
          color: textColor,
        ),
      ),
      leading: hasBackbutton!
          ? GestureDetector(
              onTap: getxController ?? () => Navigator.pop(context),
              child: Icon(Icons.adaptive.arrow_back_rounded),
            )
          : null,
      actions: suffixWidget != null
          ? [
              Center(
                child: Padding(
                  padding: EdgeInsets.only(right: 18.w),
                  child: suffixWidget,
                ),
              ),
            ]
          : [],
    );
  }
}
