import 'package:expandable_page_view/expandable_page_view.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/vocabulary_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/passage_comprehension_completion_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/vocabulary_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/idioms_and_phrases/idioms_phases_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/passage_comprehensions/passage_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/vocabulary/custom_html_list_widget.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/vocabulary/speech_composition_screen.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class VocabularyScreen extends StatefulWidget {
  final String title;
  final int id;
  const VocabularyScreen({
    super.key,
    required this.title,
    required this.id,
  });

  @override
  State<VocabularyScreen> createState() => _VocabularyScreenState();
}

class _VocabularyScreenState extends State<VocabularyScreen>
    with TickerProviderStateMixin {
  late final VocabularyController vocabularyController;
  late TabController _controller;
  PageController pageController = PageController();
  @override
  void initState() {
    super.initState();
    vocabularyController = Get.put(VocabularyController());
    _controller = TabController(
      length: 2,
      vsync: this,
    );
    vocabularyController.getVocabulary(subjectId: widget.id);
  }

  @override
  void dispose() {
    Get.delete<VocabularyController>();
    super.dispose();
  }

  List<Widget> getTabChildren(index, List<VocabularyModelData>? state) {
    List<Widget> tempWidget = [
      CustomHtmlListWidget(
        sentanceMap: state?.first.extraWordVocabulary?.singleWords
                ?.map(
                  (e) => {'sentence': e.label},
                )
                .toList() ??
            [],
      ),
      RoundedTable(
        hasHeader: false,
        columnNames: const [
          'Word',
          'Synonym',
        ],
        children: state?.first.extraWordVocabulary?.extraVocabulary?.idioms
            ?.map(
              (e) => CustomTableRow(
                title: e.idiom ?? 'N/a',
                subtitle: e.synonym ?? 'N/a',
              ),
            )
            .toList() as List<CustomTableRow>,
      ),
    ];
    return tempWidget;
  }

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        SingleChildScrollView(
          child: vocabularyController.obx(
            (state) => Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                GenericText(
                  text: state?.first.description ?? 'N/a',
                  fontSize: 16.sp,
                  textColor: ColorConstants.greyTextColor36,
                ),
                SizedBox(
                  height: 24.h,
                ),
                GenericText(
                  text: 'Please look into the following passages :',
                  hasLineHeight: false,
                  fontSize: 16.sp,
                  textColor: ColorConstants.greyTextColor36,
                ),
                SizedBox(
                  height: 10.h,
                ),
                ListView.separated(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemBuilder: (context, index) => DecoratedBox(
                    decoration: BoxDecoration(
                      border: Border.all(
                        color: ColorConstants.whiteColotShade2,
                        width: 1.sp,
                      ),
                      borderRadius: BorderRadius.circular(
                        8.r,
                      ),
                    ),
                    child: ListTile(
                      onTap: () {
                        navigate(
                          context,
                          SpeechCompositionScreen(
                            title: state?.first.speechCompositionList?[index]
                                    .title ??
                                'N/a',
                            sentanceMap: state
                                    ?.first
                                    .speechCompositionList?[index]
                                    .compositionList
                                    ?.map(
                                      (e) => {
                                        'id': (state
                                                .first
                                                .speechCompositionList?[index]
                                                .compositionList
                                                ?.indexOf(e))
                                            .toString(),
                                        'sentence': e.label ?? 'N/a'
                                      },
                                    )
                                    .toList() ??
                                [],
                          ),
                        );
                      },
                      trailing: RotatedBox(
                        quarterTurns: 3,
                        child: CustomSVGPicture.asset(
                          SvgConstants.dropdownIcon,
                          color: ColorConstants.greyTextColor2,
                          height: 8.sp,
                        ),
                      ),
                      contentPadding: EdgeInsets.symmetric(
                        horizontal: 19.w,
                      ),
                      tileColor: ColorConstants.containerColor,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(
                          8.r,
                        ),
                      ),
                      title: GenericText(
                        text:
                            state?.first.speechCompositionList?[index].title ??
                                'N/a',
                        fontSize: 14.sp,
                        hasLineHeight: false,
                      ),
                    ),
                  ),
                  separatorBuilder: (context, index) => SizedBox(
                    height: 16.h,
                  ),
                  itemCount: state?.first.speechCompositionList?.length ?? 0,
                ),
                SizedBox(
                  height: 32.h,
                ),
                DefaultTabController(
                  length: 2,
                  child: Column(
                    children: [
                      Container(
                        padding: EdgeInsets.all(1.sp),
                        decoration: BoxDecoration(
                          color: ColorConstants.tileBorderColor,
                          borderRadius: BorderRadius.circular(
                            9.r,
                          ),
                          border: Border.all(
                            color: ColorConstants.whiteColotShade2,
                            width: 1.sp,
                          ),
                        ),
                        child: TabBar(
                          controller: _controller,
                          onTap: (value) {
                            pageController.animateToPage(
                              value,
                              curve: Curves.easeInOut,
                              duration: const Duration(milliseconds: 300),
                            );
                          },
                          indicatorWeight: 6,
                          labelColor: ColorConstants.whiteColor,
                          automaticIndicatorColorAdjustment: true,
                          unselectedLabelColor: ColorConstants.greyTextColor2,
                          labelStyle: getSemiBoldStyle(
                            hasLineHeight: false,
                            color: ColorConstants.lightPrimaryColor,
                            fontSize: 13.sp,
                          ),
                          unselectedLabelStyle: getRegularStyle(
                            hasLineHeight: false,
                            color: ColorConstants.greyTextColor2,
                            fontSize: 13.sp,
                          ),
                          labelPadding: EdgeInsets.zero,
                          indicatorPadding: EdgeInsets.zero,
                          tabs: const [
                            Tab(
                              text: 'Most common single words',
                            ),
                            Tab(
                              text: 'Extra Vocabulary',
                            ),
                          ],
                          padding: EdgeInsets.zero,
                          indicator: BoxDecoration(
                            color: ColorConstants.primaryColor,
                            borderRadius: BorderRadius.circular(7.r),
                          ),
                        ),
                      ),
                      SizedBox(
                        height: 24.h,
                      ),
                      ExpandablePageView.builder(
                        controller: pageController,
                        onPageChanged: (value) {
                          _controller.animateTo(value);
                        },
                        // scrollDirection: ,
                        itemBuilder: ((context, index) =>
                            getTabChildren(index, state)[index]),
                        itemCount: 2,
                      ),
                      SizedBox(
                        height: 100.h,
                      ),
                    ],
                  ),
                ),
              ],
            ),
            onLoading: Center(
              child: LoadingAnimationWidget.loadingAnimation(
                color: ColorConstants.primaryColor,
                size: 50.h,
              ),
            ),
            onEmpty: const EmptyStateWidget(),
            onError: (error) => const ErrorStateWidget(),
          ),
        ),
        vocabularyController.obx(
          (state) => Column(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              DecoratedBox(
                decoration: BoxDecoration(
                  color: ColorConstants.circularAvatarPrimaryBackgroundColor,
                  borderRadius: BorderRadius.circular(12.r),
                  boxShadow: [
                    BoxShadow(
                      color: ColorConstants.whiteColotShade2.withOpacity(0.7),
                      blurRadius: 15.r,
                      offset: Offset(10.r, 7.r), // Shadow position
                    ),
                  ],
                ),
                child: ListTile(
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12.r),
                  ),
                  tileColor: ColorConstants.textBoxColor,
                  title: GenericText(
                    text: 'Practise questions',
                    textColor: ColorConstants.primaryColor,
                    fontSize: 14.sp,
                    hasLineHeight: false,
                    isMedium: true,
                  ),
                  trailing: RotatedBox(
                    quarterTurns: 3,
                    child: CustomSVGPicture.asset(
                      SvgConstants.dropdownIcon,
                      color: ColorConstants.primaryColor,
                    ),
                  ),
                  minVerticalPadding: 0,
                  dense: true,
                  onTap: () {
                    navigate(
                      context,
                      PassageScreen(
                        title: 'Practise questions',
                        passage: (state?.first.practiseQuestions?.first ?? [])
                            as PassageList,
                      ),
                    );
                  },
                  contentPadding:
                      EdgeInsets.symmetric(horizontal: 16.w, vertical: 3.h),
                  leading: CircleAvatar(
                    backgroundColor:
                        ColorConstants.circularAvatarPrimaryBackgroundColor,
                    child: CustomSVGPicture.asset(
                      SvgConstants.practiseQuestionIcon,
                      width: 23.r,
                      height: 23.r,
                    ),
                  ),
                ),
              ),
              SizedBox(
                height: 10.h,
              ),
            ],
          ),
          onLoading: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.primaryColor,
              size: 50.h,
            ),
          ),
          onEmpty: const EmptyStateWidget(),
          onError: (error) => const ErrorStateWidget(),
        ),
      ],
    );
  }
}
