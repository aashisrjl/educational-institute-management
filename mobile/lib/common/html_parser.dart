extension StringExtension on String {
  String get capitalizeFirstWord {
    try {
      return '${this[0].toUpperCase()}${substring(1).toLowerCase()}';
    } catch (e) {
      return this;
    }
  }

  String get inCaps => '${this[0].toUpperCase()}${substring(1)}';
  String get allInCaps => toUpperCase();
  String get capitalizeFirstofEach => isNotEmpty
      ? split(' ').map((str) => str.capitalizeFirstWord).join(' ')
      : '';
  String get toNonNullString =>
      (toString().toLowerCase() == 'null' || toString().isEmpty) ? 'N/a' : this;
  bool get containsUppercase => contains(RegExp(r'[A-Z]{2,}'));

  String get removeHtml {
    RegExp exp = RegExp(r'<[^>]*>', multiLine: true, caseSensitive: true);
    try {
      return replaceAll(exp, ' ');
    } catch (e) {
      return this;
    }
  }
}
