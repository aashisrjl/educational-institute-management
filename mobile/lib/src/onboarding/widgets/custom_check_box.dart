import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:sikai/common/color_constants.dart';
import 'package:sikai/common/font_constants.dart';

typedef BoolCallback = void Function(bool? val);

class CustomCheckBox extends StatefulWidget {
  final BoolCallback? onChanged;
  final String? title;
  final bool? initialValue;
  final Color? inactiveColor;
  final Color? activeColor;

  const CustomCheckBox({
    super.key,
    this.onChanged,
    this.title,
    this.initialValue,
    this.inactiveColor,
    this.activeColor,
  });

  @override
  State<CustomCheckBox> createState() => _CustomCheckBoxState();
}

class _CustomCheckBoxState extends State<CustomCheckBox> {
  bool? isSelected = false;

  @override
  void initState() {
    super.initState();
    isSelected = widget.initialValue ?? false;
  }

  void toggleCheckbox() {
    setState(() {
      isSelected = !isSelected!;
      widget.onChanged!(isSelected);
    });
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: toggleCheckbox,
      child: Wrap(
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          SizedBox(
            width: 3.r,
          ),
          SizedBox(
            height: 13.33.r,
            width: 13.33.r,
            child: Checkbox(
              materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
              visualDensity: VisualDensity.compact,
              checkColor: Colors.white,
              activeColor: widget.activeColor ?? ColorConstants.primaryColor,
              side: BorderSide(
                color: widget.inactiveColor ?? ColorConstants.primaryColor,
              ),
              value: isSelected,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(
                  4.r,
                ),
              ),
              onChanged: (bool? value) {
                setState(() {
                  isSelected = value;
                  widget.onChanged!(value);
                });
              },
            ),
          ),
          SizedBox(
            width: 11.33.w,
          ),
          Text(
            widget.title ?? '',
            style: getSemiBoldStyle(fontSize: 13.sp, hasLineHeight: false),
          ),
        ],
      ),
    );
  }
}
