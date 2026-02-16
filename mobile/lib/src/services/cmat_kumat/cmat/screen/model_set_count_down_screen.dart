import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/services/cmat_kumat/model/model_set_question_model.dart';
import 'package:sikai/src/services/cmat_kumat/screen/model_set_questionscreen.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';

class ModelSetCountDownScreen extends StatefulWidget {
  const ModelSetCountDownScreen({
    super.key,
    required this.title,
    required this.modelQuestionSet,
    required this.negativeMark,
    required this.duration,
    this.isDownloaded = false,
  });
  final String title;
  final ModelQuestionSetModel modelQuestionSet;
  final int duration;
  final bool isDownloaded;
  final double negativeMark;
  @override
  State<ModelSetCountDownScreen> createState() =>
      _ModelSetCountDownScreenState();
}

class _ModelSetCountDownScreenState extends State<ModelSetCountDownScreen> {
  @override
  void initState() {
    super.initState();
    Future.delayed(const Duration(seconds: 2)).then((value) {
      if (context.mounted) {
        navigateReplacement(
          context,
          ModelSetQuestionScreen(
            modelQuestionSet: widget.modelQuestionSet,
            duration: widget.duration,
            isDownloaded: widget.isDownloaded,
            negativeMark: widget.negativeMark,
          ),
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: ColorConstants.primaryColor,
      body: Center(
        child: GenericText(
          text: 'Get ready for ${widget.title}',
          textColor: ColorConstants.whiteColor,
          fontSize: 16.sp,
        ),
      ),
    );
  }
}
