import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:namer_app/models/actions_models.dart';
import 'package:namer_app/models/connection_models.dart';
import 'package:namer_app/models/reactions_models.dart';
import 'package:namer_app/models/services_models.dart';
import 'package:namer_app/pages/profile.dart';
import 'package:namer_app/pages/reaction_parameter.dart';
import 'package:namer_app/models/profile_models.dart';
import 'package:hexcolor/hexcolor.dart';

class ReactionsPage extends StatefulWidget {
  final ActionsModel action;
  final ConnectionsModel service;
  Map<dynamic, dynamic> actionsParam;
  ReactionsPage(this.action, this.service, this.actionsParam, {super.key});

  @override
  State<ReactionsPage> createState() => _ReactionsPageState();
}

class _ReactionsPageState extends State<ReactionsPage> {
  List<ReactionsModel> allReactions = [];
  List<ReactionsModel> reactions = [];
  String profilePicture = "";

  @override
  void initState() {
    super.initState();
    _getModels();
    _getProfilePicture();
  }

  void _getModels() async {
    allReactions = await ReactionsModel.getReactions();
    setState(() {
      reactions = allReactions;
    });
  }

  void _getProfilePicture() async {
    UserModel userInfo = await UserModel.getUserInformations();
    setState(() {
      profilePicture = userInfo.picture;
    });
  }

  void search(String query) {
    setState(() {
      if (query.isNotEmpty) {
        reactions = allReactions
            .where(
              (item) => item.name.toLowerCase().contains(
                    query.toLowerCase(),
                  ),
            )
            .toList();
      } else {
        reactions = allReactions;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
        appBar: appBar(),
        backgroundColor: Colors.white,
        body: SingleChildScrollView(
            child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            _searchBar(),
            SizedBox(
              height: 20,
            ),
            _action(context),
            _reactions(),
          ],
        )));
  }

  SingleChildScrollView _action(BuildContext context) {
    return SingleChildScrollView(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Padding(
          padding: const EdgeInsets.only(left: 20),
          child: Text('Action',
              style: TextStyle(
                color: Colors.black,
                fontSize: 16,
                fontWeight: FontWeight.w500,
              ))),
      Container(
          width: double.infinity,
          padding: const EdgeInsets.all(15.0),
          child: _actionContainer(context))
    ]));
  }

  Padding _actionContainer(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(15.0),
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: HexColor(widget.service.serviceClr),
        ),
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: 25.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 25.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      widget.action.name,
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 16.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                    SizedBox(height: 25),
                    Text(
                      widget.action.descr,
                      textAlign: TextAlign.start,
                      style: TextStyle(
                        fontSize: 12.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Column _reactions() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.only(left: 20),
          child: Text('Reactions',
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
            height: MediaQuery.of(context).size.height * 0.4,
            child: GridView.builder(
                itemCount: reactions.length,
                padding: const EdgeInsets.symmetric(horizontal: 25),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2, childAspectRatio: 1 / 1),
                itemBuilder: (context, index) {
                  return GestureDetector(
                      onTap: () {
                        if (reactions[index].connect == true) {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                                builder: (context) => ReactionParameterPage(
                                    widget.action,
                                    widget.service.id,
                                    reactions[index],
                                    widget.actionsParam)),
                          );
                        } else {
                          ScaffoldMessenger.of(context).showSnackBar(SnackBar(
                            content: Text("You need to be connected to this service"),
                            backgroundColor: Colors.red,
                          ));
                        }
                      },
                      child: _reactionsContainer(index));
                }))
      ],
    );
  }

  Padding _reactionsContainer(int index) {
    return Padding(
      padding: const EdgeInsets.all(15.0),
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: Colors.grey.shade400,
        ),
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: 25.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 25.0),
                child: Column(
                  children: [
                    Text(
                      reactions[index].name,
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 16.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                    SizedBox(height: 25),
                    Text(
                      reactions[index].connect == true ?  reactions[index].description : "You need to be logged in",
                      textAlign: TextAlign.start,
                      style: TextStyle(
                        fontSize: 12.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Container _searchBar() {
    return Container(
      margin: EdgeInsets.only(top: 40, left: 20, right: 20),
      decoration: BoxDecoration(boxShadow: [
        BoxShadow(
          color: Colors.black26.withOpacity(0.10),
          blurRadius: 40,
          spreadRadius: 0.0,
        )
      ]),
      child: TextField(
        onChanged: (value) {
          search(value);
        },
        decoration: InputDecoration(
            filled: true,
            fillColor: Colors.white,
            contentPadding: EdgeInsets.all(15),
            hintText: 'Search Reactions',
            hintStyle: TextStyle(
              color: Colors.black26,
              fontSize: 16,
            ),
            prefixIcon: IconButton(
              onPressed: () {},
              icon: Icon(Icons.search),
            ),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(15),
              borderSide: BorderSide.none,
            )),
      ),
    );
  }

  AppBar appBar() {
    return AppBar(
      title: Text(
        'Reactions',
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
