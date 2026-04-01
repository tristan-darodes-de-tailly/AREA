import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

class DiscordSingInApi {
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
            "Failed to diconnect with Discord: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while logout: $error');
    }
  }

  static Future<String> login(
      int type, String url, BuildContext context, String redirect) async {
    String discordCode = await getCode(redirect, context);
    String accessToken = "";
    if (type == 1) {
      accessToken = await postCode(url, discordCode);
    } else {
      await postCodeConnect(url, discordCode);
    }
    return accessToken;
  }

  static Future<String> getCode(String redirect, BuildContext context) async {
    final url = Uri.https('discord.com', '/api/oauth2/authorize', {
      'response_type': 'code',
      'client_id': dotenv.env['DISCORD_CLIENT_ID'] ?? '',
      'scope': 'identify email bot guilds guilds.join',
      'redirect_uri': 'http://localhost:8081/$redirect',
    });

    late final WebViewController controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setNavigationDelegate(
        NavigationDelegate(
          onPageFinished: (String url) {
            if (url.startsWith('http://localhost:8081/$redirect')) {
              final Uri responseUri = Uri.parse(url);
              final String? discordCode = responseUri.queryParameters['code'];
              Navigator.pop(context, discordCode);
            }
          },
        ),
      )
      ..loadRequest(url);

    return await Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => Scaffold(
          appBar: AppBar(title: const Text('Discord Login')),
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

  static Future<String> postCode(String endpoint, String discordCode) async {
    final Uri url = await NetworkHandler.buildUrl(endpoint);
    try {
      final http.Response response = await http.post(
        url,
        headers: {
          'Content-Type': 'application/json',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
        body: json.encode({
          'code': discordCode,
        }),
      );
      if (response.statusCode == 200) {
        Map<String, dynamic> data = json.decode(response.body);
        return data['access_token'];
      } else {
        throw Exception(
            "Failed to connect with Discord: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while connecting with Discord: $error');
    }
  }

  static Future<void> postCodeConnect(
      String endpoint, String discordCode) async {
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
          'code': discordCode,
        }),
      );
      if (response.statusCode == 200) {
      } else {
        throw Exception(
            "Failed to connect with Discord: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while connecting with Discord: $error');
    }
  }
}
