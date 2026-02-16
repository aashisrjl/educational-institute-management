import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/widgets/empty_state_widget.dart';
import 'package:sikai/common/widgets/error_state_widget.dart';
import 'package:sikai/extension/date_extensions.dart';
import 'package:sikai/src/notification/controller/notification_controller.dart';
import 'package:sikai/src/notification/widgets/notification_row.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_scaffold.dart';

class NotificationScreen extends StatefulWidget {
  const NotificationScreen({super.key});

  @override
  State<NotificationScreen> createState() => _NotificationScreenState();
}

class _NotificationScreenState extends State<NotificationScreen> {
  final controller = Get.put(NotificationController());

  @override
  void initState() {
    controller.getNotifications();
    super.initState();
  }

  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: "Notification",
      child: controller.obx(
        (state) => ListView.separated(
          itemBuilder: (context, index) {
            var notification = controller.notificatios[index];
            var prevNotification =
                (index > 0) ? controller.notificatios[index] : null;
            var isSameDate = isSameDay(notification.createdAt ?? "",
                prevNotification?.createdAt ?? "");
            return NotificationRow(
              showHeader: index == 0 ? true : isSameDate == false,
              notification: notification,
            );
          },
          separatorBuilder: (context, index) {
            return SizedBox(
              height: 16.h,
            );
          },
          itemCount: controller.notificatios.length,
        ),
        onEmpty: const EmptyStateWidget(),
        onError: (error) => const ErrorStateWidget(),
        onLoading: Center(
          child: LoadingAnimationWidget.loadingAnimation(
            color: ColorConstants.primaryColor,
            size: 50.h,
          ),
        ),
      ),
    );
  }

  bool? isSameDay(String dateStr1, String dateStr2) {
    var date1 = DateTime.tryParse(dateStr1);
    var date2 = DateTime.tryParse(dateStr2);

    if (date1 == null || date2 == null) {
      return null;
    }
    return date1.isSameDay(date2);
  }
}
