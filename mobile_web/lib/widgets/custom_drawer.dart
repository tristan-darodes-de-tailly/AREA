import 'package:namer_app/pages/area.dart';
import 'package:namer_app/pages/connection.dart';
import 'package:namer_app/pages/login.dart';
import 'package:namer_app/pages/profile.dart';
import 'package:flutter/material.dart';
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:http/http.dart' as http;
import 'package:flutter_dotenv/flutter_dotenv.dart';

class MyDrawer extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Drawer(
      child: ListView(
        padding: EdgeInsets.zero,
        children: <Widget>[
          DrawerHeader(
            decoration: BoxDecoration(
              color: Colors.blue,
            ),
            child: Column(
              children: [
                Text(
                  'Menu',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 24,
                  ),
                ),
              ],
            ),
          ),
          ListTile(
            title: Text('Profile'),
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => ProfilePage()),
              );
            },
          ),
          ListTile(
            title: Text('My Areas'),
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => AreasPage()),
              );
            },
          ),
          ListTile(
              title: Text('Connection'),
              onTap: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => ConnectionPage()),
                );
              }),
          ListTile(
              title:
                  Text(style: TextStyle(color: Colors.red), 'Delete Account'),
              onTap: () async {
                try {
                  String? userId = await NetworkHandler.getUserId();
                  String? token = await NetworkHandler.getToken();
                  final url =
                      await NetworkHandler.buildUrl('/accounts/$userId');
                  final response = await http.delete(
                    url,
                    headers: {
                      'Content-Type': 'application/json',
                      'access_token': '$token',
                      'api_key': dotenv.env['API_KEY'] ?? ''
                    },
                  );
                  if (response.statusCode == 200) {
                    ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(
                      content: Text("Account deleted Succesfully"),
                      backgroundColor: Colors.green,
                      )
                    );
                  }
                } catch (error) {
                  throw Exception('Failed to delete account');
                }
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => LoginPage()),
                );
              })
        ],
      ),
    );
  }
}
