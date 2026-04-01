import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class ServiceReactionsModel {
  String id;
  String name;
  String description;
  List<Map<String, dynamic>> param;

  ServiceReactionsModel({
    required this.id,
    required this.name,
    required this.description,
    required this.param,
  });

  factory ServiceReactionsModel.fromJson(Map<String, dynamic> json) {
    return ServiceReactionsModel(
      id: (json['id'].toString()),
      name: json['reaction_name'],
      description: json['reaction_descr'],
      param: getParams(json['reaction_param']),
    );
  }

  static printReactions(List<ServiceReactionsModel> reactions) {
    for (var reaction in reactions) {
      print("ReactionsModel ID: ${reaction.id}");
      print("ReactionsModel Name: ${reaction.name}");
      print("ReactionsModel Descr: ${reaction.description}");
      print("ReactionsModel Param: ${reaction.param}");
    }
  }

  static List<Map<String, dynamic>> getParams(String listParam) {
    final List<Map<String, dynamic>> parameters = [];
    if (listParam.isEmpty) {
      return parameters;
    }
    List<String> splitted = listParam.split(';');
    for (String param in splitted) {
      List<String> params = param.split(':');
      parameters
          .add({"name": params[0], "type": params[1], "label": params[2]});
    }
    return parameters;
  }

  static Future<List<ServiceReactionsModel>> getServiceReactions(
      String serviceId) async {
    try {
      final String? token = await NetworkHandler.getToken();
      final url =
          await NetworkHandler.buildUrl('/services/$serviceId/reactions');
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
        List<ServiceReactionsModel> reactions = data.map((service) {
          return ServiceReactionsModel.fromJson(service);
        }).toList();
        return reactions;
      } else {
        throw Exception(
            'Failed to retrieve services: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Failed to get Services');
    }
  }
}

class ReactionsModel {
  String id;
  String name;
  String description;
  List<Map<String, dynamic>> param;
  bool connect;

  ReactionsModel({
    required this.id,
    required this.name,
    required this.description,
    required this.param,
    required this.connect,
  });

  factory ReactionsModel.fromJson(Map<String, dynamic> json) {
    return ReactionsModel(
      id: (json['id'].toString()),
      name: json['reaction_name'],
      description: json['reaction_descr'],
      param: getParams(json['reaction_param']),
      connect: json['work'],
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
      parameters
          .add({"name": params[0], "type": params[1], "label": params[2]});
    }
    return parameters;
  }

  static Future<List<ReactionsModel>> getReactions() async {
    try {
      final String? token = await NetworkHandler.getToken();
      final String? userId = await NetworkHandler.getUserId();
      final url = await NetworkHandler.buildUrl('/reactions/$userId/account');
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
        List<ReactionsModel> reactions = data.map((service) {
          return ReactionsModel.fromJson(service);
        }).toList();
        return reactions;
      } else {
        throw Exception(
            'Failed to retrieve services: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Failed to get Services');
    }
  }
}
