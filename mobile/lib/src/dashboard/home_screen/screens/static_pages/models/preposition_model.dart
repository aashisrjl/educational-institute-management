class PrepositionModel {
  bool? success;
  int? id;
  List<PrepositionModelData>? data;

  PrepositionModel({this.success, this.id, this.data});

  PrepositionModel.fromJson(Map<String, dynamic> json) {
    success = json['success'];
    id = json['id'];
    if (json['data'] != null) {
      data = <PrepositionModelData>[];
      json['data'].forEach((v) {
        data!.add(PrepositionModelData.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['success'] = success;
    data['id'] = id;
    if (this.data != null) {
      data['data'] = this.data!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class PrepositionModelData {
  int? id;
  String? description;
  List<Prepositions>? prepositions;
  List<PrepositionTable>? prepositionTable;
  PrepositionsSentences? prepositionsSentences;

  PrepositionModelData({
    this.id,
    this.description,
    this.prepositions,
    this.prepositionTable,
    this.prepositionsSentences,
  });

  PrepositionModelData.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    description = json['description'];
    if (json['prepositions'] != null) {
      prepositions = <Prepositions>[];
      json['prepositions'].forEach((v) {
        prepositions!.add(Prepositions.fromJson(v));
      });
    }
    if (json['preposition_table'] != null) {
      prepositionTable = <PrepositionTable>[];
      json['preposition_table'].forEach((v) {
        prepositionTable!.add(PrepositionTable.fromJson(v));
      });
    }
    prepositionsSentences = json['prepositions_sentences'] != null
        ? PrepositionsSentences.fromJson(json['prepositions_sentences'])
        : null;
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['description'] = description;
    if (prepositions != null) {
      data['prepositions'] = prepositions!.map((v) => v.toJson()).toList();
    }
    if (prepositionTable != null) {
      data['preposition_table'] =
          prepositionTable!.map((v) => v.toJson()).toList();
    }
    if (prepositionsSentences != null) {
      data['prepositions_sentences'] = prepositionsSentences!.toJson();
    }
    return data;
  }
}

class Prepositions {
  int? id;
  String? note;
  List<PrepositionList>? prepositionList;

  Prepositions({this.id, this.note, this.prepositionList});

  Prepositions.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    note = json['note'];
    if (json['preposition_list'] != null) {
      prepositionList = <PrepositionList>[];
      json['preposition_list'].forEach((v) {
        prepositionList!.add(PrepositionList.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['note'] = note;
    if (prepositionList != null) {
      data['preposition_list'] =
          prepositionList!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class PrepositionList {
  int? id;
  List<String>? individualPrepositionList;

  PrepositionList({this.id, this.individualPrepositionList});

  PrepositionList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    individualPrepositionList =
        json['individual_preposition_list'].cast<String>();
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['individual_preposition_list'] = individualPrepositionList;
    return data;
  }
}

class PrepositionTable {
  int? id;
  String? title;
  List<String>? tableData;

  PrepositionTable({this.id, this.title, this.tableData});

  PrepositionTable.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    tableData = json['table_data'].cast<String>();
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    data['table_data'] = tableData;
    return data;
  }
}

class PrepositionsSentences {
  int? id;
  String? title;
  List<SentenceList>? sentenceList;

  PrepositionsSentences({this.id, this.title, this.sentenceList});

  PrepositionsSentences.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    title = json['title'];
    if (json['sentence_list'] != null) {
      sentenceList = <SentenceList>[];
      json['sentence_list'].forEach((v) {
        sentenceList!.add(SentenceList.fromJson(v));
      });
    }
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['title'] = title;
    if (sentenceList != null) {
      data['sentence_list'] = sentenceList!.map((v) => v.toJson()).toList();
    }
    return data;
  }
}

class SentenceList {
  int? id;
  String? sentence;

  SentenceList({this.id, this.sentence});

  SentenceList.fromJson(Map<String, dynamic> json) {
    id = json['id'];
    sentence = json['sentence'];
  }

  Map<String, dynamic> toJson() {
    var data = <String, dynamic>{};
    data['id'] = id;
    data['sentence'] = sentence;
    return data;
  }
}
