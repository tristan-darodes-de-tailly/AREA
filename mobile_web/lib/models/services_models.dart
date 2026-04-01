import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class ServicesModel {
  String id;
  String name;
  String description;
  String image;
  String clr;

  ServicesModel({
    required this.id,
    required this.name,
    required this.description,
    required this.image,
    required this.clr,
  });

  factory ServicesModel.fromJson(Map<String, dynamic> json) {
    return ServicesModel(
      id: (json['id'].toString()),
      name: json['service_name'],
      description: json['service_descr'],
      image: json['service_img'],
      clr: json['service_clr'],
    );
  }

  static printServices(List<ServicesModel> services) {
    for (var service in services) {
      print("ServiceModel ID: ${service.id}");
      print("ServiceModel Name: ${service.name}");
      print("ServideModel Descr: ${service.description}");
      print("ServiceModel Image: ${service.image}");
      print("ServiceModel CLR: ${service.clr}");
    }
  }

  static Future<List<ServicesModel>> getServices() async {
    try {
      final url = await NetworkHandler.buildUrl('/services/');
      final response = await http.get(
        url,
        headers: {
          'Content-Type': 'application/json',
          'api_key': dotenv.env['API_KEY'] ?? ''
        },
      );
      if (response.statusCode == 200) {
        List<dynamic> data = json.decode(response.body);
        List<ServicesModel> services = data.map((service) {
          return ServicesModel.fromJson(service);
        }).toList();
        return services;
      } else {
        throw Exception(
            'Failed to retrieve services: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Failed to get Services');
    }
  }
}
