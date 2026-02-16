import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/number_system_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/quantitative_analysis/model/solved_problems_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/quantitative_analysis/widget/solved_problems.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/quantitative_analysis/widget/specific_rule_additional_screen.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class NumberSystemScreen extends StatefulWidget {
  final NumberSystemModel numberSystemModel;
  final List<SolvedProblemsModelData> solvedProblems;
  final String title;
  const NumberSystemScreen({
    super.key,
    required this.title,
    required this.numberSystemModel,
    required this.solvedProblems,
  });

  @override
  State<NumberSystemScreen> createState() => _NumberSystemScreenState();
}

class _NumberSystemScreenState extends State<NumberSystemScreen> {
  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: widget.title,
      child: Stack(
        children: [
          SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Visibility(
                  visible: widget.numberSystemModel.data?.first.description
                              .toString() !=
                          'null' &&
                      widget.numberSystemModel.data?.first.description
                              .toString() !=
                          '',
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      GenericText(
                        text:
                            widget.numberSystemModel.data?.first.description ??
                                'N/a',
                        fontSize: 16.sp,
                        textColor: ColorConstants.greyTextColor36,
                      ),
                      SizedBox(
                        height: 16.h,
                      ),
                    ],
                  ),
                ),
                ListView.separated(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemBuilder: (context, index) {
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Visibility(
                          visible: widget.numberSystemModel.data?.first
                                  .numericTypes?[index].title !=
                              null,
                          child: GenericText(
                            text: widget.numberSystemModel.data?.first
                                    .numericTypes?[index].title ??
                                'N/a',
                            fontSize: 16.sp,
                            textColor: ColorConstants.primaryColor,
                            hasLineHeight: false,
                            isSemiBold: true,
                          ),
                        ),
                        Visibility(
                          visible: widget.numberSystemModel.data?.first
                                  .numericTypes?[index].image !=
                              null,
                          child: Padding(
                            padding: EdgeInsets.only(top: 8.h),
                            child: Image.asset(
                              'assets/png/${widget.numberSystemModel.data?.first.numericTypes?[index].image}',
                              width: double.infinity,
                              errorBuilder: (context, error, stackTrace) =>
                                  const SizedBox.shrink(),
                            ),
                          ),
                        ),
                        Visibility(
                          visible: widget.numberSystemModel.data?.first
                                      .numericTypes?[index].description
                                      .toString() !=
                                  'null' &&
                              widget.numberSystemModel.data?.first
                                      .numericTypes?[index].description
                                      .toString() !=
                                  '',
                          child: GenericText(
                            text: widget.numberSystemModel.data?.first
                                    .numericTypes?[index].description ??
                                'N/a',
                            fontSize: 16.sp,
                          ),
                        ),
                        ListView.separated(
                          shrinkWrap: true,
                          physics: const NeverScrollableScrollPhysics(),
                          itemBuilder: (context, subIndex) {
                            return Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                widget
                                            .numberSystemModel
                                            .data
                                            ?.first
                                            .numericTypes?[index]
                                            .subDescription?[subIndex]
                                            .listType ??
                                        false
                                    ? Padding(
                                        padding: EdgeInsets.only(
                                          top: 12.h,
                                          right: 8.w,
                                        ),
                                        child: Container(
                                          width: 8.r,
                                          height: 8.r,
                                          decoration: const BoxDecoration(
                                            shape: BoxShape.circle,
                                            color: ColorConstants.primaryColor,
                                          ),
                                        ),
                                      )
                                    : const SizedBox.shrink(),
                                Flexible(
                                  child: RichText(
                                    text: TextSpan(
                                      text: widget
                                                  .numberSystemModel
                                                  .data
                                                  ?.first
                                                  .numericTypes?[index]
                                                  .subDescription?[subIndex]
                                                  .listType ??
                                              false
                                          ? '${widget.numberSystemModel.data?.first.numericTypes?[index].subDescription?[subIndex].title}: '
                                          : '',
                                      style: getSemiBoldStyle(
                                        color: ColorConstants.greyColor27,
                                        fontSize: 14.sp,
                                      ),
                                      children: [
                                        TextSpan(
                                          text: widget
                                              .numberSystemModel
                                              .data
                                              ?.first
                                              .numericTypes?[index]
                                              .subDescription?[subIndex]
                                              .data,
                                          style: getRegularStyle(
                                            fontSize: 14.sp,
                                            color: ColorConstants.greyColor27,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                ),
                              ],
                            );
                          },
                          separatorBuilder: (context, index) {
                            return SizedBox(
                              height: 8.h,
                            );
                          },
                          itemCount: widget
                                  .numberSystemModel
                                  .data
                                  ?.first
                                  .numericTypes?[index]
                                  .subDescription
                                  ?.length ??
                              0,
                        ),
                        Visibility(
                          visible: widget.numberSystemModel.data?.first
                                  .numericTypes?[index].notes !=
                              null,
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              SizedBox(
                                height: 20.h,
                              ),
                              GenericText(
                                text: widget.numberSystemModel.data?.first
                                        .numericTypes?[index].notes ??
                                    'N/a',
                                isItalic: true,
                                fontSize: 16.sp,
                                textColor: ColorConstants.primaryColor,
                                isMedium: true,
                                hasLineHeight: false,
                              ),
                            ],
                          ),
                        ),
                      ],
                    );
                  },
                  separatorBuilder: (context, index) {
                    return SizedBox(
                      height: 16.h,
                    );
                  },
                  itemCount: widget
                          .numberSystemModel.data?.first.numericTypes?.length ??
                      0,
                ),
                SizedBox(
                  height: 16.h,
                ),
                ListView.separated(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemBuilder: (context, index) {
                    return ListTile(
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12.r),
                      ),
                      tileColor: ColorConstants.textBoxColor,
                      title: GenericText(
                        text: widget.numberSystemModel.data?.first
                                .additionData?[index].title ??
                            'N/a',
                        textColor: ColorConstants.greyTextColor2,
                        fontSize: 14.sp,
                        hasLineHeight: false,
                        isMedium: true,
                      ),
                      trailing: RotatedBox(
                        quarterTurns: 3,
                        child: CustomSVGPicture.asset(
                          SvgConstants.dropdownIcon,
                          color: ColorConstants.greyTextColor2,
                        ),
                      ),
                      minVerticalPadding: 0,
                      dense: true,
                      onTap: () {
                        navigate(
                          context,
                          SpecificRuleScreens(
                            // removeBorderIndex: [-1],
                            title: widget.numberSystemModel.data?.first
                                    .additionData?[index].title ??
                                'N/a',
                            sentanceMap: widget.numberSystemModel.data?.first
                                    .additionData?[index].data
                                    ?.map(
                                      (e) => {
                                        'sentence': e.sentences,
                                        'image': e.imageList
                                      },
                                    )
                                    .toList() ??
                                [],
                            hasBorder: widget.numberSystemModel.data?.first
                                    .additionData?[index].listType ??
                                false,
                          ),
                        );
                      },
                      contentPadding:
                          EdgeInsets.symmetric(horizontal: 16.w, vertical: 3.h),
                    );
                  },
                  separatorBuilder: (context, index) => SizedBox(
                    height: 16.h,
                  ),
                  itemCount: widget
                          .numberSystemModel.data?.first.additionData?.length ??
                      0,
                ),
                SizedBox(
                  height: 100.h,
                ),
              ],
            ),
          ),
          Align(
            alignment: Alignment.bottomCenter,
            child: Padding(
              padding: EdgeInsets.only(bottom: 10.h),
              child: DecoratedBox(
                decoration: BoxDecoration(
                  color: ColorConstants.circularAvatarPrimaryBackgroundColor,
                  borderRadius: BorderRadius.circular(12.r),
                  border: Border.all(
                    color: ColorConstants.circularAvatarPrimaryBackgroundColor,
                  ),
                ),
                child: ListTile(
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12.r),
                  ),
                  tileColor: ColorConstants.tileBorderColor,
                  title: GenericText(
                    text: 'Solved Problems',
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
                      SolvedProblems(
                        title: 'Solved Problems',
                        solvedProblems: widget.solvedProblems,
                      ),
                    );
                  },
                  contentPadding:
                      EdgeInsets.symmetric(horizontal: 16.w, vertical: 3.h),
                  leading: CircleAvatar(
                    backgroundColor:
                        ColorConstants.circularAvatarPrimaryBackgroundColor,
                    child: CustomSVGPicture.asset(
                      SvgConstants.solvedProblemIcon,
                      width: 23.r,
                      height: 23.r,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
