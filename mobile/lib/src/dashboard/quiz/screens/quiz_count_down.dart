import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/src/dashboard/quiz/controller/quiz_count_down_controller.dart';
import 'package:sikai/src/dashboard/quiz/model/quiz_type_enum.dart';
import 'package:sikai/src/dashboard/quiz/widgets/exam_error_widget.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class QuizCountDownScreen extends StatefulWidget {
  const QuizCountDownScreen({
    super.key,
    required this.title,
    required this.examData,
    required this.quizType,
  });
  final QuizType quizType;
  final String title;
  final ExamData examData;

  @override
  State<QuizCountDownScreen> createState() => _QuizCountDownScreenState();
}

class _QuizCountDownScreenState extends State<QuizCountDownScreen> {
  final _quizCountDownController = Get.put(QuizCountDownController());

  @override
  void initState() {
    super.initState();
    if (widget.quizType == QuizType.exam) {
      _quizCountDownController.getDataForExam(context, widget.examData);
    } else {
      _quizCountDownController.getDatForMockTest(context, widget.examData);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: _quizCountDownController.obx(
        (state) => Container(),
        onLoading: Container(
          color: ColorConstants.primaryColor,
          child: Center(
            child: LoadingAnimationWidget.loadingAnimation(
              color: ColorConstants.backgroundColor,
              size: 50.h,
            ),
          ),
        ),
        onError: (error) => GenericScaffold(
          appBarTitle: widget.title,
          child: ExamErrorWidget(
            errorType: error ?? "",
            examData: widget.examData,
            quizType: widget.quizType,
          ),
        ),
      ),
    );
  }
}
