import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:hexcolor/hexcolor.dart';
import 'package:namer_app/models/connection_models.dart';
import 'package:namer_app/pages/profile.dart';
import 'package:namer_app/models/profile_models.dart';
import 'package:namer_app/providers/auth_provider.dart';
import 'package:namer_app/services/network_handler/network_handler.dart';

class ConnectionPage extends StatefulWidget {
  ConnectionPage({super.key});

  @override
  State<ConnectionPage> createState() => _ConnectionPageState();
}

class _ConnectionPageState extends State<ConnectionPage> {
  List<ConnectionsModel> allConnections = [];
  List<ConnectionsModel> connections = [];
  String profilePicture = "";

  @override
  void initState() {
    super.initState();
    _getModels();
    _getProfilePicture();
  }

  void _getModels() async {
    allConnections = await ConnectionsModel.getConnection();
    setState(() {
      connections = allConnections;
    });
    ConnectionsModel.printConnection(allConnections);
  }

  void _getProfilePicture() async {
    UserModel userInfo = await UserModel.getUserInformations();
    setState(() {
      profilePicture = userInfo.picture;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
        appBar: appBar(),
        backgroundColor: Colors.white,
        body: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _connections(),
          ],
        ));
  }

  Column _connections() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.only(left: 20),
          child: Text('Services',
              style: TextStyle(
                color: Colors.black,
                fontSize: 16,
                fontWeight: FontWeight.w500,
              )),
        ),
        SizedBox(
          height: 20,
        ),
        Container(
            height: MediaQuery.of(context).size.height * 0.725,
            child: GridView.builder(
                itemCount: connections.length,
                padding: const EdgeInsets.symmetric(horizontal: 25),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2, childAspectRatio: 1 / 1.3),
                itemBuilder: (context, index) {
                  return GestureDetector(
                    // onTap: () {
                    //   Navigator.push(
                    //     context,
                    //     MaterialPageRoute(
                    //         builder: (context) => ReactionsPage(
                    //             actions[index], widget.service)),
                    //   );
                    // },
                    child: _connectionContainer(index),
                  );
                }))
      ],
    );
  }

  Padding _connectionContainer(int index) {
    return Padding(
      padding: const EdgeInsets.all(15.0),
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: HexColor(connections[index].serviceClr),
        ),
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: 20.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Image.network(
                connections[index].serviceImg,
                height: 100,
              ),
              SizedBox(height: 5),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 25.0),
                child: Column(
                  children: [
                    Text(
                      connections[index].name,
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 16.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                    SizedBox(height: 5),
                    _connectButton(index),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  SizedBox _connectButton(int index) {
    return SizedBox(
        width: 220,
        child: ElevatedButton(
            onPressed: () async {
              if (connections[index].connect == false &&
                  AuthProvider.loginMethods
                      .containsKey(connections[index].name)) {
                String? userId = await NetworkHandler.getUserId();
                await AuthProvider.loginMethods[connections[index].name]!(
                    2,
                    "/connect/$userId/${connections[index].name.toLowerCase()}",
                    context,
                    "connect");
              } else {
                await AuthProvider.logoutMethods[connections[index].name]!(
                    connections[index].name.toLowerCase());
              }
              setState(() {
                _getModels();
              });
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: connections[index].connect == false
                  ? Colors.green
                  : Colors.red,
              foregroundColor: Colors.white,
            ),
            child: Text(
              connections[index].connect == false ? "CONNECT" : "DISCONNECT",
              style: TextStyle(fontSize: 11),
            )));
  }

  AppBar appBar() {
    return AppBar(
      title: Text(
        'Connections',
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
        GestureDetector(
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => ProfilePage()),
            );
          },
          child: Container(
            margin: EdgeInsets.all(10),
            alignment: Alignment.center,
            width: 37,
            height: 37,
            decoration: BoxDecoration(
              color: Colors.grey,
              borderRadius: BorderRadius.circular(10),
            ),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(10),
              child: profilePicture != ""
                  ? Image.network(
                      profilePicture,
                      height: 37,
                      width: 37,
                      fit: BoxFit.cover,
                    )
                  : SvgPicture.asset(
                      'assets/icons/default_profile.svg',
                      height: 37,
                      width: 37,
                    ),
            ),
          ),
        ),
      ],
    );
  }
}
