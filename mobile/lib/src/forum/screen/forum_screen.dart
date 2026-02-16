// ignore_for_file: use_build_context_synchronously

import 'package:flutter/services.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';
import 'package:sikai/src/forum/model/forum_list_model.dart';
import 'package:sikai/src/forum/screen/widgets/add_question_pop_up.dart';
import 'package:sikai/src/forum/screen/widgets/forum_card.dart';
import 'package:sikai/utils/generic_appbar.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

import '../../../utils/custom_loading/build_loading.dart';
import '../controller/add_new_forum_controller.dart';
import '../controller/forum_list_controller.dart';

class ForumsScreen extends StatefulWidget {
  const ForumsScreen({super.key});

  @override
  State<ForumsScreen> createState() => _ForumsScreenState();
}

class _ForumsScreenState extends State<ForumsScreen>
    with TickerProviderStateMixin {
  final ForumListController _forumListController =
      Get.put(ForumListController());
  final _questionController = TextEditingController();
  final _questionImageController = ValueNotifier<String?>(null);
  final ScrollController _scrollController = ScrollController();

  final AddNewForumController _addNewForumController =
      Get.put(AddNewForumController());

  // late final ForumController forumController;
  // late TabController _controller;
  // late ProfileController profileController;

  @override
  void initState() {
    super.initState();
    _forumListController.fetchForumList(refresh: true);
    _scrollController.addListener(_scrollListener);
    // forumController = Get.put(ForumController());
    // _controller = TabController(
    //   length: 2,
    //   vsync: this,
    // );
    // profileController = Get.find();
  }

  @override
  void dispose() {
    Get.delete<ForumListController>();
    super.dispose();
  }

  _scrollListener() {
    if (_scrollController.position.pixels ==
            _scrollController.position.maxScrollExtent &&
        _forumListController.nextPageUrl != null) {
      _forumListController.fetchForumList();
    }
  }

  @override
  Widget build(BuildContext context) {
    // ForumController forumController = Get.put(ForumController());
    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: const SystemUiOverlayStyle(
        systemNavigationBarColor: Colors.transparent,
        statusBarColor: ColorConstants.primaryColor,
        systemNavigationBarIconBrightness: Brightness.light,
        statusBarIconBrightness: Brightness.dark,
        statusBarBrightness: Brightness.light,
      ),
      child: Scaffold(
        backgroundColor: ColorConstants.cardBgColor,
        appBar: const GenericAppBar(
          text: 'Forum',
          hasBackbutton: false,
        ),
        body: RefreshIndicator(
          onRefresh: () => _forumListController.fetchForumList(refresh: true),
          child: _forumListController.obx((state) {
            final bool hasMore = _forumListController.nextPageUrl != null;

            return ListView.separated(
              controller: _scrollController,
              separatorBuilder: (context, index) => SizedBox(
                height: 24.h,
              ),
              itemCount:
                  hasMore ? (state?.length ?? 0 + 1) : state?.length ?? 0,
              itemBuilder: (context, index) {
                if (index == state?.length) {
                  return const Center(
                    child: CircularProgressIndicator(),
                  );
                }
                final ForumModel? data = state?[index];
                return ForumCard(
                  forumModel: data,
                );
              },
            );
          },
              onEmpty: const Center(
                child: EmptyStateWidget(),
              ),
              onError: (error) => const Center(
                    child: ErrorStateWidget(),
                  ),
              onLoading: Center(
                child: LoadingAnimationWidget.loadingAnimation(
                  color: ColorConstants.primaryColor,
                  size: 50.h,
                ),
              )),
        ),
        floatingActionButton: Align(
          alignment: Alignment.bottomRight,
          child: ClipRRect(
            borderRadius: BorderRadius.circular(12.r),
            child: AnimatedSize(
                reverseDuration: const Duration(milliseconds: 500),
                duration: const Duration(milliseconds: 500),
                child: InkWell(
                  onTap: () {
                    AddQuestionPopUp.showEditDialog(
                      context,
                      questionController: _questionController,
                      questionImageController: _questionImageController,
                      onSubmit: () {
                        _addNewForumController.addNewForum(
                            questionText: _questionController.text,
                            image: _questionImageController.value,
                            imageName: _questionImageController.value
                                ?.split('/')
                                .last);

                      },
                      hasNetworkImage: false,
                      title: "Add Question",
                    );
                  },
                  child: Container(
                    constraints:
                        BoxConstraints(minWidth: 50.r, minHeight: 50.r),
                    padding:
                        EdgeInsets.symmetric(horizontal: 16.w, vertical: 20.h),
                    decoration: const BoxDecoration(
                      color: ColorConstants.primaryColor,
                    ),
                    child: _addNewForumController.obx(
                      onEmpty: const Icon(
                        Icons.add,
                        color: ColorConstants.whiteColor,
                      ),
                      onLoading: const GenericText(
                          text: "Posting New Forum ....",
                          textAlign: TextAlign.center,
                          textColor: ColorConstants.whiteColor),
                      onError: (error) => GenericText(text: error.toString()),
                      (state) {
                        return const GenericText(
                          text: "Posted Forum Successfully",
                          textAlign: TextAlign.center,
                          textColor: ColorConstants.whiteColor,
                        );
                      },
                    ),
                  ),
                )),
          ),
        ),
      ),
    );
  }
}
