import 'dart:io';

import 'package:path_provider/path_provider.dart';
import 'package:sikai/common/enums.dart';
import 'package:sikai/utils/sikaai_client.dart';

class DownloadImageApi {
  final _sikaaiClient = SikaaiClient.instance;

  downloadImage(
    String url,
  ) async {
    try {
      var response = await _sikaaiClient.request(
        requestType: RequestType.getImage,
        url: url,
      );
      var splittedUrl = url.split('/');
      var imageName = splittedUrl.last;
      var directory = await getTemporaryDirectory();
      var filePath = '${directory.path}/$imageName';
      File file = File(filePath);
      var raf = file.openSync(mode: FileMode.write);
      raf.writeFromSync(response.data);
      await raf.close();
      return filePath;
    } catch (e) {
      return url;
    }
  }
}
