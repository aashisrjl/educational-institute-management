import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/src/splash/screen/splash_screen.dart';

navigate(BuildContext context, Widget screen) async {
  return await Navigator.push(
    context,
    _createRouteAnimation(screen),
  );
}

navigateReplacement(
  BuildContext context,
  Widget screen,
) async {
  return await Navigator.pushReplacement(
    context,
    _createRouteAnimation(screen),
  );
}

navigateAndRemoveAll(
  BuildContext context,
  Widget screen,
) async {
  return await Navigator.pushAndRemoveUntil(
    context,
    _createRouteAnimation(screen),
    (Route<dynamic> route) => false,
  );
}

restartApp(BuildContext context) {
  Get.deleteAll();
  navigateAndRemoveAll(context, const SplashScreen());
}

// route animation
Route _createRouteAnimation(Widget screen) {
  return PageRouteBuilder(
    settings: RouteSettings(name: screen.toString()),
    pageBuilder: (context, animation, secondaryAnimation) => screen,
    transitionsBuilder: (context, animation, secondaryAnimation, child) {
      // const begin = Offset(0.0, 1.0); // bottom to top
      const begin = Offset(1.0, 0.0); // right to left
      const end = Offset.zero;
      const curve = Curves.decelerate;
      var tween = Tween(begin: begin, end: end).chain(CurveTween(curve: curve));
      return SlideTransition(
        position: animation.drive(tween),
        child: child,
      );
    },
  );
}
