import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:flutter/material.dart';

class AreasModel {
  String id;
  String reactionId;
  String reactionName;
  String reactionDescr;
  Map<String, dynamic> reactionParam;
  String actionId;
  String actionName;
  String actionDescr;
  Map<String, dynamic> actionParam;
  String clr;

  AreasModel({
    required this.id,
    required this.reactionId,
    required this.reactionName,
    required this.reactionDescr,
    required this.reactionParam,
    required this.actionId,
    required this.actionName,
    required this.actionDescr,
    required this.actionParam,
    required this.clr,
  });

  factory AreasModel.fromJson(Map<String, dynamic> json) {
    return AreasModel(
      id: (json['id'].toString()),
      reactionId: json['reaction_id'].toString(),
      reactionName: json['reaction_name'],
      reactionDescr: json['reaction_descr'],
      reactionParam: json['reaction_param'],
      actionId: json['action_id'].toString(),
      actionName: json['action_name'],
      actionDescr: json['action_descr'],
      actionParam: json['action_param'],
      clr: json['service_clr'],
    );
  }

  static printArea(List<AreasModel> areas) {
    for (var area in areas) {
      print("AreasModel ID: ${area.id}");
      print("AreasModel ReactionId: ${area.reactionId}");
      print("AreasModel ReactionName: ${area.reactionName}");
      print("AreasModel ReactionDescr: ${area.reactionDescr}");
      print("AreasModel ReactionParam: ${area.reactionParam}");
      print("AreasModel ActionId: ${area.actionId}");
      print("AreasModel ActionName: ${area.actionName}");
      print("AreasModel ActionDescr: ${area.actionDescr}");
      print("AreasModel ActionParam: ${area.actionParam}");
      print("AreasModel Clr: ${area.clr}");
    }
  }

  static List<Map<String, dynamic>> getParams(String listParam) {
    final List<Map<String, dynamic>> parameters = [];
    if (listParam.isEmpty) {
      return parameters;
    }
    List<String> splitted = listParam.split(',');
    for (String param in splitted) {
      List<String> params = param.split(':');
      parameters.add({"name": params[0], "label": params[1]});
    }
    return parameters;
  }

  static Future<void> delAreas(String id, BuildContext context) async {
    try {
      final String? token = await NetworkHandler.getToken();
      final url = await NetworkHandler.buildUrl('/areas/$id');
      final response = await http.delete(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
      );
      if (response.statusCode == 200) {
        ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text("Area Deleted Succesfully"),
          backgroundColor: Colors.green,
        )
        );
      }
    } catch (error) {
      throw Exception('Error removing the area');
    }
  }

  static Future<List<AreasModel>> getAreas() async {
    try {
      final String? token = await NetworkHandler.getToken();
      final String? userId = await NetworkHandler.getUserId();
      final url = await NetworkHandler.buildUrl('/areas/account/$userId');
      final response = await http.get(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? ''
        },
      );
      if (response.statusCode == 200) {
        List<dynamic> data = json.decode(response.body);
        List<AreasModel> actions = data.map((action) {
          return AreasModel.fromJson(action);
        }).toList();
        return actions;
      } else {
        throw Exception(
            'Failed to retrieve the Areas: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception("Failed to get the Areas: $error");
    }
  }
}
