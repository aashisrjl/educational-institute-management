import 'package:expansion_tile_group/expansion_tile_group.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/passage_completion_comprehension_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/preposition_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/idioms_and_phrases/idioms_sentence_screen.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class PrepositionScreens extends StatefulWidget {
  final String title;
  final int id;
  const PrepositionScreens({
    super.key,
    required this.title,
    required this.id,
  });

  @override
  State<PrepositionScreens> createState() => _PrepositionScreensState();
}

class _PrepositionScreensState extends State<PrepositionScreens> {
  late final PrepositionController prepositionController;
  @override
  void initState() {
    super.initState();
    prepositionController = Get.put(PrepositionController());
    prepositionController.getPreposition(subjectId: widget.id);
  }

  @override
  void dispose() {
    Get.delete<PassageController>();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        SingleChildScrollView(
          child: prepositionController.obx(
            (state) => Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                GenericText(
                  text: state?.first.description ?? 'N/a',
                  fontSize: 16.sp,
                  textColor: ColorConstants.greyTextColor36,
                ),
                SizedBox(
                  height: 24.h,
                ),
                Table(
                  border: TableBorder.all(
                    borderRadius: BorderRadius.circular(8.r),
                    color: ColorConstants.gretColor82,
                  ),
                  children: state?.first.prepositions?.first.prepositionList
                          ?.map(
                            (e) => _buildTableRow(
                              e.individualPrepositionList
                                      ?.map((eachRow) => eachRow.toString())
                                      .toList() ??
                                  [],
                              isHeader: false,
                              index: ((state.first.prepositions?.first
                                          .prepositionList
                                          ?.indexOf(e) ??
                                      0) +
                                  1),
                            ),
                          )
                          .toList() ??
                      [],
                ),
                SizedBox(
                  height: 24.h,
                ),
                ListView.separated(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemBuilder: (context, index) => GenericExpansionTile(
                    title: state?.first.prepositionTable?[index].title ?? 'N/a',
                    children: [
                      Wrap(
                        spacing: 10.w,
                        children: state
                                ?.first.prepositionTable?[index].tableData
                                ?.map(
                                  (e) => Chip(
                                    backgroundColor: ColorConstants
                                        .circularAvatarPrimaryBackgroundColor,
                                    label: GenericText(
                                      text: e.toString(),
                                      hasLineHeight: false,
                                      textColor: ColorConstants.primaryColor,
                                      fontSize: 14.sp,
                                    ),
                                  ),
                                )
                                .toList() ??
                            [],
                      )
                    ],
                  ),
                  separatorBuilder: (context, index) => SizedBox(
                    height: 16.h,
                  ),
                  itemCount: state?.first.prepositionTable?.length ?? 0,
                ),
                SizedBox(
                  height: 70.h,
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
        prepositionController.obx(
          (state) => Column(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              DecoratedBox(
                decoration: BoxDecoration(
                  color: ColorConstants.circularAvatarPrimaryBackgroundColor,
                  borderRadius: BorderRadius.circular(12.r),
                ),
                child: ListTile(
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12.r),
                  ),
                  tileColor: ColorConstants.textBoxColor,
                  title: GenericText(
                    text: state?.first.prepositionsSentences?.title ?? 'N/a',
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
                      IdiomsSentenceScreen(
                        title:
                            state?.first.prepositionsSentences?.title ?? 'N/a',
                        sentanceMap:
                            state?.first.prepositionsSentences?.sentenceList
                                    ?.map(
                                      (e) => {'sentence': e.sentence ?? 'N/a'},
                                    )
                                    .toList() ??
                                [],
                      ),
                    );
                  },
                  contentPadding:
                      EdgeInsets.symmetric(horizontal: 16.w, vertical: 3.h),
                  leading: CircleAvatar(
                    backgroundColor:
                        ColorConstants.circularAvatarPrimaryBackgroundColor,
                    child: CustomSVGPicture.asset(
                      SvgConstants.prepositionIcon,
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

TableRow _buildTableRow(
  List<String?> cells, {
  bool isHeader = false,
  required int index,
}) {
  return TableRow(
    decoration: BoxDecoration(
      borderRadius: BorderRadius.circular(8.r),
      color: isHeader
          ? ColorConstants.circularAvatarPrimaryBackgroundColor
          : index.isEven
              ? ColorConstants.greyTableRowColor
              : ColorConstants.whiteColor,
    ),
    children: cells.map((cell) {
      return Container(
        padding: EdgeInsets.symmetric(
          horizontal: 16.w,
          vertical: 15.5.h,
        ),
        decoration: BoxDecoration(
          color: isHeader
              ? ColorConstants.circularAvatarPrimaryBackgroundColor
              : index.isEven
                  ? ColorConstants.greyTableRowColor
                  : ColorConstants.whiteColor,
          borderRadius: BorderRadius.only(
            topLeft: Radius.circular(8.r),
            topRight: Radius.circular(8.r),
          ),
        ),
        child: Align(
          alignment: Alignment.centerLeft,
          child: GenericText(
            text: cell.toString(),
            isSemiBold: isHeader ? true : false,
            textColor: isHeader
                ? ColorConstants.primaryColor
                : cells.indexOf(cell).isOdd
                    ? ColorConstants.greyTableTextColor
                    : ColorConstants.greyColor18,
            fontSize: 14.sp,
          ),
        ),
      );
    }).toList(),
  );
}

class GenericExpansionTile extends StatefulWidget {
  final String title;
  final List<Widget> children;
  const GenericExpansionTile({
    super.key,
    required this.title,
    required this.children,
  });

  @override
  State<GenericExpansionTile> createState() => _GenericExpansionTileState();
}

class _GenericExpansionTileState extends State<GenericExpansionTile>
    with SingleTickerProviderStateMixin {
  late AnimationController? _controller;

  @override
  void initState() {
    _controller = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    super.initState();
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Theme(
      data: ThemeData(
        splashColor: Colors.transparent,
        hoverColor: Colors.transparent,
        highlightColor: Colors.transparent,
        dividerColor: Colors.transparent,
        expansionTileTheme: const ExpansionTileThemeData(
          backgroundColor: Colors.transparent,
          collapsedBackgroundColor: Colors.transparent,
        ),
      ),
      child: ExpansionTileGroup(
        children: [
          ExpansionTileItem(
            onExpansionChanged: (value) {
              if (value) {
                _controller?.forward();
              } else {
                _controller?.reverse(from: .5);
              }
            },
            borderRadius: BorderRadius.circular(8.r),
            isHasTrailing: false,
            tilePadding: EdgeInsets.zero,
            childrenPadding: EdgeInsets.symmetric(horizontal: 1.w),
            backgroundColor: Colors.transparent,
            isHasTopBorder: false,
            isHasBottomBorder: false,
            isHasLeftBorder: false,
            isHasRightBorder: false,
            title: Container(
              height: 53.h,
              padding: EdgeInsets.symmetric(
                horizontal: 18.w,
              ),
              decoration: BoxDecoration(
                border: Border.all(
                  color: ColorConstants.containerColor,
                  width: 1.sp,
                ),
                borderRadius: BorderRadius.circular(
                  8.r,
                ),
                color: ColorConstants.tileBorderColor,
              ),
              child: Align(
                alignment: Alignment.centerLeft,
                child: Row(
                  children: [
                    GenericText(
                      text: widget.title,
                      hasLineHeight: false,
                      fontSize: 14.sp,
                    ),
                    const Spacer(),
                    RotationTransition(
                      turns: Tween(begin: 0.0, end: .5).animate(_controller!),
                      child: RotatedBox(
                        quarterTurns: 0,
                        child: CustomSVGPicture.asset(
                          SvgConstants.dropdownIcon,
                          color: ColorConstants.greyTextColor2,
                        ),
                      ),
                    )
                  ],
                ),
              ),
            ),
            expendedBorderColor: Colors.transparent,
            children: [
              Visibility(
                visible: widget.children.isNotEmpty,
                child: SizedBox(
                  height: 20.h,
                ),
              ),
              ...widget.children,
            ],
          )
        ],
      ),
    );
  }
}
