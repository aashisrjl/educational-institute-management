import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/blood_relation_widget.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/logic_question_widget.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

class AnalogyScreen extends StatelessWidget {
  const AnalogyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Analogy',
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
                    'An analogy is a statement that suggests two terms are related to each other, in the same way that two other terms are related to each other. A: B :: C: D Here, A is either related to B. or A is related to C. But, A is never related to D. ',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                question: 'plane: Air :: car : ?',
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: 'Motorcycle',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: 'Engine',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: 'Land',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: 'Atmosphere',
                  ),
                ],
                title: 'Example 1',
                solution:
                    '<p style="line-height:26px; color: #464646">Here, plane fly in air. Similarly, Car travels on land.<br>So, option (c) is correct Ans.</p>',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                question: 'Muslims: Mosque : Sikhs : ?',
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: 'Golden Temple',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: 'Medina',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: 'Fire Temple',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: 'Gurudwara',
                  ),
                ],
                title: 'Example 2',
                solution:
                    '<p style="line-height:26px; color: #464646">Here, holy place of Muslim is Mosque.Similarly. Holy place of Sikhs is Gurudwara.</p>',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                question:
                    'Soap is related to Wash in the same way as Broom is related to.:',
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: 'Clean',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: 'Dust',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: 'Sweep',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: 'Floor',
                  ),
                ],
                title: 'Example 3',
                solution:
                    '<p style="line-height:26px; color: #464646">The best ans is Broom is related to Sweep.</p>',
              )
            ],
          ),
        ),
      ),
    );
  }
}
