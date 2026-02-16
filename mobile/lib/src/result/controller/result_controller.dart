import 'package:get/get.dart';
import 'package:sikai/api/results_api.dart';
import 'package:sikai/src/result/model/result_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class ResultController extends GetxController
    with StateMixin<List<ResultModel>> {
  RxList<ResultModel> resultModels = RxList();
  final _resultApi = ResultsApi();

  getResults([String? query]) async {
    try {
      resultModels.clear();
      change(null, status: RxStatus.loading());

      var response = await _resultApi.fetchResults(query);
      if (response.runtimeType != CustomException) {
        var results =
            ResultModel.resultsFromJson(response.data['data']['exam_result']);
        resultModels.addAll(results);
        change(
          results,
          status: RxStatus.success(),
        );
      } else {
        throw response;
      }
    } on CustomException catch (e) {
      if (e.message == "No data to show") {
        change(null, status: RxStatus.empty());
      } else {
        change(null, status: RxStatus.error());
      }
    } catch (e) {
      change(null, status: RxStatus.error());
    }
  }
}
