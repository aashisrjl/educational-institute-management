import 'dart:convert';
import 'dart:developer';

import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import 'package:get/get.dart' as getx;
import 'package:sikai/api/refresh_token_api.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/main.dart';
import 'package:sikai/src/auth/login/screen/login_screen.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class SikaaiClient {
  late final Dio _dio;
  static String token = '';
  static String refresh = '';

  // static String staticUrl = '';
  // static String port = '';

  final timeOutDuration = const Duration(seconds: kDebugMode ? 30 : 60);

  Future<Response<dynamic>> _retry(RequestOptions requestOptions) async {
    var options = Options(
      method: requestOptions.method,
      headers: requestOptions.headers,
    );
    return _dio.request<dynamic>(
      requestOptions.path,
      data: requestOptions.data,
      queryParameters: requestOptions.queryParameters,
      options: options,
    );
  }

  SikaaiClient._() {
    _dio = Dio();
    if (kDebugMode) {
      _dio.interceptors.add(
        LogInterceptor(
          responseBody: true,
          requestHeader: false,
          responseHeader: false,
          requestBody: true,
        ),
      );
    }
    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (RequestOptions options, handler) {
          return handler.next(options);
        },
        onError: (DioException error, handler) async {
          if (error.response?.statusCode == 401) {
            if (error.requestOptions.path.contains('login')) {
              return handler.next(error);
            }
            log("The status code is ${error.response?.statusCode}");
            var response = await RefreshTokenApi().refreshTokenApi();
            if (response.runtimeType != CustomException) {
              error.requestOptions.headers['Authorization'] = 'Bearer $token';
              handler.resolve(await _retry(error.requestOptions));
            } else {
              token = '';
              refresh = '';
              getx.Get.deleteAll();
              NavigationService.navigatorKey.currentState!.pushAndRemoveUntil(
                MaterialPageRoute(
                  builder: (_) => const LoginScreen(),
                ),
                (route) => false,
              );
            }
          }
          try {
            // Sometimes future is handled and the value of handler is null so this is the workaround for now
            return handler.next(error);
          } catch (e) {
            return;
          }
        },
        onResponse: (options, handler) {
          return handler.next(options);
        },
      ),
    );
  }

  static final instance = SikaaiClient._();

  // SikaaiClient() {
  //   _dio = Dio();
  //   if (kDebugMode) {
  //     _dio.interceptors.add(
  //       LogInterceptor(
  //         responseBody: true,
  //         requestHeader: false,
  //         responseHeader: false,
  //         requestBody: true,
  //       ),
  //     );
  //   }
  // }

  Future<Response> request({
    required RequestType requestType,
    required String url,
    dynamic parameter,
    dynamic queryParameters,
    dynamic headers,
  }) async {
    Map<String, String> heading = {
      'Content-Type': 'application/json',
      'accept': '*/*',
      'Connection': 'Keep-Alive',
    };

    Map<String, String> headingWithToken = {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer $token',
      'Connection': 'Keep-Alive',
    };

    Map<String, String> headingWithMultiPartToken = {
      'accept': '*/*',
      'Authorization': 'Bearer $token',
      'Content-Type': 'multipart/form-data',
      'Connection': 'Keep-Alive',
    };

    // if (staticUrl.isNotEmpty) {
    //   String split = url.split(':8')[1];
    //   final val = split.substring(3);
    //   // String split = url.split(":3")[1];
    //   // final val = split.substring(3);

    //   String completeUrl = staticUrl;
    //   url = "http://$completeUrl:${port.isEmpty ? ':8080' : port}$val";
    // }
    switch (requestType) {
      case RequestType.getImage:
        return _dio.get(
          url,
          options: Options(
            headers: heading,
            responseType: ResponseType.bytes,
            followRedirects: false,
            validateStatus: (status) {
              return status! < 500;
            },
          ),
          queryParameters: queryParameters,
        );
      case RequestType.get:
        return _dio
            .get(
              url,
              options: Options(headers: heading),
              queryParameters: queryParameters,
            )
            .timeout(timeOutDuration);
      case RequestType.getWithToken:
        return _dio
            .get(
              url,
              options: Options(headers: headingWithToken),
              queryParameters: queryParameters,
            )
            .timeout(timeOutDuration);
      case RequestType.post:
        return _dio
            .post(
              url.trim(),
              data: jsonEncode(parameter),
              options: Options(
                headers: heading,
              ),
            )
            .timeout(timeOutDuration);
      case RequestType.postWithHeaders:
        return _dio
            .post(
              url.trim(),
              data: jsonEncode(parameter),
              options: Options(
                headers: {...heading, ...headers},
              ),
            )
            .timeout(timeOutDuration);
      case RequestType.postWithToken:
        return _dio
            .post(
              url,
              data: jsonEncode(parameter),
              options: Options(
                headers: headingWithToken,
              ),
            )
            .timeout(timeOutDuration);
      case RequestType.postWithTokenFormData:
        return _dio
            .post(
              url,
              data: parameter,
              options: Options(
                headers: headingWithToken,
              ),
            )
            .timeout(timeOutDuration);
      case RequestType.putWithToken:
        return _dio
            .put(
              url,
              data: parameter,
              options: Options(
                headers: headingWithToken,
              ),
            )
            .timeout(timeOutDuration);
      case RequestType.patchWithToken:
        return _dio
            .patch(
              url,
              data: parameter,
              options: Options(headers: headingWithToken),
            )
            .timeout(timeOutDuration);
      case RequestType.postMultiPartWithToken:
        return _dio
            .post(
              url,
              data: parameter,
              options: Options(headers: headingWithMultiPartToken),
            )
            .timeout(timeOutDuration);
      case RequestType.patchMultiPartWithToken:
        return _dio
            .patch(
              url,
              data: parameter,
              options: Options(headers: headingWithMultiPartToken),
            )
            .timeout(timeOutDuration);
      case RequestType.deleteWithToken:
        return _dio
            .delete(
              url,
              data: parameter,
              options: Options(headers: headingWithToken),
            )
            .timeout(timeOutDuration);
    }
  }
}
