import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/quiz_chapters_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/analogy_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/blood_relation_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/coding_and_decoding_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/direction_sense.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/logical_diagram_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/logical_sequence_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/odd_one_out_screen.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class CmatLogicalReasoningListView extends StatelessWidget {
  final List<QuizChaptersDataModel>? chaptersModel;
  const CmatLogicalReasoningListView({
    super.key,
    this.chaptersModel,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        GenericText(
          text: 'Table of Contents',
          hasLineHeight: false,
          fontSize: 16.sp,
          isSemiBold: true,
          textColor: ColorConstants.greyColor9,
        ),
        SizedBox(
          height: 16.h,
        ),
        ListView.separated(
          physics: const NeverScrollableScrollPhysics(),
          itemBuilder: (context, index) => InkWell(
            child: DecoratedBox(
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(
                  8.r,
                ),
                border: Border.all(
                  color: ColorConstants.containerColor,
                ),
                color: ColorConstants.tileBorderColor,
              ),
              child: ListTile(
                leading: Padding(
                  padding: EdgeInsets.only(
                    left: 11.w,
                  ),
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(
                      8.r,
                    ),
                    child: Image.asset(
                      chaptersModel?[index].chapterIcon ?? 'N/a',
                      height: 40.r,
                      width: 40.r,
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
                onTap: () async {
                  if (index == 0) {
                    navigate(
                      context,
                      const BloodRelationScreen(),
                    );
                  }
                  if (index == 1) {
                    navigate(
                      context,
                      const OddOneOutScreen(),
                    );
                  }
                  if (index == 2) {
                    navigate(
                      context,
                      const CodingDecodingScreen(),
                    );
                  }
                  if (index == 3) {
                    navigate(
                      context,
                      const LogicalDiagramScreen(),
                    );
                  }
                  if (index == 4) {
                    navigate(
                      context,
                      const AnalogyScreen(),
                    );
                  }
                  if (index == 5) {
                    navigate(
                      context,
                      const LogicalSequenceScreen(),
                    );
                  }
                  if (index == 6) {
                    navigate(
                      context,
                      const DirectionSenseScreen(),
                    );
                  }
                },
                trailing: Padding(
                  padding: EdgeInsets.only(
                    right: 11.w,
                  ),
                  child: RotatedBox(
                    quarterTurns: 3,
                    child: CustomSVGPicture.asset(
                      SvgConstants.dropdownIcon,
                      color: ColorConstants.greyTextColor2,
                      height: 6.sp,
                    ),
                  ),
                ),
                // tileColor: ColorConstants.tileBorderColor,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(
                    8.r,
                  ),
                ),
                tileColor: Colors.transparent,
                contentPadding: EdgeInsets.zero,
                title: Padding(
                  padding: EdgeInsets.only(left: 19.5.h),
                  child: GenericText(
                    text: chaptersModel?[index].chapter ?? 'N/a',
                    hasLineHeight: false,
                    fontSize: 14.sp,
                    isMedium: true,
                    textColor: ColorConstants.greyTextColor36,
                  ),
                ),
              ),
            ),
          ),
          shrinkWrap: true,
          separatorBuilder: (context, index) => SizedBox(
            height: 14.h,
          ),
          itemCount: chaptersModel?.length ?? 0,
        ),
      ],
    );
  }
}
