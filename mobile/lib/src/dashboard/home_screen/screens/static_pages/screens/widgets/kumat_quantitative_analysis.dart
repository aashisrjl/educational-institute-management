import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/fake_response_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/number_system_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/quiz_chapters_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/quantitative_analysis/model/solved_problems_model.dart'
    as solved_problem_model;
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/quantitative_analysis/number_system_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/number_system_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/algebra_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/average_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/compound_interest_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/discount_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/matrix_and_determinant.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/measurement_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/numeric_system_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/percentage_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/permutation_combination_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/pipe_cistern_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/probability_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/profit_and_loss.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/ratio_and_propertion_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/sequence_series_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/set_theory_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/simple_interest_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/simplification_static_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/statistics_data.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/static_data/quantitative_analysis_data/solved_problems_static_data/time_and_interest.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';
import 'package:sikai/utils/svg_pictures.dart';

class KumatQuantitativeAnalysisListView extends StatelessWidget {
  final List<QuizChaptersDataModel>? chaptersModel;
  const KumatQuantitativeAnalysisListView({
    this.chaptersModel,
    super.key,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        GenericText(
          text: 'Table of Contents',
          hasLineHeight: false,
          fontSize: 16.sp,
          isSemiBold: true,
          textColor: ColorConstants.greyColor9,
        ),
        SizedBox(
          height: 16.h,
        ),
        ListView.separated(
          physics: const NeverScrollableScrollPhysics(),
          itemBuilder: (context, index) => DecoratedBox(
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(
                8.r,
              ),
              border: Border.all(
                color: ColorConstants.containerColor,
              ),
              color: ColorConstants.tileBorderColor,
            ),
            child: ListTile(
              leading: Padding(
                padding: EdgeInsets.only(
                  left: 11.w,
                ),
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(
                    8.r,
                  ),
                  child: Image.asset(
                    chaptersModel?[index].chapterIcon ?? 'N/a',
                    height: 40.r,
                    width: 40.r,
                    fit: BoxFit.cover,
                  ),
                ),
              ),
              onTap: () async {
                var response = FakeResponseModel(
                  index == 0
                      ? staticNumberSystemChapters
                      : index == 1
                          ? staticSimplificationChapters
                          : index == 2
                              ? staticAverageChapters
                              : index == 3
                                  ? staticRatioAndProportionChapters
                                  : index == 4
                                      ? staticPercentageChapters
                                      : index == 5
                                          ? staticProfitAndLossChapters
                                          : index == 6
                                              ? staticDiscountChapters
                                              : index == 7
                                                  ? staticSimpleInterestChapters
                                                  : index == 8
                                                      ? staticCompoundInterestChapters
                                                      : index == 9
                                                          ? staticTimeAndDistanceChapters
                                                          : index == 10
                                                              ? staticPipeAndCisternChapters
                                                              : index == 11
                                                                  ? staticTimeAndWorkChapters
                                                                  : index == 12
                                                                      ? staticSequenceAndSeriesChapters
                                                                      : index ==
                                                                              13
                                                                          ? staticAlgebraChapters
                                                                          : index == 14
                                                                              ? staticMensurationChapters
                                                                              : index == 15
                                                                                  ? staticStatisticsInterpretationChapters
                                                                                  : index == 16
                                                                                      ? staticProbabilityChapters
                                                                                      : index == 17
                                                                                          ? staticPermutationAndCombinationChapters
                                                                                          : index == 18
                                                                                              ? staticSetTheoryChapters
                                                                                              : index == 19
                                                                                                  ? staticMatrixAndDeterminantChapters
                                                                                                  : staticNumberSystemChapters,
                  200,
                );
                var data = NumberSystemModel.fromJson(
                  response.data,
                );
                List<solved_problem_model.SolvedProblemsModelData>? solvedProblemsData = index ==
                        0
                    ? solved_problem_model.SolvedProblemsModel.fromJson(
                        numericSystemStaticData,
                      ).data!
                    : index == 1
                        ? solved_problem_model.SolvedProblemsModel.fromJson(
                            simplificationsData,
                          ).data!
                        : index == 2
                            ? solved_problem_model.SolvedProblemsModel.fromJson(
                                averageData,
                              ).data!
                            : index == 3
                                ? solved_problem_model.SolvedProblemsModel
                                    .fromJson(
                                    ratioAndPropertionStaticData,
                                  ).data!
                                : index == 4
                                    ? solved_problem_model.SolvedProblemsModel
                                        .fromJson(
                                        percentageData,
                                      ).data!
                                    : index == 5
                                        ? solved_problem_model
                                            .SolvedProblemsModel.fromJson(
                                            profitAndLossData,
                                          ).data!
                                        : index == 6
                                            ? solved_problem_model
                                                .SolvedProblemsModel.fromJson(
                                                discountData,
                                              ).data!
                                            : index == 7
                                                ? solved_problem_model
                                                        .SolvedProblemsModel
                                                    .fromJson(
                                                    simpleInterestData,
                                                  ).data!
                                                : index == 8
                                                    ? solved_problem_model
                                                            .SolvedProblemsModel
                                                        .fromJson(
                                                        compoundInterestData,
                                                      ).data!
                                                    : index == 9
                                                        ? solved_problem_model
                                                                .SolvedProblemsModel
                                                            .fromJson(
                                                            timeAndDistanceData,
                                                          ).data!
                                                        : index == 10
                                                            ? solved_problem_model
                                                                    .SolvedProblemsModel
                                                                .fromJson(
                                                                pipeCisternData,
                                                              ).data!
                                                            : index == 11
                                                                ? solved_problem_model
                                                                        .SolvedProblemsModel
                                                                    .fromJson(
                                                                    timeAndWorkData,
                                                                  ).data!
                                                                : index == 12
                                                                    ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                        sequenceSeriesData,
                                                                      ).data!
                                                                    : index == 13
                                                                        ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                            algebraData,
                                                                          ).data!
                                                                        : index == 14
                                                                            ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                                measurementData,
                                                                              ).data!
                                                                            : index == 15
                                                                                ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                                    statisticsSeriesData,
                                                                                  ).data!
                                                                                : index == 16
                                                                                    ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                                        probabilityData,
                                                                                      ).data!
                                                                                    : index == 17
                                                                                        ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                                            permutationData,
                                                                                          ).data!
                                                                                        : index == 18
                                                                                            ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                                                setTheoryData,
                                                                                              ).data!
                                                                                            : index == 19
                                                                                                ? solved_problem_model.SolvedProblemsModel.fromJson(
                                                                                                    matrixDeterminantData,
                                                                                                  ).data!
                                                                                                : [];

                navigate(
                  context,
                  NumberSystemScreen(
                    title: chaptersModel?[index].chapter ?? 'N/a',
                    numberSystemModel: data,
                    solvedProblems: solvedProblemsData,
                  ),
                );
              },
              trailing: Padding(
                padding: EdgeInsets.only(
                  right: 11.w,
                ),
                child: RotatedBox(
                  quarterTurns: 3,
                  child: CustomSVGPicture.asset(
                    SvgConstants.dropdownIcon,
                    color: ColorConstants.greyTextColor2,
                    height: 6.sp,
                  ),
                ),
              ),
              tileColor: Colors.transparent,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(
                  8.r,
                ),
              ),
              contentPadding: EdgeInsets.zero,
              title: Padding(
                padding: EdgeInsets.only(left: 19.5.h),
                child: GenericText(
                  text: chaptersModel?[index].chapter ?? 'N/a',
                  hasLineHeight: false,
                  fontSize: 14.sp,
                  isMedium: true,
                  textColor: ColorConstants.greyTextColor36,
                ),
              ),
            ),
          ),
          shrinkWrap: true,
          separatorBuilder: (context, index) => SizedBox(
            height: 14.h,
          ),
          itemCount: chaptersModel?.length ?? 0,
        ),
      ],
    );
  }
}
