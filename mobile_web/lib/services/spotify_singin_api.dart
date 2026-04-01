import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

class SpotifySignInApi {
   static Future<void> logout(String serviceId) async {
    try {
      String? userId = await NetworkHandler.getUserId();
      String? token = await NetworkHandler.getToken();
      final url = await NetworkHandler.buildUrl("/connect/$userId/$serviceId");
      final http.Response response = await http.delete(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
      );
      if (response.statusCode == 200) {
      } else {
        throw Exception(
            "Failed to diconnect with Spotify: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while logout: $error');
    }
  }

  static Future<String> login(
      int type, String url, BuildContext context, String redirect) async {
    String accessToken = "";
    String spotifyCode = await getCode(redirect, context);
    if (type == 1) {
      accessToken = await postCode(url, spotifyCode);
    } else {
      await postCodeConnect(url, spotifyCode);
    }
    return accessToken;
  }

  static Future<String> getCode(String redirect, BuildContext context) async {
    final url = Uri.https('accounts.spotify.com', '/authorize', {
      'response_type': 'code',
      'client_id': dotenv.env['SPOTIFY_CLIENT_ID'] ?? '',
      'scope':
          'user-read-email user-read-private user-modify-playback-state playlist-modify-private playlist-modify-public',
      'redirect_uri': 'http://localhost:8081/$redirect',
    });

    late final WebViewController controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setNavigationDelegate(
        NavigationDelegate(
          onPageFinished: (String url) {
            if (url.startsWith('http://localhost:8081/$redirect')) {
              final Uri responseUri = Uri.parse(url);
              final String? spotifyCode = responseUri.queryParameters['code'];
              Navigator.pop(context, spotifyCode);
            }
          },
        ),
      )
      ..loadRequest(url);

    return await Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => Scaffold(
          appBar: AppBar(title: const Text('Spotify Login')),
          body: WebViewWidget(controller: controller),
        ),
      ),
    ).then((value) {
      if (value == null) {
        throw Exception('Authorization code is missing');
      }
      return value;
    });
  }

  static Future<String> postCode(String endpoint, String spotifyCode) async {
    final Uri url = await NetworkHandler.buildUrl(endpoint);
    try {
      final http.Response response = await http.post(
        url,
        headers: {
          'Content-Type': 'application/json',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
        body: json.encode({
          'code': spotifyCode,
        }),
      );
      if (response.statusCode == 200) {
        Map<String, dynamic> data = json.decode(response.body);
        return data['access_token'];
      } else {
        throw Exception(
            "Failed to connect with Spotify: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while connecting with Spotify: $error');
    }
  }

  static Future<void> postCodeConnect(
      String endpoint, String spotifyCode) async {
    final Uri url = await NetworkHandler.buildUrl(endpoint);
    try {
      String? token = await NetworkHandler.getToken();
      final http.Response response = await http.post(
        url,
        headers: {
          'Content-Type': 'application/json',
          'access_token': '$token',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
        body: json.encode({
          'code': spotifyCode,
        }),
      );
      if (response.statusCode == 200) {
      } else {
        throw Exception(
            "Failed to connect with Spotify: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while connecting with Spotify: $error');
    }
  }
}
