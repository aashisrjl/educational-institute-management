import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/idioms_phases_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/passage_completion_comprehension_controller.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/idioms_and_phrases/idioms_sentence_screen.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_expansion_tile.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/table_pagination.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class IdiomsPhasesScreen extends StatefulWidget {
  final String title;
  final int id;
  const IdiomsPhasesScreen({
    super.key,
    required this.title,
    required this.id,
  });

  @override
  State<IdiomsPhasesScreen> createState() => _IdiomsPhasesScreenState();
}

class _IdiomsPhasesScreenState extends State<IdiomsPhasesScreen> {
  late final IdiomsPhrasesController passageController;
  @override
  void initState() {
    super.initState();
    passageController = Get.put(IdiomsPhrasesController());
    passageController.getIdiomsPhrases(subjectId: widget.id);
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
          child: passageController.obx(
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
                ListView.separated(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemBuilder: (context, index) => GenericExpansionTile(
                    title: state?.first.idiomList?[index].title ?? 'N/a',
                    children: [
                      RoundedTable(
                        columnNames: const [
                          'Idioms',
                          'Definition or Synonym',
                        ],
                        children: state?.first.idiomList?[index].idioms
                            ?.map(
                              (e) => CustomTableRow(
                                title: e.idiom ?? 'N/a',
                                subtitle: e.synonym ?? 'N/a',
                              ),
                            )
                            .toList() as List<CustomTableRow>,
                      )
                    ],
                  ),
                  separatorBuilder: (context, index) => SizedBox(
                    height: 16.h,
                  ),
                  itemCount: state?.first.idiomList?.length ?? 0,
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
        passageController.obx(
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
                    text: state?.first.idiomsSentences?.title ?? 'N/a',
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
                        title: state?.first.idiomsSentences?.title ?? 'N/a',
                        sentanceMap: state?.first.idiomsSentences?.sentenceList
                                ?.map(
                                  (e) => {
                                    'id': (state
                                            .first.idiomsSentences?.sentenceList
                                            ?.indexOf(e))
                                        .toString(),
                                    'sentence': e.sentence ?? 'N/a'
                                  },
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
                      SvgConstants.englishIdiomSentencesIcon,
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

class CustomTableRow {
  final String title;
  final String subtitle;
  final String? subtitle2;
  const CustomTableRow({
    required this.title,
    required this.subtitle,
    this.subtitle2,
  });
}

class RoundedTable extends StatefulWidget {
  const RoundedTable({
    super.key,
    required this.children,
    required this.columnNames,
    this.hasHeader = true,
  }) : assert(
          (children.length != 0 &&
              (columnNames.length == 2 || columnNames.length == 3)),
        );
  final List<CustomTableRow> children;
  final List<String> columnNames;
  final bool hasHeader;

  @override
  State<RoundedTable> createState() => _RoundedTableState();
}

class _RoundedTableState extends State<RoundedTable> {
  int currentPage = 1;
  int paginateDataNum = 0;
  int defaultPaginationNumbner = 10;
  List<TableRow> paginationList = [];
  int totalPage = 0;

  @override
  void initState() {
    super.initState();

    paginationList = _generatePaginationTableRow(
      children: widget.children,
      reverse: false,
    );
    totalPage = (widget.children.length / 10).ceil();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Table(
          border: TableBorder.all(
            borderRadius: BorderRadius.circular(8.r),
            color: ColorConstants.gretColor82,
          ),
          children: [
            if (widget.hasHeader == true)
              _buildTableRow(
                widget.columnNames,
                isHeader: true,
                index: 0,
              ),
            ...paginationList,
          ],
        ),
        SizedBox(
          height: 16.h,
        ),
        TablePagination(
          totalPage: totalPage,
          onTap: (int index) {
            if (currentPage == index) return;
            if (currentPage < index) {
              paginateDataNum = paginateDataNum + defaultPaginationNumbner;
              paginationList = _generatePaginationTableRow(
                children: widget.children,
                reverse: false,
              );
              currentPage++;
            } else if (currentPage > index) {
              if (paginateDataNum > 0) {
                paginateDataNum = paginateDataNum - defaultPaginationNumbner;
                paginationList = _generatePaginationTableRow(
                  children: widget.children,
                  reverse: true,
                );
                currentPage--;
              }
            }
            setState(() {});
          },
          currentIndex: currentPage,
        ),
      ],
    );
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
              isSemiBold: isHeader
                  ? true
                  : cells.indexOf(cell) == 0
                      ? true
                      : false,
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

  List<TableRow> _generatePaginationTableRow({
    required List<CustomTableRow> children,
    required bool reverse,
  }) {
    List<TableRow> tempList = [];
    if (paginateDataNum > children.length) {
      paginateDataNum = children.length;
    }
    for (var i = paginateDataNum;
        i < paginateDataNum + defaultPaginationNumbner;
        i++) {
      if (i < children.length) {
        tempList.add(
          _buildTableRow(
            [
              if (widget.columnNames.isNotEmpty) children[i].title,
              if (widget.columnNames.length >= 2) children[i].subtitle,
              if (widget.columnNames.length >= 3) children[i].subtitle2,
            ],
            index: i + 1,
          ),
        );
      }
    }
    return tempList;
  }
}
