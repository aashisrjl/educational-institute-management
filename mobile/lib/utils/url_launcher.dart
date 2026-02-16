import 'dart:io';

import 'package:package_info_plus/package_info_plus.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:url_launcher/url_launcher.dart';

Future<void> makePhoneCall(String phoneNumber) async {
  Uri launchPhone = Uri(
    scheme: 'tel',
    path: phoneNumber,
  );
  await launchUrl(launchPhone);
}

Future<void> sendEmail(String value) async {
  Uri launchEmail = Uri(
    scheme: 'mailto',
    path: value,
  );
  await launchUrl(launchEmail);
}

Future<void> launchInBrowser(Uri url) async {
  if (!await launchUrl(
    url,
    mode: LaunchMode.externalApplication,
  )) {
    throw Exception('Could not launch $url');
  }
}

Future<void> launchAppStore() async {
  if (Platform.isAndroid || Platform.isIOS) {
    bool isAndroid = true;
    if (Platform.isAndroid) {
      isAndroid = true;
    } else {
      isAndroid = false;
    }
    PackageInfo packageInfo = await PackageInfo.fromPlatform();
    String appId = packageInfo.packageName;
    Uri? appUrl = Uri.tryParse(
      isAndroid
          ? 'market://details?id=$appId'
          : 'https://apps.apple.com/app/id$appId',
    );
    if (appUrl != null) {
      try {
        if (!await launchUrl(appUrl)) {
          throw Exception('Could not launch $appUrl');
        }
      } catch (e) {
        debugPrint(e.toString());
      }
    }
  }
}

Future<void> openMap(double lat, double lng) async {
  String url = '';
  String urlAppleMaps = '';
  if (Platform.isAndroid) {
    url = 'https://www.google.com/maps/search/?api=1&query=$lat,$lng';
    if (await canLaunchUrl(Uri.parse(url))) {
      await launchUrl(Uri.parse(url));
    } else {
      throw 'Could not launch $url';
    }
  } else {
    urlAppleMaps = 'https://maps.apple.com/?q=$lat,$lng';
    url = 'comgooglemaps://?saddr=&daddr=$lat,$lng&directionsmode=driving';
    if (await canLaunchUrl(Uri.parse(url))) {
      await launchUrl(Uri.parse(url));
    } else if (await canLaunchUrl(Uri.parse(urlAppleMaps))) {
      await launchUrl(Uri.parse(urlAppleMaps));
    } else {
      throw 'Could not launch $url';
    }
  }
}
