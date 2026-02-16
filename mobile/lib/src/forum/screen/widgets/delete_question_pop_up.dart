import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/svg_pictures.dart';

import '../../../../utils/generic_button.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../controller/delete_forum_controller.dart';

class DeleteQuestionPopUp extends StatefulWidget {
  final int forumId;

  static showDeleteDialog(BuildContext context, {required int forumId}) {
    return showDialog(
      context: context,
      builder: (context) => DeleteQuestionPopUp(
        forumId: forumId,
      ),
    );
  }

  const DeleteQuestionPopUp({
    super.key,
    required this.forumId,
  });

  @override
  State<DeleteQuestionPopUp> createState() => _DeleteQuestionPopUpState();
}

class _DeleteQuestionPopUpState extends State<DeleteQuestionPopUp> {
  final _deleteForumController = Get.put(DeleteForumController());

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: GenericText(
        text: "Are you sure you want to delete?",
        fontSize: 18.sp,
      ),
      content: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            CustomSVGPicture.asset(
              SvgConstants.warningIcon,
              width: 100.r,
              height: 100.r,
            ),
            SizedBox(
              height: 20.h,
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                GenericButton(
                  buttonWidth: 50.w,
                  buttonHeight: 40.h,
                  buttonTitle: "Cancel",
                  fontSize: 14.sp,
                  buttonColor: ColorConstants.redColor8,
                  textColor: ColorConstants.redColor,
                  borderColor: Colors.transparent,
                  onPressed: () {
                    Navigator.pop(context);
                  },
                ),
                SizedBox(
                  width: 30.w,
                ),
                GenericButton(
                  buttonWidth: 50.w,
                  buttonHeight: 40.h,
                  buttonTitle: "Delete",
                  fontSize: 14.sp,
                  buttonColor: ColorConstants.primaryColor,
                  textColor: ColorConstants.whiteColor,
                  borderColor: Colors.transparent,
                  onPressed: () {
                    _deleteForumController.deleteForum(forumId: widget.forumId);
                    Navigator.pop(context);
                  },
                ),
                _deleteForumController.obx(
                  onEmpty: const SizedBox.shrink(),
                  onError: (error) => const SizedBox.shrink(),
                  onLoading: const GenericText(text: "Deleting ...."),
                  (state) {
                    Navigator.pop(context);
                    return const SizedBox.shrink();
                  },
                ),
              ],
            )
          ],
        ),
      ),
    );
  }
}
