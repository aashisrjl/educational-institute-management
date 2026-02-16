import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/feedback/controller/feedback_controller.dart';
import 'package:sikai/utils/generic_button.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text_field.dart';

class PostFeedbackScreen extends StatefulWidget {
  const PostFeedbackScreen({super.key});

  @override
  State<PostFeedbackScreen> createState() => _PostFeedbackScreenState();
}

class _PostFeedbackScreenState extends State<PostFeedbackScreen> {
  TextEditingController feedbackTextController = TextEditingController();
  late FeedbackController feedbackController;
  @override
  void initState() {
    feedbackController = Get.find();
    feedbackTextController.clear();
    super.initState();
    feedbackTextController.addListener(() {
      setState(() {});
    });
  }

  @override
  void dispose() {
    feedbackTextController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      child: Padding(
        padding: EdgeInsets.symmetric(
          vertical: 24.h,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'How can we help you better?',
              style: getSemiBoldStyle(
                fontSize: 15.sp,
                color: ColorConstants.greyColor27,
              ),
            ),
            SizedBox(height: 16.h),
            Text(
              'If you have any suggestions regarding Saral Pathshala app, let us know in the field below.',
              style: getRegularStyle(
                fontSize: 14.sp,
                color: ColorConstants.greyColor27,
              ),
            ),
            SizedBox(height: 16.h),
            GenericTextField(
              textController: feedbackTextController,
              hintText: 'Write your feedback message here',
              minLines: 6,
              maxLength: 256,
              validate: (value) => null,
            ),
            const SizedBox(
              height: 24,
            ),
            GenericButton(
              buttonTitle: 'Send Feedback',
              buttonColor: feedbackTextController.text.isEmpty
                  ? ColorConstants.greyColor45
                  : null,
              onPressed: () {
                if (feedbackTextController.text.isNotEmpty) {
                  feedbackController.postFeedback(
                    context,
                    feedbackTextController,
                  );
                }
                FocusScope.of(context).unfocus();
              },
            ),
          ],
        ),
      ),
    );
  }
}
