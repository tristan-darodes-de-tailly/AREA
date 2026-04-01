import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class UserModel {
  String id;
  String username;
  String picture;

  UserModel({
    required this.id,
    required this.username,
    required this.picture,
  });

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: (json['id'].toString()),
      username: (json['username'] ?? ''),
      picture: (json['picture'] ?? ''),
    );
  }

  static printProfile(ProfileModel profile) {
    print("ProfileModel ID: ${profile.id}");
    print("ProfileModel USERNAME: ${profile.username}");
    print("ProfileModel PICTURE: ${profile.picture}");
  }

  static Future<UserModel> getUserInformations() async {
    try {
      final String? token = await NetworkHandler.getToken();
      final String? userId = await NetworkHandler.getUserId();
      final String baseUrl = 'http://10.0.2.2:${dotenv.env['PORT'] ?? '8080'}';
      final url = Uri.parse('$baseUrl/accounts/$userId/profile');
      final response = await http.get(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
      );
      if (response.statusCode == 200) {
        dynamic data = json.decode(response.body);
        UserModel user = UserModel.fromJson(data);
        return user;
      } else {
        throw Exception(
            'Failed to load user information. Status code: ${response.statusCode}. Error: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Error retrieving user\'s information: $error');
    }
  }
}

class ProfileModel {
  String id;
  String email;
  String username;
  String firstname;
  String lastname;
  String phone;
  String picture;

  ProfileModel({
    required this.id,
    required this.email,
    required this.username,
    required this.firstname,
    required this.lastname,
    required this.phone,
    required this.picture,
  });

  factory ProfileModel.fromJson(Map<String, dynamic> json) {
    return ProfileModel(
      id: (json['id'].toString()),
      email: (json['email'] ?? ''),
      username: (json['username'] ?? ''),
      firstname: (json['firstname'] ?? ''),
      lastname: (json['lastname'] ?? ''),
      phone: (json['tel'] ?? ''),
      picture: (json['picture'] ?? ''),
    );
  }

  static Future<void> updateProfile({
    required String id,
    required String email,
    required String username,
    required String firstname,
    required String lastname,
    required String phone,
  }) async {
    final Uri url = await NetworkHandler.buildUrl('/accounts/$id');
    final String? token = await NetworkHandler.getToken();

    try {
      final response = await http.put(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
        body: json.encode({
          "email": email,
          "username": username,
          "firstname": firstname,
          "lastname": lastname,
          "tel": phone,
        }),
      );
      if (response.statusCode == 200) {
      } else {
        throw Exception(
            'Failed to update profile: ${json.decode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Error while updating profile: $error');
    }
  }

  static Future<void> updatePassword({required String id, required String password}) async {
    final String? token = await NetworkHandler.getToken();
    final Uri url = await NetworkHandler.buildUrl('/accounts/$id/password');
    try {
      final response = await http.put(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
        body: json.encode({
          "password": password,
        }),
      );
      if (response.statusCode == 200) {
      } else {
        throw Exception(
            'Failed to update password: ${json.decode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Error while updating the password: $error');
    }
  }

  static Future<ProfileModel> getProfileInformations() async {
    try {
      final String? token = await NetworkHandler.getToken();
      final String? userId = await NetworkHandler.getUserId();
      final String baseUrl = 'http://10.0.2.2:${dotenv.env['PORT'] ?? '8080'}';
      final url = Uri.parse('$baseUrl/accounts/$userId');
      final response = await http.get(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
      );
      if (response.statusCode == 200) {
        dynamic data = json.decode(response.body);
        ProfileModel profile = ProfileModel.fromJson(data);
        return profile;
      } else {
        throw Exception(
            'Failed to load user information. Status code: ${response.statusCode} Error: ${jsonDecode(response.body)['msg']}');
      }
    } catch (error) {
      throw Exception('Error retrieving Profile\'s information: $error');
    }
  }
}
