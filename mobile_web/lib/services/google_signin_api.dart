import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

class GoogleSignInApi {
   static Future<void> logout(String serviceName) async {
    try {
      String? userId = await NetworkHandler.getUserId();
      String? token = await NetworkHandler.getToken();
      final url = await NetworkHandler.buildUrl("/connect/$userId/$serviceName");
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
            "Failed to diconnect with Google: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while logout: $error');
    }
  }

  static Future<String> login(
      int type, String url, BuildContext context, String redirect) async {
    String googleCode = await getCode(redirect, context);
    String accessToken = "";
    if (type == 1) {
      accessToken = await postCode(url, googleCode);
    } else {
      await postCodeConnect(url, googleCode);
    }
    return accessToken;
  }

  static Future<String> getCode(String redirect, BuildContext context) async {
    final url = Uri.https('accounts.google.com', '/o/oauth2/auth', {
      'response_type': 'token',
      'client_id': dotenv.env['GOOGLE_CLIENT_ID'] ?? '',
      'scope':
          'openid email profile https://www.googleapis.com/auth/gmail.modify https://www.googleapis.com/auth/games https://www.googleapis.com/auth/youtube https://www.googleapis.com/auth/drive',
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
          appBar: AppBar(title: const Text('Google Login')),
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

  static Future<String> postCode(String endpoint, String googleCode) async {
    final Uri url = await NetworkHandler.buildUrl(endpoint);
    try {
      final http.Response response = await http.post(
        url,
        headers: {
          'Content-Type': 'application/json',
          'api_key': dotenv.env['API_KEY'] ?? '',
        },
        body: json.encode({
          'google_token': googleCode,
        }),
      );
      if (response.statusCode == 200) {
        Map<String, dynamic> data = json.decode(response.body);
        return data['access_token'];
      } else {
        throw Exception(
            "Failed to connect with Google: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while connecting with Google: $error');
    }
  }

  static Future<void> postCodeConnect(
      String endpoint, String googleCode) async {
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
          'google_token': googleCode,
        }),
      );
      if (response.statusCode == 200) {
      } else {
        throw Exception(
            "Failed to connect with Google: ${json.decode(response.body)['msg']}");
      }
    } catch (error) {
      throw Exception('Error while connecting with Google: $error');
    }
  }
}
