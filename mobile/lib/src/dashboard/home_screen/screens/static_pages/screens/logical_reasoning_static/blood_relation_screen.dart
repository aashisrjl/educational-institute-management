import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/blood_relation_widget.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/logic_question_widget.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

class BloodRelationScreen extends StatelessWidget {
  const BloodRelationScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Blood relations',
      child: SizedBox(
        height: MediaQuery.of(context).size.height,
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const BloodRealtionContainer(
                question:
                    'A is brother of R. C is the mother of B. M is the sister of C. How is M related to B?',
                questionImage: PngConstants.bloodRelationsExample1,
                solution:
                    'Here, C is the mother of B and M is sister of C. So, M is the sister of mothers of B. Since, Mother\'s sister is called aunt. Hence, M is the aunt of B.',
                title: 'Example 1',
                note: 'There is no use of the relation A is brother of R.',
              ),
              SizedBox(
                height: 20.h,
              ),
              const BloodRealtionContainer(
                question:
                    'Pointing to a photograph. Bipin said, “she is the mother to my brother\'s son of wife\'s daughter.” How is Bipin related to the lady?',
                questionImage: PngConstants.bloodRelationsExample2,
                solution:
                    'Here, Main statement is “photo is the mother of Bipin\'s brother\'s son of wife\'s daughter.”',
                title: 'Example 2',
                solutionImage: PngConstants.bloodRelationsExample2_1,
                note:
                    'Daughter\'s mother (i.e lady in the photograph) Bipin\'s brother\'s daughter-in law. Lady says uncle to Bipin.',
                hasSubtitle: true,
              ),
              SizedBox(
                height: 20.h,
              ),
              const LogicQuestionWidget(
                options: [
                  BloodRelationWidget(
                    title: 'A.',
                    text: 'Q – N + M × 𝑃',
                  ),
                  BloodRelationWidget(title: 'B.', text: 'P + S × N – Q'),
                  BloodRelationWidget(
                    title: 'C.',
                    text: 'C. P – M + N × Q',
                  ),
                  BloodRelationWidget(title: 'D.', text: 'D. Q – S % P'),
                ],
                title: 'Example 3',
                question:
                    'If A + B means A is the mother of B, A - B means A to the brother B. A% B means A is the father of B and A X B means A is the sister of B, which of the following shows that p is the maternal uncle of Q?',
                solution:
                    '<p style="line-height:26px"><b>Q – N + M × 𝑃</b> </br>The above relation shows, M is sister of P, N is Mother of M, and Q is brother of N, Q is the brother of mother of sister of P. Q is maternal uncle of p.But we need, P is the maternal uncle of Q. So, option (a) is wrong.</br><b>P + S × N – Q</b></br>Here. P is the mother of S.P is female, so. P can\'t be uncle (i.e., male) option (b) is wrong.</br><b>P – M + N × Q</b></br> The above statement shows N is sister of Q. M is the mother of N. P is brother of M.P is the brother of the mother of sister of Q. P is maternal uncle of Q Option C is correct answer</p>',
              )
            ],
          ),
        ),
      ),
    );
  }
}

class BloodRealtionContainer extends StatelessWidget {
  final String title;
  final String question;
  final String? questionImage;
  final String solution;
  final String? solutionImage;
  final String? note;
  final bool hasSubtitle;
  const BloodRealtionContainer({
    super.key,
    required this.title,
    required this.question,
    required this.solution,
    this.note,
    this.questionImage,
    this.hasSubtitle = false,
    this.solutionImage,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(
        16.h,
      ),
      decoration: BoxDecoration(
        border: Border.all(
          color: ColorConstants.greyColor91,
        ),
        borderRadius: BorderRadius.circular(
          6.r,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          GenericText(
            text: '$title:',
            hasLineHeight: false,
            fontSize: 16.sp,
            textColor: ColorConstants.primaryColor,
            isSemiBold: true,
          ),
          GenericText(
            text: question,
            fontSize: 16.sp,
            textColor: ColorConstants.greyColor27,
          ),
          SizedBox(
            height: 16.h,
          ),
          Visibility(
            visible: questionImage?.isNotEmpty ?? false,
            child: Column(
              children: [
                Image.asset(
                  questionImage ?? '',
                  filterQuality: FilterQuality.high,
                ),
                SizedBox(
                  height: 16.h,
                ),
              ],
            ),
          ),
          Container(
            decoration: BoxDecoration(
              color: ColorConstants.tileBorderColor,
              border: Border.all(
                color: ColorConstants.greyColor91,
              ),
              borderRadius: BorderRadius.circular(
                6.r,
              ),
            ),
            padding: EdgeInsets.symmetric(horizontal: 10.w, vertical: 3.h),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                GenericText(
                  text: solution,
                  fontSize: 16.sp,
                  textColor: ColorConstants.greyColor27,
                ),
                SizedBox(
                  height: 8.h,
                ),
                Visibility(
                  visible: solutionImage?.isNotEmpty ?? false,
                  child: Column(
                    children: [
                      Image.asset(
                        solutionImage ?? '',
                        filterQuality: FilterQuality.high,
                      ),
                      SizedBox(
                        height: 8.h,
                      ),
                    ],
                  ),
                ),
                Visibility(
                  visible: note != null && hasSubtitle == false,
                  child: GenericText(
                    text: 'Note: $note',
                    fontSize: 12.sp,
                    textColor: ColorConstants.greyColor45,
                    hasLineHeight: false,
                    isItalic: true,
                  ),
                ),
                Visibility(
                  visible: note != null && hasSubtitle == true,
                  child: GenericText(
                    text: '$note',
                    fontSize: 16.sp,
                    textColor: ColorConstants.greyColor27,
                  ),
                ),
              ],
            ),
          )
        ],
      ),
    );
  }
}
