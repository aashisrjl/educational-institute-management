import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:sikai/common/enums/entity_enum_type.dart';
import 'package:sikai/src/forum/model/forum_comments_model.dart';
import 'package:sikai/src/forum/screen/widgets/edit_question_pop_up.dart';
import 'package:sikai/src/forum/screen/widgets/report_pop_up.dart';

import '../../../../common/color_constants.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../controller/edit_forum_controller.dart';
import '../../model/forum_list_model.dart';
import 'delete_question_pop_up.dart';

class ForumCardMenu extends StatefulWidget {
  const ForumCardMenu({
    super.key,
    this.forumData,
    this.commentData,
  });

  final ForumModel? forumData;
  final IndividualCommentModel? commentData;

  @override
  State<ForumCardMenu> createState() => _ForumCardMenuState();
}

class _ForumCardMenuState extends State<ForumCardMenu> {
  late final TextEditingController questionController;

  late final ValueNotifier<String?> questionImageController;

  final EditForumController _editForumController =
      Get.put(EditForumController());

  @override
  void initState() {
    super.initState();
    questionController =
        TextEditingController(text: widget.forumData?.questionText);
    questionImageController = ValueNotifier<String?>(widget.forumData?.image);
  }

  @override
  Widget build(BuildContext context) {
    return Center(
      child: MenuAnchor(
        alignmentOffset: Offset(-50.w, -20.h),
        builder:
            (BuildContext context, MenuController controller, Widget? child) {
          return IconButton(
            onPressed: () {
              if (controller.isOpen) {
                controller.close();
              } else {
                controller.open();
              }
            },
            icon: const Icon(
              Icons.more_horiz,
              color: ColorConstants.greyColor45,
            ),
          );
        },
        menuChildren: (widget.forumData?.editable ??
                widget.commentData?.editable ??
                false)
            ? [
                MenuItemButton(
                  onPressed: () => EditQuestionPopUp.showEditDialog(
                    context,
                    title: "Edit Question",
                    questionImageController: questionImageController,
                    questionController: questionController,
                    onSubmit: () {
                      _editForumController.updateForum(
                          forumId: widget.forumData?.id ?? 0,
                          questionText: questionController.text,
                          image: questionImageController.value,
                          imageName:
                              questionImageController.value?.split('/').last);
                    },
                    hasNetworkImage: true,
                  ),
                  child: Row(
                    children: [
                      Icon(
                        Icons.edit,
                        color: ColorConstants.greyColor45,
                        size: 18.r,
                      ),
                      SizedBox(
                        width: 10.w,
                      ),
                      GenericText(
                        text: "Edit",
                        fontSize: 14.sp,
                      )
                    ],
                  ),
                ),
                MenuItemButton(
                  onPressed: () => DeleteQuestionPopUp.showDeleteDialog(context,
                      forumId: widget.forumData?.id ?? 0),
                  child: Row(
                    children: [
                      Icon(
                        Icons.delete_forever_rounded,
                        color: ColorConstants.redColor,
                        size: 18.r,
                      ),
                      SizedBox(
                        width: 10.w,
                      ),
                      GenericText(
                        text: "Delete",
                        fontSize: 14.sp,
                      )
                    ],
                  ),
                ),
              ]
            : [
                MenuItemButton(
                  onPressed: () => ReportPopUp.showReportDialog(
                    context,
                    entityType: EntityEnumType.forum,
                    entityId: widget.forumData?.id ?? 0,
                  ),
                  child: Row(
                    children: [
                      Icon(
                        Icons.flag,
                        color: ColorConstants.greyColor45,
                        size: 18.r,
                      ),
                      SizedBox(
                        width: 10.w,
                      ),
                      GenericText(
                        text: "Report",
                        fontSize: 14.sp,
                      )
                    ],
                  ),
                ),
              ],
      ),
    );
  }
}
