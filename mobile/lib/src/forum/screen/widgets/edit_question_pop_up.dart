import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:image_picker/image_picker.dart';
import 'package:sikai/common/widgets/generic_image_pop_up.dart';

import '../../../../common/color_constants.dart';
import '../../../../utils/generic_button.dart';
import '../../../../utils/generic_scaffold.dart';
import '../../../../utils/generic_text.dart';
import '../../../../utils/generic_text_field.dart';
import '../../../../utils/image_picker.dart';

class EditQuestionPopUp extends StatelessWidget {
  final TextEditingController questionController;
  final ValueNotifier<String?> questionImageController;
  final VoidCallback onSubmit;
  final bool hasNetworkImage;
  final String title;

  static showEditDialog(
    BuildContext context, {
    required String title,
    required ValueNotifier<String?> questionImageController,
    required TextEditingController questionController,
    required VoidCallback onSubmit,
    required bool hasNetworkImage,
  }) {
    return showDialog(
      context: context,
      builder: (context) => EditQuestionPopUp(
        title: title,
        questionController: questionController,
        questionImageController: questionImageController,
        onSubmit: onSubmit,
        hasNetworkImage: hasNetworkImage,
      ),
    );
  }

  const EditQuestionPopUp({
    super.key,
    required this.title,
    required this.questionController,
    required this.questionImageController,
    required this.onSubmit,
    required this.hasNetworkImage,
  });

  @override
  Widget build(BuildContext context) {
    final validationKey = GlobalKey<FormState>();
    return AlertDialog(
      title: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          GenericText(
            text: title,
            fontSize: 18.sp,
          ),
          IconButton(
            padding: EdgeInsets.zero,
            visualDensity: VisualDensity.compact,
            icon: const Icon(Icons.close_rounded),
            onPressed: () {
              Navigator.pop(context);
              questionImageController.value = null;
              questionController.clear();
            },
            color: ColorConstants.redColor,
          ),
        ],
      ),
      content: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            GenericText(
              text: "Question",
              fontSize: 14.sp,
            ),
            SizedBox(
              height: 16.h,
            ),
            Material(
              color: Colors.transparent,
              child: Form(
                key: validationKey,
                child: GenericTextField(
                  validate: (value) {
                    if (value == null || value.isEmpty) {
                      return 'Please enter some question';
                    }
                    return null;
                  },
                  textController: questionController,
                  maxLines: 6,
                ),
              ),
            ),
            SizedBox(
              height: 26.h,
            ),
            GenericText(
              text: "Image",
              fontSize: 14.sp,
            ),
            SizedBox(
              height: 16.h,
            ),
            ValueListenableBuilder(
              valueListenable: questionImageController,
              builder: (context, value, child) {
                if (value == null) {
                  return Container(
                      height: 140.h,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(10.r),
                        border: Border.all(
                          color: ColorConstants.greyColor91,
                        ),
                        color: ColorConstants.textBoxColor,
                      ),
                      child: GestureDetector(
                        onTap: () async {
                          questionImageController.value =
                              await onImageButtonPressed(
                            context,
                            picker: ImagePicker(),
                            source: ImageSource.gallery,
                          );
                        },
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          crossAxisAlignment: CrossAxisAlignment.center,
                          children: [
                            CircleAvatar(
                              radius: 6.r,
                              backgroundColor: ColorConstants.primaryColor,
                              child: Icon(
                                Icons.add,
                                size: 10.r,
                                color: ColorConstants.whiteColor,
                              ),
                            ),
                            SizedBox(
                              width: 6.w,
                            ),
                            const GenericText(text: "Add a Image"),
                          ],
                        ),
                      ));
                } else {
                  return Stack(
                    children: [
                      GenericImagePopUp(
                        imageHeight: 200.h,
                        imageWidth: double.infinity,
                        isNetworkImage: hasNetworkImage,
                        imagePath: value,
                      ),
                      Positioned(
                        right: 2.w,
                        top: 2.h,
                        child: GestureDetector(
                          onTap: () {
                            questionImageController.value = null;
                          },
                          child: Container(
                            decoration: const BoxDecoration(
                              shape: BoxShape.circle,
                              color: ColorConstants.redColor,
                            ),
                            child: Icon(
                              Icons.close_rounded,
                              color: ColorConstants.whiteColor,
                              size: 24.r,
                            ),
                          ),
                        ),
                      ),
                    ],
                  );
                }
              },
            ),
            SizedBox(
              height: 20.h,
            ),
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                GenericButton(
                  buttonWidth: 50.w,
                  buttonHeight: 40.h,
                  buttonTitle: "Cancel",
                  fontSize: 14.sp,
                  buttonColor: ColorConstants.redColor8,
                  textColor: ColorConstants.redColor,
                  borderColor: Colors.transparent,
                  onPressed: () {
                    Navigator.pop(context);
                  },
                ),
                SizedBox(
                  width: 6.w,
                ),
                GenericButton(
                  buttonWidth: 50.w,
                  buttonHeight: 40.h,
                  buttonTitle: "Submit",
                  fontSize: 14.sp,
                  buttonColor: ColorConstants.primaryColor,
                  textColor: ColorConstants.whiteColor,
                  borderColor: Colors.transparent,
                  onPressed: () {
                    if (validationKey.currentState!.validate()) {
                      onSubmit();
                      Navigator.pop(context);
                      questionImageController.value= null;
                      questionController.clear();

                    }
                  },
                ),
              ],
            )
          ],
        ),
      ),
    );
  }
}
