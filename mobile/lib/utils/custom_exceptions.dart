// ignore_for_file: avoid_dynamic_calls

import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:dio/dio.dart';

bool caughtException = false;

class CustomException implements Exception {
  late final String message;

  CustomException(this.message);
}

CustomException getCustomException(dynamic ex) {
  if (ex is DioException) {
    var exceptionMessage = '';
    try {
      if (ex.response != null) {
        // if (ex.response!.statusCode == 401) {
        // if (!caughtException) {
        //   _logout(
        //     'Your session has expired.\nPlease login again.',
        //   );
        //   // caughtException = true;
        // }
        // }
        if (ex.response!.data.runtimeType == String) {
          var decodedMessage = jsonDecode(ex.response?.data);
          if (decodedMessage['message'] != null &&
              decodedMessage['message'].toString().isNotEmpty) {
            exceptionMessage = decodedMessage['message'];
          } else {
            exceptionMessage = decodedMessage['error'] ??
                decodedMessage['responseData']['errors'][0]['errorMessage'];
          }
        } else {
          String? errorMessage;
          try {
            errorMessage =
                (ex.response!.data['errors'][0] as Map<String, dynamic>)
                    .values
                    .first;
          } catch (e) {
            errorMessage = null;
          }

          return CustomException(
            errorMessage ??
                ex.response!.data['message'] ??
                ex.response!.data['error'] ??
                ex.response!.data['responseData']['errors'][0]['errorMessage'],
          );
          // return CustomException(
          //   ex.response!.data['errors'][0].entries.first.value.entries.first
          //       .value
          //       .toString(),
          // );
        }
      } else if (ex.error.runtimeType == SocketException) {
        return CustomException('Internet not available! Please try again');
      } else {
        exceptionMessage = 'Server Error! Please try again';
      }
    } catch (ex) {
      exceptionMessage = 'Server Error! Please try again';
    }
    return CustomException(exceptionMessage);
  } else if (ex.runtimeType == String) {
    return CustomException(ex);
  } else if (ex.runtimeType == TimeoutException) {
    return CustomException('Connection timed out! Please try again');
  }
  return CustomException('Server Error! Please try again');
}


// {
//   "message": "User successfully logged in.",
//   "data": [
//     {
//       "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTY4NDMyMDY4OSwiaWF0IjoxNjgxNzI4Njg5LCJqdGkiOiJkYzNlZGNhZDIwODA0ZWYyYWViMDJlNjQ0N2M0MmM1OSIsInVzZXJfaWQiOjIsImVtYWlsIjoic3R1ZGVudDFAc3R1ZGVudC5jb20iLCJyb2xlIjoiMiJ9.o966gNBH6F3S3LCc__ma82ywufeBbNHKIJOCw_8z-EI",
//       "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNjgyNTkyNjg5LCJpYXQiOjE2ODE3Mjg2ODksImp0aSI6Ijg3MmU4OTRlMDhjYjRmOTQ4ZTEzNTg5YjE0MDRlNWI3IiwidXNlcl9pZCI6MiwiZW1haWwiOiJzdHVkZW50MUBzdHVkZW50LmNvbSIsInJvbGUiOiIyIn0.v_KytBVTujfpNMXt3Kotnpr3pBjupTyEKpB9DwGEtc8"
//     }
//   ],
//   "success": true
// }
