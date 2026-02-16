import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/passage_comprehension_completion_model.dart'
    as static_data;
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/quiz_chapters_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/passage_comprehensions/passage_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/general_awareness_static_data.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class GeneralAwarenessChaptersListView extends StatelessWidget {
  final List<QuizChaptersDataModel>? chaptersModel;
  const GeneralAwarenessChaptersListView({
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
          itemBuilder: (context, index) => DecoratedBox(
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
              onTap: () async {
                var response = FakeResponseModel(
                  index == 0
                      ? staticGeneralAwarenessGeography
                      : index == 1
                          ? staticGeneralAwarenessHistory
                          : index == 2
                              ? staticGeneralAwarenessScienceTechnology
                              : index == 3
                                  ? staticGeneralAwarenessGamesSports
                                  : index == 4
                                      ? staticGeneralAwarenessInternationalOrganizations
                                      : index == 5
                                          ? staticGeneralAwarenessMiscellaneous
                                          : staticGeneralAwarenessGeography,
                  200,
                );
                var data =
                    static_data.PassageComprehensionCompletionModel.fromJson(
                  response.data,
                );

                navigate(
                  context,
                  PassageScreen(
                    title: chaptersModel?[index].chapter ?? 'N/a',
                    passage: data.data?.first.passageList?.first ??
                        [] as static_data.PassageList,
                  ),
                );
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
              tileColor: Colors.transparent,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(
                  8.r,
                ),
              ),
              contentPadding: EdgeInsets.zero,
              title: GenericText(
                text: chaptersModel?[index].chapter ?? 'N/a',
                hasLineHeight: false,
                fontSize: 14.sp,
                isMedium: true,
                textColor: ColorConstants.greyTextColor36,
              ),
              leading: ClipRRect(
                borderRadius: BorderRadius.circular(
                  8.r,
                ),
                child: Image.asset(
                  chaptersModel?[index].chapterIcon ?? 'N/a',
                  height: 53.r,
                  width: 53.r,
                  fit: BoxFit.cover,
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
