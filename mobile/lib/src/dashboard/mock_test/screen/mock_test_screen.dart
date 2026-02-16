import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/exams/widget/exam_card.dart';
import 'package:sikai/src/dashboard/mock_test/controller/mock_test_controller.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/debouncer.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text_field.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';

class MockTestScreen extends StatefulWidget {
  const MockTestScreen({super.key});

  @override
  State<MockTestScreen> createState() => _MockTestScreenState();
}

class _MockTestScreenState extends State<MockTestScreen> {
  final MockTestController _mockTestController = Get.put(MockTestController());
  final searchController = TextEditingController();
  final Debounce searchDebounce = Debounce(
    debounceDuration: const Duration(milliseconds: 00),
  );

  @override
  initState() {
    _mockTestController.getMockTestsByEL();
    super.initState();
  }

  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: () async {
        await _mockTestController.getMockTestsByEL();
      },
      child: GenericScaffold(
        hasBackbutton: false,
        padding: EdgeInsets.zero,
        appBarTitle: "Mock Test",
        child: Column(
          mainAxisSize: MainAxisSize.min,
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
                hintText: "Search Mock Test......",
                borderColor: ColorConstants.greyBoxColor,
                fillColor: Colors.transparent,
                showLabel: false,
                onChanged: (value) {
                  searchDebounce.debounce(() {
                    _mockTestController.getMockTestsByEL(value);
                  });
                },
              ),
            ),
            SizedBox(
              height: 24.h,
            ),
            _mockTestController.obx(
              onLoading: Center(
                child: LoadingAnimationWidget.loadingAnimation(
                  color: ColorConstants.primaryColor,
                  size: 50.h,
                ),
              ),
              onEmpty: const EmptyStateWidget(),
              onError: (error) => const ErrorStateWidget(),
              (state) => Expanded(
                child: ListView.separated(
                    padding: EdgeInsets.symmetric(horizontal: 20.w),
                    itemBuilder: (context, index) {
                      var examData = _mockTestController.mocktests[index];
                      return ExamCard(
                        examData: examData,
                        onApply: () {
                          _mockTestController.applyForTest(
                            context,
                            examData: examData,
                          );
                          // _applyForTest(examData: examData);
                        },
                        isMockTest: true,
                      );
                    },
                    separatorBuilder: (context, index) {
                      return SizedBox(
                        height: 16.h,
                      );
                    },
                    itemCount: _mockTestController.mocktests.length),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
