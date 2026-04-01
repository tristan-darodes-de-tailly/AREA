import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

class MyAppBar extends StatelessWidget implements PreferredSizeWidget {
  final String profilePicture;
  final String name;

  MyAppBar({required this.name, required this.profilePicture});

  @override
  Size get preferredSize => Size.fromHeight(kToolbarHeight);

  @override
  Widget build(BuildContext context) {
    return AppBar(
      title: Text(
        name,
        style: TextStyle(
          color: Colors.black,
          fontSize: 16,
          fontWeight: FontWeight.bold,
        ),
      ),
      backgroundColor: Colors.white,
      elevation: 0.0,
      centerTitle: true,
      actions: [
        IconButton(
          icon: Container(
            margin: EdgeInsets.all(10),
            alignment: Alignment.center,
            width: 50,
            height: 50,
            decoration: BoxDecoration(
              color: Colors.grey,
              borderRadius: BorderRadius.circular(25),
            ),
            child: ClipOval(
              child: profilePicture.isNotEmpty
                  ? Image.network(
                      profilePicture,
                      height: 50,
                      width: 50,
                      fit: BoxFit.cover,
                    )
                  : SvgPicture.asset(
                      'assets/icons/default_profile.svg',
                      height: 50,
                      width: 50,
                    ),
            ),
          ),
          onPressed: () {
            Scaffold.of(context).openDrawer();
          },
        ),
      ],
    );
  }
}
