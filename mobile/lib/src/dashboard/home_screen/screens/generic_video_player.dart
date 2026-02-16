import 'dart:io';

import 'package:flutter/material.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/src/dashboard/home_screen/widgets/generic_next_video_player.dart';
import 'package:sikai/utils/custom_loading/build_loading.dart';
import 'package:sikai/utils/generic_text.dart';
import 'package:video_player/video_player.dart';

class CustomVideoPlayer extends StatefulWidget {
  final String videoUrl;

  const CustomVideoPlayer({super.key, required this.videoUrl});

  @override
  CustomVideoPlayerState createState() => CustomVideoPlayerState();
}

class CustomVideoPlayerState extends State<CustomVideoPlayer> {
  late VideoPlayerController _videoPlayerController;
  late Future<void> _initializeVideoPlayerFuture;

  @override
  void initState() {
    super.initState();

    File? videoFile =
        widget.videoUrl.contains('http') ? null : File(widget.videoUrl);
    _videoPlayerController = widget.videoUrl.contains('http')
        ? VideoPlayerController.networkUrl(Uri.parse(widget.videoUrl))
        : VideoPlayerController.file(videoFile!);
    _initializeVideoPlayerFuture =
        _videoPlayerController.initialize().then((_) {
      setState(() {
        _videoPlayerController.play();
      });
    });
    _videoPlayerController.play();
    _videoPlayerController.setLooping(true);
  }

  @override
  void dispose() {
    _videoPlayerController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(8.r),
      child: FutureBuilder(
        future: _initializeVideoPlayerFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.done) {
            if (_videoPlayerController.value.hasError) {
              return AspectRatio(
                aspectRatio: 2,
                child: ColoredBox(
                  color: Colors.black,
                  child: Center(
                    child: GenericText(
                      text: 'Could not load video',
                      fontSize: 14.sp,
                      textColor: ColorConstants.whiteColor,
                    ),
                  ),
                ),
              );
            }
            return Stack(
              children: [
                AspectRatio(
                  aspectRatio: 1,
                  child: VideoPlayer(
                    _videoPlayerController,
                  ),
                ),
                Positioned(
                  bottom: 0,
                  child: SizedBox(
                    width: (MediaQuery.of(context).size.width) - 40.w,
                    child: CustomControlsWidget(
                      controller: _videoPlayerController,
                    ),
                  ),
                ),
              ],
            );
          } else {
            return Center(
              child: LoadingAnimationWidget.loadingAnimation(
                color: ColorConstants.primaryColor,
                size: 50.h,
              ),
            );
          }
        },
      ),
    );
  }
}
