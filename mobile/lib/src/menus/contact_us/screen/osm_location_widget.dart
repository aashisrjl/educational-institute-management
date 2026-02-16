import 'package:flutter/material.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import 'package:sikai/common/common_export.dart';
import 'package:sikai/utils/svg_pictures.dart';
import 'package:sikai/utils/url_launcher.dart';

class OSMMapWidget extends StatelessWidget {
  final double longitude;
  final double latitude;

  const OSMMapWidget({
    super.key,
    required this.latitude,
    required this.longitude,
  });

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(
        8.r,
      ),
      child: SizedBox(
        height: 247.h,
        child: Stack(
          children: [
            IgnorePointer(
              ignoring: true,
              child: FlutterMap(
                options: MapOptions(
                  maxZoom: 18,
                  initialCenter: LatLng(longitude, latitude),
                  initialZoom: 16,
                ),
                children: [
                  TileLayer(
                    urlTemplate:
                        'https://mt.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
                    subdomains: const ['x', 'y', 'z'],
                  ),
                  MarkerLayer(
                    markers: [
                      Marker(
                        width: 80.0.r,
                        height: 80.0.r,
                        point: LatLng(longitude, latitude),
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Image.asset(
                              PngConstants.sikaaiLogoPng,
                              height: 18.w,
                            ),
                            // Container(
                            //   child: Icon(Icons.location_on, color: Colors.red),
                            // ),

                            CustomSVGPicture.asset(
                              SvgConstants.locationIcon,
                              height: 21.12.h,
                              color: ColorConstants.primaryColor,
                            )
                          ],
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
            Positioned.fill(
              child: GestureDetector(
                onTap: () async {
                  await openMap(
                    longitude,
                    latitude,
                  );
                },
                child: Container(
                  color: Colors.transparent,
                ),
              ),
            )
          ],
        ),
      ),
    );
  }
}
