import 'package:flutter/material.dart';

class ParameterInput extends StatefulWidget {

  @override
  CustomTextFieldState createState() => CustomTextFieldState();

  final TextEditingController controller;
  Map<String, dynamic> parameters;
  final double borderWidth;
  final Color borderColor;
  final Color focusedBorderColor;
  final Color labelColor;
  final String? Function(String?)? validator;

  ParameterInput({
    required this.controller,
    required this.parameters,
    this.borderWidth = 2.0,
    this.borderColor = Colors.black,
    this.focusedBorderColor = Colors.black,
    this.labelColor = Colors.black,
    this.validator,
  });
}

class CustomTextFieldState extends State<ParameterInput> {
  @override
  void initState() {
    super.initState();
  }

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 400,
      child: TextFormField(
        controller: widget.controller,
        keyboardType: (widget.parameters["type"] == "int")
            ? TextInputType.number
            : TextInputType.text,
        decoration: InputDecoration(
          labelText: widget.parameters["label"],
          labelStyle: TextStyle(color: widget.labelColor.withOpacity(0.5)),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide(
              color: widget.borderColor.withOpacity(0.5),
              width: widget.borderWidth,
            ),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(12),
            borderSide: BorderSide(
              color: widget.focusedBorderColor,
              width: widget.borderWidth,
            ),
          ),
        ),
        validator: widget.validator,
      ),
    );
  }
}
