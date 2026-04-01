import 'package:flutter/material.dart';

class LoginSubmitFormButton extends StatelessWidget {
  final IconData? icon;
  final String label;
  final VoidCallback onPressed;
  final Color backgroundColor;
  final Color foregroundColor;
  final Color borderColor;

  // Define the default values for the button.
  LoginSubmitFormButton({
    required this.icon,
    required this.label,
    required this.backgroundColor,
    required this.onPressed,
    this.foregroundColor = Colors.black,
    this.borderColor = Colors.white,
  });

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 400,
      child: ElevatedButton(
        onPressed: onPressed,
        style: ElevatedButton.styleFrom(
          side: BorderSide(
            color: borderColor,
          ),
          backgroundColor: backgroundColor,
          foregroundColor: foregroundColor,
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            if (icon != null) ...[
              Icon(icon),
              SizedBox(width: 8),
            ],
            Text(label)
          ]
        ),
      ),
    );
  }
}
