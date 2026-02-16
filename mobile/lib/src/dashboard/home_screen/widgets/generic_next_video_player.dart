import 'package:flutter/services.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/generic_scaffold.dart';
import 'package:video_player/video_player.dart';

class CustomControlsWidget extends StatefulWidget {
  final VideoPlayerController controller;

  final bool showControl;

  const CustomControlsWidget({
    super.key,
    required this.controller,
    this.showControl = true,
  });

  @override
  State<CustomControlsWidget> createState() => _CustomControlsWidgetState();
}

class _CustomControlsWidgetState extends State<CustomControlsWidget> {
  bool videoHasEnded = false;

  @override
  void initState() {
    widget.controller.addListener(() {
      if (widget.controller.value.position ==
          widget.controller.value.duration) {
        videoHasEnded = true;
      } else {
        videoHasEnded = false;
      }
      setState(() {});
    });

    super.initState();
  }

  @override
  void dispose() {
    super.dispose();
    widget.controller.removeListener(() {});
  }

  void pushFullScreenVideo() {
    Navigator.of(context)
        .push(
      PageRouteBuilder(
        opaque: true,
        settings: const RouteSettings(),
        pageBuilder: (
          BuildContext context,
          Animation<double> animation,
          Animation<double> secondaryAnimation,
        ) {
          return Scaffold(
            backgroundColor: Colors.black,
            body: Dismissible(
              key: const Key('horizontal-key'),
              direction: DismissDirection.horizontal,
              onDismissed: (_) => Navigator.of(context).pop(),
              child: Dismissible(
                key: const Key('vertical-key'),
                direction: DismissDirection.vertical,
                onDismissed: (_) => Navigator.of(context).pop(),
                child: GestureDetector(
                  onTap: () {
                    if (widget.controller.value.isPlaying) {
                      widget.controller.pause();
                    } else {
                      widget.controller.play();
                    }
                  },
                  child: Center(
                    child: AspectRatio(
                      aspectRatio: 1,
                      child: VideoPlayer(
                        widget.controller,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          );
        },
      ),
    )
        .then(
      (value) {
        SystemChrome.setEnabledSystemUIMode(
          SystemUiMode.immersiveSticky,
        );
        SystemChrome.setPreferredOrientations(
          [
            DeviceOrientation.portraitUp,
            DeviceOrientation.portraitDown,
          ],
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        buildButton(
          widget.controller.value.isPlaying
              ? videoHasEnded
                  ? const Icon(
                      Icons.play_arrow,
                      color: ColorConstants.primaryColor,
                    )
                  : const Icon(
                      Icons.pause,
                      color: ColorConstants.primaryColor,
                    )
              : const Icon(
                  Icons.play_arrow,
                  color: ColorConstants.primaryColor,
                ),
          videoPlayPause,
        ),
        const Spacer(),
        widget.showControl
            ? buildButton(
                const Icon(
                  Icons.fullscreen,
                  color: ColorConstants.primaryColor,
                ),
                pushFullScreenVideo,
              )
            : const SizedBox.shrink(),
      ],
    );
  }

  Widget buildButton(Widget child, Function()? onTap) => Padding(
        padding: EdgeInsets.all(10.0.r),
        child: Opacity(
          opacity: .8,
          child: SizedBox(
            width: MediaQuery.of(context).size.width * (.09),
            height: MediaQuery.of(context).size.height * .04,
            child: Material(
              borderRadius: BorderRadius.circular(6.63.r),
              color: ColorConstants.lightPrimaryColor,
              child: InkWell(
                onTap: onTap,
                borderRadius: BorderRadius.circular(6.63.r),
                splashColor: Theme.of(context).primaryColor,
                child: child,
              ),
            ),
          ),
        ),
      );

  Future videoPlayPause() async {
    if (widget.controller.value.isPlaying) {
      await widget.controller.pause();
    } else {
      await widget.controller.play();
    }

    setState(() {});
  }
}
