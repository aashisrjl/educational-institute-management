import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/idioms_and_phrases/idioms_phases_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/passage_comprehensions/passage_comprehension_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/prepositions/preposition_screens.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/synonyms_antonyms/synonyms_antonyms_screen.dart';
import 'package:sikai/src/dashboard/home_screen/screens/static_pages/screens/vocabulary/vocabulary_screen.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class DynamicContentScreen extends StatelessWidget {
  final String title;
  final int chapterId;
  const DynamicContentScreen({
    super.key,
    required this.chapterId,
    required this.title,
  });

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      willPopScope: () async {
        return Future.value(true);
      },
      getxController: () async {
        if (context.mounted) {
          Navigator.pop(context);
        }
      },
      appBarTitle: title,
      child: getDynamicContent(id: chapterId),
    );
  }

  Widget getDynamicContent({required int id}) {
    switch (id) {
      case 1:
        return PrepositionScreens(
          title: title,
          id: id,
        );
      case 6:
        return PassageComprehension(
          title: title,
          id: id,
        );
      case 5:
        return PassageComprehension(
          title: title,
          id: id,
        );
      case 4:
        return IdiomsPhasesScreen(
          title: title,
          id: id,
        );
      case 3:
        return SynonymsAntonymsScreens(
          title: title,
          id: id,
        );
      case 2:
        return VocabularyScreen(
          title: title,
          id: id,
        );
      default:
        return Container();
    }
  }
}
