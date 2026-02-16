import 'package:get/get.dart';
import 'package:sikai/api/exam_api.dart';
import 'package:sikai/api/notification_repo.dart';
import 'package:sikai/src/dashboard/exams/model/exam_model.dart';
import 'package:sikai/utils/custom_exceptions.dart';

class HomeController extends GetxController {
  RxList<ExamData> upcomingExams = RxList();
  RxBool isLoading = RxBool(false);
  final ExamApi _examApi = ExamApi();
  final NotificationRepo _notificationRepo = NotificationRepo();

  RxInt notificationCount = RxInt(0);

  @override
  onInit() {
    fetchUpcomingExams();
    getNotificationCount();
    super.onInit();
  }

  fetchUpcomingExams() async {
    try {
      isLoading.value = true;

      var response = await _examApi.fetchUpcomingExams();

      if (response.runtimeType != CustomException) {
        upcomingExams.addAll(ExamData.listFromJson(response.data['data']));
        isLoading.value = false;
      } else {
        isLoading.value = false;
      }
    } catch (_) {
      isLoading.value = false;
    }
  }

  getNotificationCount() async {
    try {
      var response = await _notificationRepo.getNotificationCount();

      notificationCount.value = response;
    } catch (e) {
      notificationCount.value = 0;
    }
  }
}
