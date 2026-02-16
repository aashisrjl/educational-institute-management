import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/blood_relation_widget.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/logic_question_widget.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

class OddOneOutScreen extends StatelessWidget {
  const OddOneOutScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Odd one out',
      child: SizedBox(
        height: MediaQuery.of(context).size.height,
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              GenericText(
                fontSize: 16.sp,
                textColor: ColorConstants.greyTextColor36,
                text:
                    'In this type of question, we will be given four or more words. Among them you need to Strike out one dissimilar word. (i.e., word which is different to other words in Some manner).',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: 'May',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: 'August',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: 'June',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: 'January',
                  ),
                ],
                title: 'Example 1',
                solution:
                    '<p style="line-height:26px; color: #464646">Here, all except June month have 31 days, but June month contains only 30 days. So, June is odd.</p>',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: '25',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: '83',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: '29',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: '97',
                  ),
                ],
                title: 'Example 2',
                solution:
                    '<p style="line-height:26px; color: #464646">Here, all except 25, are prime numbers but 25 is composite. So, 25 is odd.</p>',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: 'Milk',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: 'Ghee',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: 'Paneer',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: 'Butter',
                  ),
                ],
                title: 'Example 3',
                solution:
                    '<p style="line-height:26px; color: #464646">Ghee, Paneer, and butter are made of milk.i.e., These are milk products. So. Milk is odd</p>',
              )
            ],
          ),
        ),
      ),
    );
  }
}
