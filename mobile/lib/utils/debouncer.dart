import 'dart:async';

class Debounce {
  final Duration _debounceDuration;

  Timer? _debounce;

  Debounce({required Duration debounceDuration})
      : _debounceDuration = debounceDuration;

  void debounce(void Function() callback) {
    if (_debounce?.isActive ?? false) _debounce?.cancel();
    _debounce = Timer(_debounceDuration, () {
      callback();
    });
  }
}
