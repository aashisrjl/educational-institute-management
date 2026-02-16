import 'package:flutter_screenutil/flutter_screenutil.dart';

import '../../../../common/color_constants.dart';
import '../../../../utils/generic_netwrok_image.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../controller/add_to_doubts_controller.dart';
import 'forum_card.dart';

class ForumCardHeader extends StatelessWidget {
  const ForumCardHeader({
    super.key,
    required this.widget,
    required AddToDoubtsController addToDoubtsController,
  }) : _addToDoubtsController = addToDoubtsController;

  final ForumCard widget;
  final AddToDoubtsController _addToDoubtsController;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        GenericNetwrokImage(
            borderRadius: 26.r,
            height: 46.r,
            width: 46.r,
            fit: BoxFit.cover,
            imageUrl: widget.forumModel?.profilePicture ?? ''),
        SizedBox(
          width: 12.w,
        ),
        Expanded(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.start,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              GenericText(
                text: widget.forumModel?.fullName ?? '',
                fontSize: 14.sp,
                isMedium: true,
                textColor: ColorConstants.greyColor27,
              ),
              GenericText(
                text: widget.forumModel?.createdAt ?? '',
                fontSize: 12.sp,
                textColor: ColorConstants.greyColor45,
              ),
            ],
          ),
        ),
        InkWell(
          onTap: widget.forumModel?.bookmarkId == null
              ? () {
                  _addToDoubtsController.addToMyDoubts(
                    entityId: widget.forumModel?.id ?? 0,
                    entityType: "forum",
                  );
                }
              : null,
          child: Row(
            children: [
              Container(
                decoration: BoxDecoration(
                    border: Border.all(color: ColorConstants.secondaryColor),
                    shape: BoxShape.circle),
                child: Icon(
                  size: 14.r,
                  widget.forumModel?.bookmarkId == null
                      ? Icons.add
                      : Icons.check,
                  color: ColorConstants.secondaryColor,
                ),
              ),
              SizedBox(
                width: 4.w,
              ),
              GenericText(
                text:
                    "${widget.forumModel?.bookmarkId == null ? "Add" : "Added"} to my Doubts",
                fontSize: 10.sp,
                isBold: false,
                textColor: ColorConstants.secondaryColor,
              ),
            ],
          ),
        ),
      ],
    );
  }
}
