import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class ActionsModel {
  String id;
  String name;
  String descr;
  List<Map<String, dynamic>> param;

  ActionsModel({
    required this.id,
    required this.name,
    required this.descr,
    required this.param,
  });

  factory ActionsModel.fromJson(Map<String, dynamic> json) {
    return ActionsModel(
      id: (json['id'].toString()),
      name: json['action_name'],
      descr: json['action_descr'],
      param: getParams(json['action_param']),
    );
  }

  static List<Map<String, dynamic>> getParams(String listParam) {
    final List<Map<String, dynamic>> parameters = [];
    if (listParam.isEmpty) {
      return parameters;
    }
    List<String> splitted = listParam.split(';');
    for (String param in splitted) {
      List<String> params = param.split(':');
      parameters.add({
        "name": params[0],
        "type": params[1],
        "label": params[2]
      });
    }
    return parameters;
  }

  static printActions(List<ActionsModel> actions) {
    for (var action in actions) {
      print("ActionsModel ID: ${action.id}");
      print("ActionsModel Name: ${action.name}");
      print("ActionsModel Descr: ${action.descr}");
      print("ActionsModel Param: ${action.param}");
    }
  }

  static Future<List<ActionsModel>> getActions(String serviceId) async {
    try {
      final String? token = await NetworkHandler.getToken();
      final url = await NetworkHandler.buildUrl('/services/$serviceId/actions');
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
        List<ActionsModel> actions = data.map((action) {
          return ActionsModel.fromJson(action);
        }).toList();
        return actions;
      } else {
        throw Exception(
            'Failed to retrieve the actions: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Failed to get the actions');
    }
  }
}
