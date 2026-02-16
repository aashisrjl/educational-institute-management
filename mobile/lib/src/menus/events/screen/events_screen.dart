import 'package:intl/intl.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/menus/events/widget/event_tile.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:table_calendar/table_calendar.dart';

class EventsScreen extends StatefulWidget {
  const EventsScreen({super.key});

  @override
  State<EventsScreen> createState() => _EventsScreenState();
}

class _EventsScreenState extends State<EventsScreen> {
  DateTime selected = DateTime.now();
  DateTime focused = DateTime.now();
  @override
  Widget build(BuildContext context) {
    return GenericScaffold(
      appBarTitle: 'Events',
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          TableCalendar(
            firstDay: DateTime.utc(2010, 10, 16),
            lastDay: DateTime.utc(2030, 3, 14),
            focusedDay: focused,
            currentDay: selected,
            onDaySelected: (selectedDay, focusedDay) {
              selected = selectedDay;
              focused = focusedDay;
              setState(() {});
            },
            selectedDayPredicate: (day) {
              return isSameDay(selected, day);
            },
            headerStyle: HeaderStyle(
              leftChevronVisible: true,
              rightChevronVisible: true,
              headerPadding: EdgeInsets.only(bottom: 20.h),
              leftChevronMargin: EdgeInsets.zero,
              rightChevronMargin: EdgeInsets.zero,
              leftChevronPadding: EdgeInsets.zero,
              rightChevronPadding: EdgeInsets.zero,
              formatButtonVisible: false,
              titleCentered: true,
            ),
            calendarBuilders: CalendarBuilders(
              dowBuilder: (context, day) {
                if (day.weekday == DateTime.sunday ||
                    day.weekday == DateTime.saturday) {
                  var text = DateFormat.E().format(day);
                  return Center(
                    child: Text(
                      text,
                      style: const TextStyle(color: Colors.red),
                    ),
                  );
                }
                return null;
              },
            ),
          ),
          SizedBox(height: 20.h),
          Text(
            'Events',
            style: getSemiBoldStyle(
              fontSize: 18.sp,
              color: ColorConstants.darkBlue,
            ),
          ),
          SizedBox(height: 16.h),
          const EventTile(),
        ],
      ),
    );
  }
}
