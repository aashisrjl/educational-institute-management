import 'dart:convert';

class FakeResponseModel {
  dynamic data;
  int? statusCode;
  FakeResponseModel(
    this.data,
    this.statusCode,
  );

  FakeResponseModel copyWith({
    int? statusCode,
    dynamic data,
  }) {
    return FakeResponseModel(
      statusCode ?? this.statusCode,
      data ?? this.data,
    );
  }

  Map<String, dynamic> toMap() {
    return <String, dynamic>{
      'statusCode': statusCode,
      'data': data,
    };
  }

  factory FakeResponseModel.fromMap(Map<String, dynamic> map) {
    return FakeResponseModel(
      map['statusCode'] != null ? map['statusCode'] as int : null,
      map['data'] as dynamic,
    );
  }

  String toJson() => json.encode(toMap());

  factory FakeResponseModel.fromJson(String source) =>
      FakeResponseModel.fromMap(json.decode(source) as Map<String, dynamic>);

  @override
  String toString() =>
      'FakeResponseModel(statusCode: $statusCode, data: $data)';

  @override
  bool operator ==(covariant FakeResponseModel other) {
    if (identical(this, other)) return true;

    return other.statusCode == statusCode && other.data == data;
  }

  @override
  int get hashCode => statusCode.hashCode ^ data.hashCode;
}
