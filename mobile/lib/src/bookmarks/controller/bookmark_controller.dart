import 'dart:developer';

import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/api/bookmark_api.dart';
import 'package:sikai/src/bookmarks/model/bookmark_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';
import 'package:sikai/utils/show_loading.dart';

class BookmarkController extends GetxController
    with StateMixin<List<BookmarkModel>> {
  RxList<BookmarkModel> bookmarks = RxList();
  final _bookmarkApi = BookmarkApi();
  String? nextPageUrl;

  getBookmarks({bool refresh = false}) async {
    try {
      if (refresh) nextPageUrl = null;
      if (refresh) change(null, status: RxStatus.loading());
      var response =
          await _bookmarkApi.fetchBookmarks(nextPageUrl: nextPageUrl);
      if (response.runtimeType == CustomException) {
        if (response.message == "No bookmarks found") {
          if (refresh) change([], status: RxStatus.empty());
        } else {
          throw response;
        }
      } else {
        nextPageUrl = response.data?['next'];
        var bookmarksList =
            BookmarkModel.bookmarksFromJson(response.data['data']);
        if (bookmarksList.isEmpty) {
          change([], status: RxStatus.empty());
          return;
        }
        if (refresh) bookmarks.clear();
        bookmarks.addAll(bookmarksList);
        change(
          bookmarks,
          status: RxStatus.success(),
        );

        bookmarks.addAll(bookmarksList);
        change(
          bookmarks,
          status: RxStatus.success(),
        );


      }
    } catch (e) {
      if (refresh) change(null, status: RxStatus.error());
    }
  }

  removeFromBookmark(BuildContext context, int bookmarkId) async {
    showCustomDialog(
      context,
      widget: ShowAlertDialogBox(
          func: () async {
            try {
              var response = await BookmarkApi()
                  .removeFromBookmark(bookmarkId: bookmarkId);
              if (response.runtimeType != CustomException) {
                response.data = <String, dynamic>{
                  "message": "Bookmark removed!"
                };
                return response;
              } else {
                throw response;
              }
            } catch (e) {
              return getCustomException(e);
            }
          },
          secondFunc: () {
            var index =
                bookmarks.indexWhere((element) => element.id == bookmarkId);
            if (index >= 0) {
              bookmarks.removeAt(index);
              change(bookmarks, status: RxStatus.success());
            }
          },
          title: ""),
    );
  }

  removedFromBookmark(int bookmarkId) {
    var index = bookmarks.indexWhere(
      (element) => element.id == bookmarkId,
    );
    if (index >= 0) {
      bookmarks.removeAt(index);
      WidgetsBinding.instance.addPostFrameCallback(
        (timeStamp) {
          change(bookmarks, status: RxStatus.success());
        },
      );
    }
  }
}
