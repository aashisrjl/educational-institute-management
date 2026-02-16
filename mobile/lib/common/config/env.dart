// @dart=3.0
import 'package:envied/envied.dart';

part 'env.g.dart';

@Envied(path: ".env")
final class Env {
  @EnviedField(varName: 'SITE_KEY', obfuscate: true)
  static String siteKey = _Env.siteKey;

  @EnviedField(varName: 'RECAPTCHA_URL', obfuscate: true)
  static String recaptchaUrl = _Env.recaptchaUrl;
}
