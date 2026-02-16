import 'dart:async';
import 'package:flutter/cupertino.dart';
import 'package:sentry_flutter/sentry_flutter.dart';

class SentryReporter {
  late Sentry sentry;
  static Future<void> setup(Widget child) async {
    runZonedGuarded(() async {
      await SentryFlutter.init(
        (options) {
          options.dsn =
              'https://c1be8e92344f4c59a1e3b01a309b2a77@o4505072773431296.ingest.sentry.io/4505072777363456';
          options.tracesSampleRate = 1.0;
          // options.environmentAttributes = {
          //   'app_version': '1.0.0',
          //   'device_name': 'My device',
          //   'device_id': '12345',
          // };
        },
        appRunner: () => runApp(
          DefaultAssetBundle(
            bundle: SentryAssetBundle(
              enableStructuredDataTracing: true,
            ),
            child: child,
          ),
        ),
      );
    }, (exception, stackTrace) async {
      await Sentry.captureException(exception, stackTrace: stackTrace);
    });
  }

  static genericThrow(String message, Exception exc, {stackTrace}) async {
    if (stackTrace != null) {
      Sentry.captureException(exc, stackTrace: stackTrace);
    } else {
      Sentry.captureException(exc);
    }
  }

  static setupPerformance() async {
    var transaction = Sentry.startTransaction('processOrderBatch', 'task');
    try {
      await processOrderBatch(transaction);
    } catch (exc) {
      transaction.throwable = exc;
      transaction.status = const SpanStatus.internalError();
    } finally {
      await transaction.finish();
    }
  }

  static Future<void> processOrderBatch(ISentrySpan span) async {
    var innerSpan = span.startChild('task', description: 'operation');
    try {
      await Future.delayed(const Duration(seconds: 1));
    } catch (exc) {
      innerSpan.throwable = exc;
      innerSpan.status = const SpanStatus.notFound();
    } finally {
      await innerSpan.finish();
    }
  }
}
