import 'package:flutter/material.dart';

class LoginInputText extends StatefulWidget {
  final TextEditingController controller;
  final String labelText;
  final IconData icon;
  final bool obscureText;
  final TextInputType keyboardType;
  final double borderWidth;
  final Color borderColor;
  final Color focusedBorderColor;
  final Color labelColor;
  final String? Function(String?)? validator;

  // Define the default values for the text field.
  LoginInputText({
    required this.controller,
    required this.labelText, // Text displayed on the text field
    required this.icon, // Icon displayed on the text field
    this.obscureText = false,
    this.keyboardType = TextInputType.text,
    this.borderWidth = 2.0,
    this.borderColor = Colors.black,
    this.focusedBorderColor = Colors.black,
    this.labelColor = Colors.black,
    this.validator, // Optional validator function
  });

  @override
  CustomTextFieldState createState() => CustomTextFieldState();
}

class CustomTextFieldState extends State<LoginInputText> {
  late bool obscureText;

  @override
  void initState() {
    super.initState();
    obscureText = widget.obscureText;
  }

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 400, // Width of the text fields
      child: TextFormField(
        controller: widget.controller,
        obscureText: obscureText,
        keyboardType: widget.keyboardType,
        decoration: InputDecoration(
          labelText: widget.labelText,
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
          prefixIcon:
              Icon(widget.icon, color: widget.labelColor.withOpacity(0.5)),
          suffixIcon: widget.obscureText
              ? IconButton(
                  icon: Icon(
                    obscureText ? Icons.visibility_off : Icons.visibility,
                    color: widget.labelColor.withOpacity(0.5),
                  ),
                  onPressed: () {
                    setState(() {
                      obscureText = !obscureText;
                    });
                  },
                )
              : null,
        ),
        validator: widget.validator, // Use the validator function
      ),
    );
  }
}
