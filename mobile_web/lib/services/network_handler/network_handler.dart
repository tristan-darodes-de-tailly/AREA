import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';

class NetworkHandler {
  static final storage = FlutterSecureStorage();

  static setUrl(String url) async {
    await storage.write(key: "url", value: url);
  }

  static Future<String> getUrl() async {
    return await storage.read(key: "url") ??
        "http://10.0.2.2:${dotenv.env['PORT'] ?? '8080'}";
  }

  static Future<Uri> buildUrl(String endpoint) async {
    String baseUrl = await getUrl();
    final path = baseUrl + endpoint;
    return Uri.parse(path);
  }

  static setToken(String token) async {
    await storage.write(key: "token", value: token);
  }

  static Future<String?> getToken() async {
    return await storage.read(key: "token");
  }

  static deleteToken() async {
    await storage.delete(key: "token");
  }

  static setUserId(String userId) async {
    await storage.write(key: "userId", value: userId);
  }

  static Future<String?> getUserId() async {
    return await storage.read(key: "userId");
  }

  static deleteUserId() async {
    await storage.delete(key: "userId");
  }
}
