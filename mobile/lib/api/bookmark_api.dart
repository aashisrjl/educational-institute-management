import 'dart:developer';

import 'package:sikai/common/enums.dart';
import 'package:sikai/common/urls.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/sikaai_client.dart';

class BookmarkApi {
  final _sikaaiClient = SikaaiClient.instance;

  addToBookmark({required int questionId}) async {
    try {
      Map body = {"question": questionId};
      var response = await _sikaaiClient.request(
        requestType: RequestType.postWithToken,
        url: Urls.bookmarkUrl,
        parameter: body,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['success'] && response.data['data'] != null) {
          return response;
        } else {
          throw response.data?['message'] ?? "Failed to add to bookmark";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  removeFromBookmark({required int bookmarkId}) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.deleteWithToken,
        url: "${Urls.bookmarkUrl}$bookmarkId/",
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        return response;
      } else {
        throw "Server Error";
      }
    } catch (e) {
      return getCustomException(e);
    }
  }

  fetchBookmarks({String? nextPageUrl}) async {
    try {
      var response = await _sikaaiClient.request(

        requestType: RequestType.getWithToken,
        url: nextPageUrl ?? Urls.bookmarkUrl,
      );

      if (response.statusCode! >= 200 && response.statusCode! < 300) {
        if (response.data['success'] &&
            response.data['data'] != null
        ) {
          return response;
        } else {
          throw response.data?['message'] ?? "Unable to fetch bookmarks";
        }
      } else {
        throw "Server Error";
      }
    } catch (e) {
      log("Rhe errrrrrrrrrrrrrrrrrrrr $e");

      return getCustomException(e);
    }
  }
}
