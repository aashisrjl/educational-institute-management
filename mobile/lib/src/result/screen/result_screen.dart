import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/result/controller/result_controller.dart';
import 'package:sikai/src/result/widgets/result_card.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/debouncer.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';
import 'package:sikai/utils/generic_text_field.dart';

class ResultsScreen extends StatefulWidget {
  const ResultsScreen({super.key});

  @override
  State<ResultsScreen> createState() => _ResultsScreenState();
}

class _ResultsScreenState extends State<ResultsScreen> {
  final _resultController = Get.put(ResultController());
  final searchController = TextEditingController();
  final Debounce searchDebounce = Debounce(
    debounceDuration: const Duration(milliseconds: 900),
  );

  @override
  initState() {
    super.initState();
    _resultController.getResults();
  }

  @override
  void dispose() {
    super.dispose();
    searchController.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      padding: EdgeInsets.zero,
      appBarTitle: "Results",
      child: Column(
        children: [
          SizedBox(
            height: 20.h,
          ),
          Padding(
            padding: EdgeInsets.symmetric(
              horizontal: 20.w,
            ),
            child: GenericTextField(
              keyboardAction: TextInputAction.search,
              textController: searchController,
              hasPreffix: true,
              preffixIcon: SvgConstants.searchIcon,
              hintText: "Search Results......",
              borderColor: ColorConstants.greyBoxColor,
              fillColor: Colors.transparent,
              showLabel: false,
              onChanged: (value) {
                searchDebounce.debounce(() {
                  _resultController.getResults(value);
                });
              },
            ),
          ),
          Expanded(
            child: _resultController.obx(
              (state) => ListView.separated(
                  padding:
                      EdgeInsets.symmetric(horizontal: 20.w, vertical: 24.h),
                  itemBuilder: (context, index) {
                    var result = _resultController.resultModels[index];
                    return ResultCard(
                      resultModel: result,
                    );
                  },
                  separatorBuilder: (context, index) {
                    return SizedBox(
                      height: 16.h,
                    );
                  },
                  itemCount: _resultController.resultModels.length),
              onLoading: Center(
                child: LoadingAnimationWidget.loadingAnimation(
                  color: ColorConstants.primaryColor,
                  size: 50.h,
                ),
              ),
              onError: (error) => const ErrorStateWidget(),
              onEmpty: const EmptyStateWidget(),
            ),
          ),
        ],
      ),
    );
  }
}
