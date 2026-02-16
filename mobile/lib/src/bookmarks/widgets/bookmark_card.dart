import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/bookmarks/model/bookmark_model.dart';
import 'package:sikai/src/bookmarks/screens/bookmarked_question_screen.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_netwrok_image.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:tex_text/tex_text.dart';

class BookmarkCard extends StatelessWidget {
  final BookmarkType bookmarkType;
  final BookmarkModel bookmark;
  final VoidCallback onRemoveBookmark;
  const BookmarkCard({
    super.key,
    required this.bookmarkType,
    required this.bookmark,
    required this.onRemoveBookmark,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.symmetric(
        vertical: 12.h,
        horizontal: 16.w,
      ),
      decoration: BoxDecoration(
        color: ColorConstants.backgroundColor,
        borderRadius: BorderRadius.circular(8.r),
        boxShadow: [
          BoxShadow(
            offset: const Offset(0, 0),
            blurRadius: 20,
            spreadRadius: 2,
            color: ColorConstants.blackColor.withOpacity(0.1),
          )
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (bookmarkType == BookmarkType.question)
            QuestionBookmarkWidget(
              bookmarkModel: bookmark,
            ),
          if (bookmarkType == BookmarkType.college)
            const CollegeBookmarkWidget(),
          SizedBox(
            height: 12.h,
          ),
          Row(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              GenericButton(
                buttonWidth: 70.w,
                buttonHeight: 44.h,
                buttonColor: ColorConstants.failBGColor,
                borderColor: ColorConstants.failBGColor,
                textColor: ColorConstants.failTextColor,
                buttonTitle: "Remove",
                fontSize: 14.sp,
                onPressed: onRemoveBookmark,
              ),
              SizedBox(
                width: 12.w,
              ),
              GenericButton(
                buttonWidth: 70.w,
                buttonHeight: 44.h,
                buttonTitle: "Go to Page",
                fontSize: 14.sp,
                onPressed: () {
                  if (bookmarkType == BookmarkType.question) {
                    bookmark.questionDetail?.bookmarkId = bookmark.id!;
                    navigate(
                      context,
                      BookmarkedQuestionScreen(
                        question: bookmark.questionDetail!,
                        bookmarkId: bookmark.id!,
                      ),
                    );
                  }
                },
              )
            ],
          )
        ],
      ),
    );
  }
}

class QuestionBookmarkWidget extends StatelessWidget {
  final BookmarkModel bookmarkModel;
  const QuestionBookmarkWidget({
    super.key,
    required this.bookmarkModel,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        Visibility(
          visible: bookmarkModel.questionDetail?.questionText != null &&
              bookmarkModel.questionDetail!.questionText!.isNotEmpty,
          child: SizedBox(
            height: 20.sp,
            child: TexText(
              bookmarkModel.questionDetail?.questionLatexText ??
                  bookmarkModel.questionDetail?.questionText ??
                  "N/A",
              mathStyle: MathStyle.text,
              style: TextStyle(
                overflow: TextOverflow.ellipsis,
                fontSize: 14.sp,
                fontFamily: FontFamilyConstant.fontFamily,
              ),
            ),
          ),
        ),
        Wrap(
          children: (bookmarkModel.questionDetail?.questionImage ?? [])
              .map(
                (questionImage) => Padding(
                  padding: EdgeInsets.all(8.h),
                  child: GenericNetwrokImage(
                    imageUrl: questionImage,
                    fit: BoxFit.contain,
                    height: 60.h,
                  ),
                ),
              )
              .toList(),
        ),
        // SizedBox(
        //   height: 4.h,
        // ),
        // GenericText(
        //   text: "Pokhara University, CMAT-2024",
        //   fontSize: 12.sp,
        //   textColor: ColorConstants.greyColor45,
        // ),
      ],
    );
  }
}

class CollegeBookmarkWidget extends StatelessWidget {
  const CollegeBookmarkWidget({super.key});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        GenericNetwrokImage(
          imageUrl: "https://picsum.photos/200",
          height: 44.r,
          width: 44.r,
          borderRadius: 8.r,
          fit: BoxFit.contain,
        ),
        SizedBox(
          width: 12.w,
        ),
        Expanded(
            child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            GenericText(
              text:
                  "Texas College of Management and IT ( Malaysian University)",
              fontSize: 14.sp,
              isMedium: true,
              textColor: ColorConstants.greyColor18,
            ),
            SizedBox(
              height: 4.h,
            ),
            GenericText(
              text: "Chabahil, Kathmandu",
              fontSize: 12.sp,
              isMedium: true,
              textColor: ColorConstants.greyColor45,
            ),
          ],
        ))
      ],
    );
  }
}

enum BookmarkType { question, college }
