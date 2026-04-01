import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class ConnectionsModel {
  String id;
  String name;
  String serviceDescr;
  String serviceImg;
  String serviceClr;
  bool connect;

  ConnectionsModel({
    required this.id,
    required this.name,
    required this.serviceDescr,
    required this.serviceImg,
    required this.serviceClr,
    required this.connect,
  });

  factory ConnectionsModel.fromJson(Map<String, dynamic> json) {
    return ConnectionsModel(
      id: (json['id'].toString()),
      name: json['service_name'],
      serviceDescr: json['service_descr'],
      serviceImg: json['service_img'],
      serviceClr: json['service_clr'],
      connect: json['connect'],
    );
  }

  static printConnection(List<ConnectionsModel> connections) {
    for (var connection in connections) {
      print("ConnectionModel ID: ${connection.id}");
      print("ConnectionModel Name: ${connection.name}");
      print("ConnectionsModel Descr: ${connection.serviceDescr}");
      print("ConnectionsModel Img: ${connection.serviceImg}");
      print("ConnectionsModel Clr: ${connection.serviceClr}");
      print("ConnectionModel Status: ${connection.connect}");
    }
  }

  static Future<List<ConnectionsModel>> getConnection() async {
    try {
      final String? userId = await NetworkHandler.getUserId();
      final String? token = await NetworkHandler.getToken();
      final url = await NetworkHandler.buildUrl('/connect/$userId');
      final response = await http.get(
        url,
        headers: {
          'Content-Type': 'application/json',
          'api_key': dotenv.env['API_KEY'] ?? '',
          'access_token': '$token',
        },
      );
      if (response.statusCode == 200) {
        List<dynamic> data = json.decode(response.body);
        List<ConnectionsModel> services = data.map((service) {
          return ConnectionsModel.fromJson(service);
        }).toList();
        return services;
      } else {
        throw Exception(
            'Failed to retrieve Connections: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Failed to get Connections: $error');
    }
  }
}
