extension StringExtension on String {
  static final Map _alphabeticMap = {
    1: 'A',
    2: 'B',
    3: 'C',
    4: 'D',
    5: 'E',
    6: 'F',
    7: 'G',
    8: 'H',
    9: 'I',
    10: 'J',
    11: 'K',
    12: 'L',
    13: 'M',
    14: 'N',
    15: 'O',
    16: 'P',
    17: 'Q',
    18: 'U',
    19: 'R',
    20: 'S',
    21: 'T',
    22: 'U',
    23: 'V',
    24: 'W',
    25: 'X',
    26: 'Y',
    27: 'Z',
  };
  String alphabeticNumbering() {
    assert(int.tryParse(toString()) != null);
    int currentIndex = int.parse(toString());
    if (_alphabeticMap.containsKey(currentIndex)) {
      return _alphabeticMap[currentIndex];
    } else {
      int newIndex = (currentIndex % _alphabeticMap.length);
      int incrementalValue = (_alphabeticMap.length ~/ currentIndex) + 1;
      return '${_alphabeticMap[newIndex] ?? 'Z'}$incrementalValue';
    }
  }
}
