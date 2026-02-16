import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/controller/synonyms_antonyms_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/table_pagination.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class SynonymsAntonymsScreens extends StatefulWidget {
  final String title;
  final int id;
  const SynonymsAntonymsScreens({
    super.key,
    required this.title,
    required this.id,
  });

  @override
  State<SynonymsAntonymsScreens> createState() =>
      _SynonymsAntonymsScreensState();
}

class _SynonymsAntonymsScreensState extends State<SynonymsAntonymsScreens> {
  late final SynonymsAntonymsController synonymsAntonymsController;
  @override
  void initState() {
    super.initState();
    synonymsAntonymsController = Get.put(SynonymsAntonymsController());
    synonymsAntonymsController.getSynonymsAntonyms(subjectId: widget.id);
  }

  @override
  void dispose() {
    Get.delete<SynonymsAntonymsController>();
    _controller.dispose();
    super.dispose();
  }

  final ScrollController _controller = ScrollController();

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        SingleChildScrollView(
          controller: _controller,
          child: synonymsAntonymsController.obx(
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
                RoundedTable(
                  controller: _controller,
                  columnNames: const [
                    'Word',
                    'Synonym',
                    'Antonym',
                  ],
                  children: state?.first.idiomList?.synonymAntonymList
                      ?.map(
                        (e) => CustomTableRow(
                          title: e.word ?? 'N/a',
                          subtitle: e.antonym ?? 'N/a',
                          subtitle2: e.synonym ?? 'N/a',
                        ),
                      )
                      .toList() as List<CustomTableRow>,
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
    this.controller,
  }) : assert(
          (children.length != 0 &&
              (columnNames.length == 2 || columnNames.length == 3)),
        );

  final ScrollController? controller;

  final List<CustomTableRow> children;
  final List<String> columnNames;

  @override
  State<RoundedTable> createState() => _RoundedTableState();
}

class _RoundedTableState extends State<RoundedTable> {
  int currentPage = 1;
  int paginateDataNum = 0;
  int defaultPaginationNumbner = 10;
  List<TableRow> paginationList = [];
  int totalPages = 0;

  @override
  void initState() {
    super.initState();
    paginationList = _generatePaginationTableRow(
      children: widget.children,
      reverse: false,
    );
    totalPages = (widget.children.length / 10).ceil();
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
          totalPage: totalPages,
          onTap: (int index) {
            if (currentPage == index) return;
            if (currentPage < index) {
              paginateDataNum = paginateDataNum + defaultPaginationNumbner;
              paginationList = _generatePaginationTableRow(
                children: widget.children,
                reverse: false,
              );
              currentPage++;

              Future.delayed(const Duration(milliseconds: 100)).then((value) {
                widget.controller?.animateTo(
                  widget.controller!.position.maxScrollExtent,
                  duration: const Duration(milliseconds: 100),
                  curve: Curves.easeInOut,
                );
              });
            } else if (currentPage > index) {
              if (paginateDataNum > 0) {
                paginateDataNum = paginateDataNum - defaultPaginationNumbner;
                paginationList = _generatePaginationTableRow(
                  children: widget.children,
                  reverse: true,
                );
                currentPage--;
                Future.delayed(const Duration(milliseconds: 100)).then((value) {
                  widget.controller?.animateTo(
                    widget.controller!.position.maxScrollExtent,
                    duration: const Duration(milliseconds: 100),
                    curve: Curves.fastOutSlowIn,
                  );
                });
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
