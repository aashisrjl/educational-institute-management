import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/bookmarks/controller/bookmark_controller.dart';
import 'package:sikai/src/bookmarks/model/bookmark_model.dart';
import 'package:sikai/src/bookmarks/widgets/bookmark_card.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class BookmarksScreen extends StatefulWidget {
  const BookmarksScreen({super.key});

  @override
  State<BookmarksScreen> createState() => _BookmarksScreenState();
}

class _BookmarksScreenState extends State<BookmarksScreen> {
  final BookmarkController _bookmarkController = Get.put(BookmarkController());
  final ScrollController _scrollController = ScrollController();

  @override
  void initState() {
    _bookmarkController.getBookmarks(refresh: true);
    _scrollController.addListener(_scrollListener);
    super.initState();
  }

  _scrollListener() {
    if (_scrollController.position.pixels ==
            _scrollController.position.maxScrollExtent &&
        _bookmarkController.nextPageUrl != null) {
      _bookmarkController.getBookmarks();
    }
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      padding: EdgeInsets.zero,
      appBarTitle: "Bookmarks",
      child: RefreshIndicator(
        onRefresh: () => _bookmarkController.getBookmarks(refresh: true),
        child: _bookmarkController.obx(
          (state) => BookmarkList(
            hasMore: _bookmarkController.nextPageUrl != null,
            controller: _scrollController,
            type: "question",
            bookmarks: _bookmarkController.bookmarks,
            onRemoveBookmark: (bookmarkId) {
              _bookmarkController.removeFromBookmark(context, bookmarkId);
            },
          ),
          onEmpty: const Center(child: EmptyStateWidget()),
          onError: (error) => const Center(child: ErrorStateWidget()),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
        ),
      ),
    );
  }
}

class BookmarkList extends StatelessWidget {
  final String type;
  final bool hasMore;
  final ScrollController controller;
  final List<BookmarkModel> bookmarks;
  final Function(int bookmarkId) onRemoveBookmark;

  const BookmarkList({
    super.key,
    required this.type,
    required this.bookmarks,
    required this.onRemoveBookmark,
    required this.controller,
    required this.hasMore,
  });

  @override
  Widget build(BuildContext context) {
    if (bookmarks.isEmpty) {
      return const EmptyStateWidget();
    }
    return ListView.separated(
      shrinkWrap: true,
      controller: controller,
      padding: EdgeInsets.symmetric(horizontal: 20.w, vertical: 24.h),
      itemBuilder: (context, index) {
        if (index == bookmarks.length) {
          return const Center(
            child: CircularProgressIndicator(),
          );
        }
        var bookmark = bookmarks[index];
        return BookmarkCard(
          bookmarkType: BookmarkType.question,
          bookmark: bookmark,
          onRemoveBookmark: () => onRemoveBookmark(bookmark.id!),
        );
      },
      separatorBuilder: (context, index) {
        return SizedBox(
          height: 20.h,
        );
      },
      itemCount: hasMore ? bookmarks.length + 1 : bookmarks.length,
    );
  }
}
