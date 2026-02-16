import 'dart:developer';

import 'package:flutter/material.dart';

class Validation {
  validateEmail(String value, BuildContext context) {
    String pattern =
        r'^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$';
    RegExp regExp = RegExp(pattern);
    if (value.trim().isEmpty) {
      return 'Email is required';
    } else if (!regExp.hasMatch(value.trim())) {
      return 'Email is Invalid';
    } else {
      return null;
    }
  }

  validateOTP(String value, BuildContext context) {
    String pattern = r'(^[0-9]*$)';
    RegExp regExp = RegExp(pattern);
    if (value.trim().isEmpty) {
      return 'OTP is required';
    } else if (!regExp.hasMatch(value.trim())) {
      return 'OTP is Invalid';
    } else if (value.trim().length != 6) {
      return 'OTP is Invalid';
    } else {
      return null;
    }
  }

  validateMobile(String value, BuildContext context) {
    String pattern = r'(^[0-9]*$)';
    RegExp regExp = RegExp(pattern);
    if (value.isEmpty) {
      return 'Mobile number is required';
    } else if (!regExp.hasMatch(value.trim())) {
      return 'Mobile number not valid';
    } else if (value.trim().length != 10) {
      return 'Mobile length invalid';
    } else if (!value.trim().startsWith('98') &&
        !value.trim().startsWith('97') &&
        !value.trim().startsWith('91')) {
      return 'Mobile number not valid';
    }
    return null;
  }

  // // later landline number will ve implemented
  // validatePhone(String value, BuildContext context) {
  //   String pattern = r'(^[0-9]*$)';
  //   RegExp regExp = RegExp(pattern);
  //   if (value.isEmpty) {
  //     return AppLocalizations.of(context)!.phNoRequired;
  //   } else if (!regExp.hasMatch(value.trim())) {
  //     return AppLocalizations.of(context)!.mobileNotValid;
  //   } else if (value.trim().length != 10) {
  //     return AppLocalizations.of(context)!.mobileLength;
  //   } else if (!value.trim().startsWith('98') &&
  //       !value.trim().startsWith('97') &&
  //       !value.trim().startsWith('91')) {
  //     return AppLocalizations.of(context)!.mobileNotValid;
  //   }
  //   return null;
  // }

  // validateNumber(String value, BuildContext context) {
  //   String pattern = r'(^[0-9]*$)';
  //   RegExp regExp = RegExp(pattern);
  //   if (value.isEmpty) {
  //     return AppLocalizations.of(context)!.fieldRequired;
  //   } else if (!regExp.hasMatch(value.trim())) {
  //     return AppLocalizations.of(context)!.numberValid;
  //   }

  //   return null;
  // }

  // validateWardNumber(String value, BuildContext context) {
  //   String pattern = r'(^0?[1-9][0-9]?$)';
  //   RegExp regExp = RegExp(pattern);
  //   if (value.isEmpty) {
  //     return AppLocalizations.of(context)!.wardNoRequired;
  //   } else if (!regExp.hasMatch(value.trim())) {
  //     return AppLocalizations.of(context)!.wardNotValid;
  //   }

  //   return null;
  // }

  validateName(String value, BuildContext context,
      {String? title, bool optional = false}) {
    log("Validating $title} ===>  value ===> $value");
    if (optional) {
      return null;
    }

    var regExp =
        RegExp(r'^[a-zA-Z\- ]{2,50}$'); //RegExp('^[a-zA-Z]+([a-zA-Z]+)+\$');

    if (value.trim().isEmpty) {
      return title == null ? 'Name is required' : '$title is required';
    } else if (!regExp.hasMatch(value.trim())) {
      return 'Please enter valid name';
    }
    return null;
  }

  validateSetPassword(String value, BuildContext context, {String? title}) {
    String pattern =
        r'^(?=.*[/!@#$%^&*_-])(?=.*[0-9])(?=.*[A-Z])[a-zA-Z0-9/@#$%^&*!_-]{8,}$';
    RegExp regExp = RegExp(pattern);

    if (value.trim().isEmpty) {
      return title != null ? '$title is Required' : 'Password is required';
    } else if (value.contains(' ') || value.contains('.')) {
      return 'Invalid Character';
    } else if (!regExp.hasMatch(value.trim())) {
      return 'The password must contain one uppercase, one number and one special character.';
    }
    return null;
  }

  validateSetOldPassword(String value, BuildContext context, {String? title}) {
    if (value.trim().isEmpty) {
      return title != null ? '$title is Required' : 'Password is required';
    } else if (value.contains(' ') || value.contains('.')) {
      return 'Invalid Character';
    }
    return null;
  }

  validateConfirmPassword(
    BuildContext context, {
    String? title,
    required String newPassword,
    required String confirmPassword,
  }) {
    // String pattern = r'^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$';
    // String pattern = r'^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$';
    // this accepts 1 special:/@#$%^&*_ , 1 uppercase, 1 number only
    String pattern =
        r'^(?=.*[/!@#$%^&*_-])(?=.*[0-9])(?=.*[A-Z])[a-zA-Z0-9/@#$%^&*!_-]{8,}$';
    RegExp regExp = RegExp(pattern);

    if (confirmPassword.trim().isEmpty) {
      return title != null ? '$title is Required' : 'Password is required';
    } else if (confirmPassword.contains(' ') || confirmPassword.contains('.')) {
      return 'Invalid Character';
    } else if (newPassword != confirmPassword) {
      return 'Confirm password does not match with new password.';
    } else if (!regExp.hasMatch(confirmPassword.trim())) {
      return 'The password must contain one uppercase, one number and one special character.';
    }
    return null;
  }
  // validateUsername(String value, {String? title}) {
  //   final regExp = RegExp("^[a-zA-Z]+( [a-zA-Z]+)+\$");

  //   if (value.isEmpty) {
  //     return title == null
  //         ? LocaleKeys.required.tr()
  //         : "$title ${LocaleKeys.reqErr.tr()}";
  //   } else if (!regExp.hasMatch(value.trim())) {
  //     return LocaleKeys.nameInvalid.tr();
  //   }
  //   return null;
  // }

  validate(String value, BuildContext context, {String? title}) {
    log("Validating $title} ===>  value ===> $value");
    if (value.isEmpty) {
      return title == null ? 'Required Field' : '$title is Required';
    }
    return null;
  }

  // validateNone(String value, BuildContext context, {String? title}) {
  //   if (value.isNotEmpty) {
  //     return title == null
  //         ? AppLocalizations.of(context)!.fieldRequired
  //         : '$title ${AppLocalizations.of(context)!..isRequired}';
  //   }
  //   return null;
  // }

  validatePassword(String value, BuildContext context) {
    if (value.isEmpty) {
      return 'Password is required';
    } else if (value.length < 8) {
      return 'Password must be greater than 8 digits';
    }
    return null;
  }
}
