import 'package:flutter/material.dart';

class GenericWillpop extends StatelessWidget {
  final Widget child;
  final Future<bool> Function()? willPopScope;
  const GenericWillpop({
    super.key,
    required this.child,
    required this.willPopScope,
  });

  @override
  Widget build(BuildContext context) {
    return WillPopScope(
      onWillPop: willPopScope ?? () => Future.value(true),
      child: child,
    );
  }
}
