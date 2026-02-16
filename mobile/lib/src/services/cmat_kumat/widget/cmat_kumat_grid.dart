import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/quiz_screen.dart';
import 'package:sikai/src/services/cmat_kumat/cmat_kumat_static_data.dart';
import 'package:sikai/src/services/cmat_kumat/controller/quiz_controller.dart';
import 'package:sikai/src/services/cmat_kumat/model/subject_model.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class CmatKumatGrid extends StatefulWidget {
  final List<SubjectData>? subjectData;

  const CmatKumatGrid({
    super.key,
    this.subjectData,
  });

  @override
  State<CmatKumatGrid> createState() => _CmatKumatGridState();
}

class _CmatKumatGridState extends State<CmatKumatGrid> {
  late final QuizController quizController;
  @override
  void initState() {
    super.initState();
    quizController = Get.put(QuizController());
  }

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      physics: const NeverScrollableScrollPhysics(),
      padding: EdgeInsets.zero,
      shrinkWrap: true,
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        crossAxisSpacing: 20,
        mainAxisSpacing: 20,
      ),
      itemCount: widget.subjectData?.length ?? 0,
      itemBuilder: (context, index) {
        return GestureDetector(
          onTap: () async {
            navigate(
              context,
              QuizScreen(
                code: widget.subjectData?[index].code ?? 'N/a',
                title: widget.subjectData?[index].name ?? 'N/a',
                subjectId: widget.subjectData?[index].id ?? 0,
                description: widget.subjectData?.length == 4
                    ? index < cmatGirdDescription.length
                        ? cmatGirdDescription[index]
                        : ''
                    : index < kumatGirdDescription.length
                        ? kumatGirdDescription[index]
                        : '',
              ),
            );
          },
          child: DecoratedBox(
            decoration: BoxDecoration(
              border: Border.all(
                color: ColorConstants.greyColor91,
                width: 1.w,
              ),
              color: ColorConstants.whiteColor,
              borderRadius: BorderRadius.circular(6.r),
            ),
            child: Stack(
              children: [
                Positioned.fill(
                  child: ClipRRect(
                    borderRadius: BorderRadius.circular(6.r),
                    child: Image.asset(
                      widget.subjectData?.length == 4
                          ? index < cmatGridIcons.length
                              ? cmatGridIcons[index]
                              : ''
                          : index < cmatGridIcons.length
                              ? kumatGridIcons[index]
                              : '',
                      fit: BoxFit.fill,
                      errorBuilder: (context, error, stackTrace) =>
                          CustomSVGPicture.asset(
                        SvgConstants.errorImage,
                      ),
                    ),
                  ),
                ),
                Positioned(
                  bottom: 0,
                  left: 0,
                  right: 0,
                  child: Container(
                    padding: EdgeInsets.symmetric(vertical: 15.h),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.only(
                        bottomLeft: Radius.circular(
                          6.r,
                        ),
                        bottomRight: Radius.circular(6.r),
                      ),
                      boxShadow: [
                        BoxShadow(
                          offset: const Offset(0, 1),
                          color: const Color.fromARGB(255, 237, 235, 235)
                              .withOpacity(0.4),
                        )
                      ],
                      color: ColorConstants.blackColor.withOpacity(0.2),
                    ),
                    child: Center(
                      child: GenericText(
                        text: widget.subjectData?[index].name ?? 'N/a',
                        fontSize: 16.sp,
                        hasLineHeight: false,
                        textColor: ColorConstants.whiteColor,
                      ),
                    ),
                  ),
                )
              ],
            ),
          ),
        );
      },
    );
  }
}
