import 'package:flutter/material.dart';

extension GlobalKeyExtension on GlobalKey {
  Offset? get globalPaintBounds {
    var renderObject = currentContext?.findRenderObject() as RenderBox?;
    Offset? offset = renderObject?.localToGlobal(Offset.zero);
    return offset;
  }
}
