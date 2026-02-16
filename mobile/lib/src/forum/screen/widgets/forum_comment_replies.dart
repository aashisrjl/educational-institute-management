import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../../../../common/color_constants.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../model/forum_comments_model.dart';

class ForumCommentReplies extends StatelessWidget {
  final IndividualCommentModel? commentData;
  final ValueNotifier<bool> showRepliesController;

  const ForumCommentReplies(
      {super.key, required this.showRepliesController, this.commentData});

  @override
  Widget build(BuildContext context) {
    final repliesCount = commentData?.replies?.length;
    return Row(
      children: [
        GenericText(
          text:
              "${repliesCount == 1 ? 1 : repliesCount} ${repliesCount == 1 ? "Reply" : "replies"}",
          fontSize: 14.sp,
        ),
        SizedBox(
          width: 20.w,
        ),
        ValueListenableBuilder(
            valueListenable: showRepliesController,
            builder: (context, value, child) {
              return GestureDetector(
                onTap: () =>
                    showRepliesController.value = !showRepliesController.value,
                child: GenericText(
                  text: value ? "Hide Replies" : "Show Replies",
                  fontSize: 14.sp,
                  textColor: ColorConstants.primaryColor,
                ),
              );
            }),
      ],
    );
  }
}
