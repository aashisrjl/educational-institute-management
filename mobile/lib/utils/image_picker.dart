// ignore_for_file: use_build_context_synchronously

import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';

Future<String?> onImageButtonPressed(
  BuildContext context, {
  required ImageSource source,
  required ImagePicker picker,
}) async {
  XFile? pickedFile = await picker.pickImage(
    source: source,
    imageQuality: 50,
  );

  if (pickedFile != null) {
    int sizeInBytes = await pickedFile.length();
    double sizeInMb = sizeInBytes / 1000000;

    // log('File size in MB $sizeInMb');

    // Navigator.pop(context);

    if (sizeInMb <= 1.0) {
      // return File(pickedFile.path);
      return pickedFile.path;
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          behavior: SnackBarBehavior.floating,
          backgroundColor: Colors.red,
          content: Text('Picture should be less than 1Mb'),
        ),
      );
    }
  }
  return null;
}
