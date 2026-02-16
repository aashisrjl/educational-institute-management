import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/blood_relation_widget.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/logical_reasoning_static/widgets/logic_question_widget.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';

class LogicalSequenceScreen extends StatelessWidget {
  const LogicalSequenceScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Logical sequence of word',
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
                    'In this type of question, we shall be given a few words which are related to one another and those can be arranged in sequential order.',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: 'Site',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: 'Plan',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: 'Rent',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: 'Money',
                  ),
                  BloodRelationWidget(
                    title: 'E. ',
                    text: 'Building',
                  ),
                  BloodRelationWidget(
                    title: 'F. ',
                    text: 'Construction',
                  ),
                ],
                title: 'Example 1',
                solution:
                    '<p style="line-height:26px; color: #464646">Let us arrange the given words in a meaningful order. First we need money, then we look after the site and then make a plan. After making the plan we start construction then the building will be ready, and that ready building can be given for rent.<br>So, Correct order of the words is 4,1,2, 6, 5, 3.</p>',
              ),
              SizedBox(
                height: 16.h,
              ),
              const LogicQuestionWidget(
                options: [
                  BloodRelationWidget(
                    title: 'A. ',
                    text: 'Frog',
                  ),
                  BloodRelationWidget(
                    title: 'B. ',
                    text: 'Eagle',
                  ),
                  BloodRelationWidget(
                    title: 'C. ',
                    text: 'Grasshopper',
                  ),
                  BloodRelationWidget(
                    title: 'D. ',
                    text: 'Snake',
                  ),
                  BloodRelationWidget(
                    title: 'E. ',
                    text: 'Grass',
                  ),
                ],
                title: 'Example 2',
                solution:
                    '<p style="line-height:26px; color: #464646">Grasshopper feeds on grass, a frog feeds grasshopper, a snake feeds on frog and an eagle feed on snake. Thus, a food chain is formed.<br>So, correct order is 5, 3, 1, 4 and 2.</p>',
              ),
              SizedBox(
                height: 16.h,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
