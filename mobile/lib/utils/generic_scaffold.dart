import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_appbar.dart';
export 'package:flutter/material.dart';

class GenericScaffold extends StatelessWidget {
  final Widget child;
  final Widget? bottomWidget;
  final Color? backgroundColor;
  final String? appBarTitle;
  final Widget? appBarSuffixWidget;
  final VoidCallback? getxController;
  final EdgeInsets? padding;
  final Future<bool> Function()? willPopScope;
  final bool hasBackbutton;
  // final bool? hasAppbar;
  final bool? hasToolbarHeight;
  const GenericScaffold({
    super.key,
    this.hasBackbutton = true,
    required this.child,
    this.backgroundColor,
    this.appBarTitle,
    this.bottomWidget,
    this.appBarSuffixWidget,
    this.getxController,
    // this.hasAppbar = false,
    this.hasToolbarHeight = false,
    this.willPopScope,
    this.padding,
  }) :
        // assert(
        //         ((hasAppbar != null && hasAppbar == false) && appBarTitle == null) ||
        //             ((hasAppbar != null && hasAppbar == true) && appBarTitle != null),
        //       ),
        // assert(
        //   ((hasAppbar != null && hasAppbar == false) &&
        //           (hasToolbarHeight != null && hasToolbarHeight == true)) ||
        //       ((hasToolbarHeight != null && hasToolbarHeight == false) &&
        //           (hasAppbar != null && hasAppbar == true)) ||
        //       ((hasToolbarHeight != null && hasToolbarHeight == false) &&
        //           (hasAppbar != null && hasAppbar == false)),
        // );
        assert(
          (appBarTitle == null &&
                  (hasToolbarHeight != null && hasToolbarHeight == true)) ||
              ((hasToolbarHeight != null && hasToolbarHeight == false) &&
                  appBarTitle == null) ||
              ((hasToolbarHeight != null && hasToolbarHeight == false) &&
                  appBarTitle != null),
        );

  @override
  Widget build(BuildContext context) {
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: appBarTitle != null
            ? ColorConstants.primaryColor
            : ColorConstants.whiteColor,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      child: WillPopScope(
        onWillPop: willPopScope ?? () => Future.value(true),
        child: Scaffold(
          backgroundColor: backgroundColor ?? ColorConstants.whiteColor,
          appBar: appBarTitle != null
              ? GenericAppBar(
                  getxController: getxController,
                  text: appBarTitle!,
                  suffixWidget: appBarSuffixWidget,
                  hasBackbutton: hasBackbutton,
                )
              : null,
          body: Padding(
            padding: padding ??
                EdgeInsets.only(
                  left: 20.w,
                  right: 20.w,
                  top: hasToolbarHeight!
                      ? MediaQuery.of(context).padding.top
                      : 20.h,
                ),
            child: child,
          ),
          bottomNavigationBar: bottomWidget ?? const SizedBox.shrink(),
        ),
      ),
    );
  }
}
