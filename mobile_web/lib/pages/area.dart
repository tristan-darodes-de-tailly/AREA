import 'dart:ffi';

import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:namer_app/models/areas_models.dart';
import 'package:namer_app/pages/profile.dart';
import 'package:namer_app/models/profile_models.dart';
import 'package:hexcolor/hexcolor.dart';

class AreasPage extends StatefulWidget {
  AreasPage({super.key});

  @override
  State<AreasPage> createState() => _AreasPageState();
}

class _AreasPageState extends State<AreasPage> {
  List<AreasModel> allAreas = [];
  List<AreasModel> areas = [];
  String profilePicture = "";

  @override
  void initState() {
    super.initState();
    _getModels();
    _getProfilePicture();
  }

  void _getModels() async {
    allAreas = await AreasModel.getAreas();
    setState(() {
      areas = allAreas;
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
        areas = allAreas
            .where(
              (item) => item.actionName.toLowerCase().contains(
                    query.toLowerCase(),
                  ),
            )
            .toList();
      } else {
        areas = allAreas;
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: appBar(context),
      backgroundColor: Colors.white,
      body: SingleChildScrollView(
          child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _searchBar(),
          SizedBox(height: 20),
          _areas(),
        ],
      )),
    );
  }

  Column _areas() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SizedBox(
          height: 20,
        ),
        Container(
            width: double.infinity,
            height: MediaQuery.of(context).size.height * 0.80,
            child: GridView.builder(
                itemCount: areas.length,
                padding: const EdgeInsets.symmetric(horizontal: 25),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 1, childAspectRatio: 1 / 1),
                itemBuilder: (context, index) {
                  return _areasContainer(context, index);
                }))
      ],
    );
  }

  Padding _areasContainer(BuildContext context, int index) {
    return Padding(
      padding: const EdgeInsets.all(15.0),
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: HexColor(areas[index].clr),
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
                      "${areas[index].actionName} -> ${areas[index].reactionName}",
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 20,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                    SizedBox(height: 20),
                    Text("IF",
                        textAlign: TextAlign.start,
                        style: TextStyle(
                          fontSize: 20,
                          color: Colors.white,
                          fontWeight: FontWeight.bold,
                        )),
                    Text(
                      areas[index].actionDescr,
                      textAlign: TextAlign.start,
                      style: TextStyle(
                        fontSize: 14.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                    SizedBox(
                      height: 10,
                    ),
                    (areas[index].actionParam.isNotEmpty)
                        ? Text(
                            areas[index].actionParam.toString(),
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              fontSize: 12.0,
                              color: Colors.white,
                            ),
                            overflow: TextOverflow.ellipsis,
                            maxLines: 2,
                          )
                        : SizedBox(),
                    Text("THEN",
                        textAlign: TextAlign.start,
                        style: TextStyle(
                          fontSize: 20,
                          color: Colors.white,
                          fontWeight: FontWeight.bold,
                        )),
                    Text(
                      areas[index].reactionDescr,
                      textAlign: TextAlign.start,
                      style: TextStyle(
                        fontSize: 14.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                    SizedBox(
                      height: 10,
                    ),
                    (areas[index].reactionParam.isNotEmpty)
                        ? Text(
                            areas[index].reactionParam.toString(),
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              fontSize: 12.0,
                              color: Colors.white,
                            ),
                            overflow: TextOverflow.ellipsis,
                            maxLines: 2,
                          )
                        : SizedBox(),
                    SizedBox(height: 5),
                    _deleteButton(index),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  SizedBox _deleteButton(int index) {
    return SizedBox(
        width: 220,
        child: ElevatedButton(
            onPressed: () async {
              await AreasModel.delAreas(areas[index].id, context);
              setState(() {
                _getModels();
              });
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(content: Text('Area deleted Succesfully'), backgroundColor: Colors.green,),
              );
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.red,
              foregroundColor: Colors.white,
            ),
            child: Text(
              "DELETE",
              style: TextStyle(fontSize: 11),
            )));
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
            hintText: 'Search Areas with actions',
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

  AppBar appBar(BuildContext context) {
    return AppBar(
      title: Text(
        'Areas',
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
