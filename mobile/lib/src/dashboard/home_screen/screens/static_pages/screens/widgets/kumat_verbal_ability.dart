import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/models/quiz_chapters_model.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/dynamic_content_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/widgets/dynamic_content_container.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/navigation_util.dart';

class KumatVerbalAbilityGrid extends StatelessWidget {
  final List<QuizChaptersDataModel>? chaptersModel;
  const KumatVerbalAbilityGrid({
    super.key,
    this.chaptersModel,
  });

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      physics: const NeverScrollableScrollPhysics(),
      padding: EdgeInsets.zero,
      shrinkWrap: true,
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        crossAxisSpacing: 18.r,
        mainAxisSpacing: 18.r,
        childAspectRatio: 15 / 10,
      ),
      itemCount: chaptersModel?.length ?? 0,
      itemBuilder: (BuildContext context, int index) {
        return GestureDetector(
          onTap: () {
            navigate(
              context,
              DynamicContentScreen(
                chapterId: chaptersModel?[index].id ?? -1,
                title: chaptersModel?[index].chapter ?? '',
              ),
            );
          },
          child: DynamicContentContainer(
            image: chaptersModel?[index].chapterIcon,
            title: chaptersModel?[index].chapter ?? 'N/a',
          ),
        );
      },
    );
  }
}
