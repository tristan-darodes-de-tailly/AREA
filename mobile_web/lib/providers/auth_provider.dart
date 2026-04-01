import 'package:flutter/material.dart';
import 'package:jwt_decoder/jwt_decoder.dart';
import 'package:namer_app/pages/profile.dart';
import '../services/network_handler/network_handler.dart';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:namer_app/services/spotify_singin_api.dart';
import 'package:namer_app/services/google_signin_api.dart';
import 'package:namer_app/services/discord_signin_api.dart';
import 'package:namer_app/services/microsoft_signin_api.dart';

class AuthProvider with ChangeNotifier {
  static final Map<
          String,
          Future<void> Function(
              int type, String url, BuildContext context, String redirect)>
      loginMethods = {
    "Google": (type, url, context, redirect) =>
        GoogleSignInApi.login(type, url, context, redirect),
    "Discord": (type, url, context, redirect) =>
        DiscordSingInApi.login(type, url, context, redirect),
    "Spotify": (type, url, context, redirect) =>
        SpotifySignInApi.login(type, url, context, redirect),
    "Microsoft": (type, url, context, redirect) =>
        MicrosoftSingInApi.login(type, url, context, redirect),
    "Whatsapp": (type, url, context, redirect) =>
        whatsAppLogin(type, url, context, redirect),
  };

  static final Map<String, Future<void> Function(String serviceId)>
      logoutMethods = {
    "Google": (serviceId) => GoogleSignInApi.logout(serviceId),
    "Discord": (serviceId) => DiscordSingInApi.logout(serviceId),
    "Spotify": (serviceId) => SpotifySignInApi.logout(serviceId),
    "Microsoft": (serviceId) => MicrosoftSingInApi.logout(serviceId),
  };

  Future<void> login(String email, String password) async {
    try {
      final url = await NetworkHandler.buildUrl('/accounts/login');
      String token;
      final response = await http.post(
        url,
        headers: {
          'Content-Type': 'application/json',
          'api_key': dotenv.env['API_KEY'] ?? ''
        },
        body: json.encode({
          'email': email,
          'password': password,
        }),
      );

      if (response.statusCode == 200) {
        Map<String, dynamic> data = json.decode(response.body);
        token = data['access_token'];
      } else {
        throw Exception('Failed to login');
      }
      NetworkHandler.setToken(token);
      final decodedToken = await getDecodedToken(token);
      if (decodedToken != null) {
        NetworkHandler.setUserId(decodedToken['userId'].toString());
      }
    } catch (error) {
      throw Exception('Failed to login: $error');
    }
  }

  static Future<void> whatsAppLogin(
      int type, String url, BuildContext context, String redirect) async {
    Navigator.push(
        context, MaterialPageRoute(builder: (context) => ProfilePage()));
  }

  Future<void> googleLogin(
      int type, String url, BuildContext context, String redirect) async {
    try {
      String token = await GoogleSignInApi.login(type, url, context, redirect);
      NetworkHandler.setToken(token);
      final decodedToken = await getDecodedToken(token);
      if (decodedToken != null) {
        NetworkHandler.setUserId(decodedToken['userId'].toString());
      }
    } catch (error) {
      throw Exception('Failed to login with Google: $error');
    }
  }

  Future<void> discordLogin(
      int type, String url, BuildContext context, String redirect) async {
    String token = await DiscordSingInApi.login(type, url, context, redirect);
    NetworkHandler.setToken(token);
    final decodedToken = await getDecodedToken(token);
    if (decodedToken != null) {
      NetworkHandler.setUserId(decodedToken['userId'].toString());
    }
  }

  Future<void> spotifyLogin(
      int type, String url, BuildContext context, String redirect) async {
    String token = await SpotifySignInApi.login(type, url, context, redirect);
    NetworkHandler.setToken(token);
    final decodedToken = await getDecodedToken(token);
    if (decodedToken != null) {
      NetworkHandler.setUserId(decodedToken['userId'].toString());
    }
  }

  Future<void> microsoftLogin(
      int type, String url, BuildContext context, String redirect) async {
    String token =
        await await MicrosoftSingInApi.login(type, url, context, redirect);
    NetworkHandler.setToken(token);
    final decodedToken = await getDecodedToken(token);
    if (decodedToken != null) {
      NetworkHandler.setUserId(decodedToken['userId'].toString());
    }
  }

  Future<void> createAccount(String email, String username, String password,
      String firstname, String lastname) async {
    try {
      final url = await NetworkHandler.buildUrl('/accounts/');
      final response = await http.post(
        url,
        headers: {
          'Content-Type': 'application/json',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
        body: json.encode({
          "email": email,
          "username": username,
          "password": password,
          "firstname": firstname,
          "lastname": lastname,
        }),
      );

      if (response.statusCode != 200) {
        final responseData = json.decode(response.body);
        throw Exception('Failed to create an account: ${responseData['msg']}');
      }
    } catch (error) {
      throw Exception('Error creating an account');
    }
  }

  Future<void> logout() async {
    NetworkHandler.deleteUserId();
    NetworkHandler.deleteToken();
  }

  Future<Map<String, dynamic>?> getDecodedToken(String token) async {
    Map<String, dynamic> decodedToken = JwtDecoder.decode(token);
    return decodedToken;
  }
}
