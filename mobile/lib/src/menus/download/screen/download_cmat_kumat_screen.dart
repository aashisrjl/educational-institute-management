import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/download/screen/downloaded_cmat_screen.dart';
import 'package:sikai/src/menus/download/screen/downloaded_kumat_screen.dart';

import 'package:sikai/src/services/cmat_kumat/widget/cmat_kumat_container.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:sikai/utils/navigation_util.dart';

class DownloadCmatKumatScreen extends StatelessWidget {
  const DownloadCmatKumatScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Downloads',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const GenericText(
            text: 'Select the service you want to explore',
            textColor: ColorConstants.greyColor27,
            fontSize: 15,
            isSemiBold: true,
          ),
          SizedBox(height: 32.h),
          CmatKumatContainer(
            title: 'CMAT',
            preffixImage: SvgConstants.cmatImage,
            onTap: () {
              navigate(
                context,
                const DownloadedCmatScreen(),
              );
            },
          ),
          SizedBox(height: 24.h),
          CmatKumatContainer(
            title: 'KUUMAT',
            preffixImage: SvgConstants.kumatImage,
            onTap: () {
              navigate(
                context,
                const DownloadedKumatScreen(),
              );
            },
          ),
        ],
      ),
    );
  }
}
