import 'package:flutter/material.dart';
import 'package:hexcolor/hexcolor.dart';
import 'package:namer_app/pages/home.dart';
import 'package:namer_app/services/network_handler/network_handler.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../widgets/custom_button.dart';
import '../widgets/custom_input.dart';
import 'create_account.dart';
import '../widgets/my_flutter_app_icons.dart';

class LoginPage extends StatefulWidget {
  @override
  LoginPageState createState() => LoginPageState();
}

class LoginPageState extends State<LoginPage> {
  final emailController = TextEditingController();
  final passwordController = TextEditingController();
  final urlController = TextEditingController();
  final formKey = GlobalKey<FormState>();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                '{ Area }',
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                ),
              ),
              SizedBox(height: 32),
              Form(
                key: formKey,
                child: Column(
                  children: [
                    _emailInput(),
                    SizedBox(height: 16),
                    _passwordInput(),
                    SizedBox(height: 24),
                    _loginButton(context),
                    SizedBox(height: 8),
                    _signUp(context),
                    SizedBox(height: 8),
                    _orDivider(),
                    _googleSignIn(context),
                    _discordSignIn(context),
                    _spotifySignIn(context),
                    _microsoftSignIn(context),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _showUrlDialog(context),
        child: Icon(Icons.settings, color: Colors.white),
        backgroundColor: Colors.black45,
      ),
    );
  }

  void _showUrlDialog(BuildContext context) {
    urlController.text = "http://10.0.2.2:8080";
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          title: Text('Enter URL'),
          content: TextField(
            controller: urlController,
            decoration: InputDecoration(labelText: "URL"),
          ),
          actions: [
            TextButton(
              child: Text('Submit'),
              onPressed: () {
                NetworkHandler.setUrl(urlController.text);
                Navigator.of(context).pop();
              },
            ),
            TextButton(
              child: Text('Cancel'),
              onPressed: () {
                Navigator.of(context).pop();
              },
            ),
          ],
        );
      },
    );
  }

  SizedBox _orDivider() {
    return SizedBox(
      width: 400,
      child: Row(
        children: <Widget>[
          const Expanded(child: Divider(color: Colors.grey, indent: null)),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 15),
            child: Text(
              "or ",
              style: TextStyle(color: Colors.grey),
            ),
          ),
          const Expanded(child: Divider(color: Colors.grey, endIndent: null)),
        ],
      ),
    );
  }

  LoginSubmitFormButton _loginButton(BuildContext context) {
    return LoginSubmitFormButton(
      icon: null,
      label: 'Log In',
      backgroundColor: Colors.grey.shade400,
      onPressed: () async {
        if (formKey.currentState!.validate()) {
          try {
            await context.read<AuthProvider>().login(
                  emailController.text,
                  passwordController.text,
                );
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => HomePage()),
            );
          } catch (error) {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                backgroundColor: Colors.red,
                content: Text(error.toString())),
            );
          }
        }
      },
    );
  }

  LoginInputText _passwordInput() {
    return LoginInputText(
      controller: passwordController,
      labelText: 'Password',
      icon: Icons.lock,
      obscureText: true,
      borderWidth: 5.0,
      validator: (value) {
        if (value == null || value.isEmpty) {
          return 'Please, submit your password';
        }
        return null;
      },
    );
  }

  LoginInputText _emailInput() {
    return LoginInputText(
      controller: emailController,
      labelText: 'Email',
      icon: Icons.email,
      keyboardType: TextInputType.emailAddress,
      borderWidth: 5.0,
      validator: (value) {
        if (value == null || value.isEmpty) {
          return 'Please, submit your email';
        }
        return null;
      },
    );
  }

  LoginSubmitFormButton _googleSignIn(BuildContext context) {
    return LoginSubmitFormButton(
        icon: MyFlutterApp.google,
        label: 'Google Sign In',
        backgroundColor: Colors.white,
        borderColor: HexColor("#174EA6"),
        onPressed: () async {
          try {
            await context.read<AuthProvider>().googleLogin(1, "/accounts/login/google", context, "explore");
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => HomePage()),
            );
          } catch (error) {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                backgroundColor: Colors.red,
                content: Text(error.toString())),
            );
          }
        });
  }

  LoginSubmitFormButton _discordSignIn(BuildContext context) {
    return LoginSubmitFormButton(
        icon: Icons.discord,
        label: 'Discord Sign In',
        backgroundColor: HexColor("#7289da"),
        onPressed: () async {
          try {
            await context.read<AuthProvider>().discordLogin(1, "/accounts/login/discord", context, "explore");
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => HomePage()),
            );
          } catch (error) {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                backgroundColor: Colors.red,
                content: Text(error.toString())),
            );
          }
        });
  }

  LoginSubmitFormButton _spotifySignIn(BuildContext context) {
    return LoginSubmitFormButton(
        icon: MyFlutterApp.spotify,
        label: 'Spotify Sign In',
        backgroundColor: HexColor("#1DB954"),
        onPressed: () async {
          try {
            await context.read<AuthProvider>().spotifyLogin(1, "/accounts/login/spotify", context, "explore");
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => HomePage()),
            );
          } catch (error) {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                backgroundColor: Colors.red,
                content: Text(error.toString())),
            );
          }
        });
  }

  LoginSubmitFormButton _microsoftSignIn(BuildContext context) {
    return LoginSubmitFormButton(
        icon: MyFlutterApp.microsoft,
        label: 'Microsoft Sign In',
        backgroundColor: HexColor("#737373"),
        onPressed: () async {
          try {
            await context.read<AuthProvider>().microsoftLogin(1, "/accounts/login/microsoft", context, "explore");
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => HomePage()),
            );
          } catch (error) {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                backgroundColor: Colors.red,
                content: Text(error.toString())),
            );
          }
        });
  }

  Row _signUp(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Text(
          'new to Area? ',
          style: TextStyle(
            color: Colors.black,
          ),
        ),
        GestureDetector(
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => CreateAccountPage()),
            );
          },
          child: Text(
            'sign up here',
            style: TextStyle(
              color: Colors.black,
              decoration: TextDecoration.underline,
              fontWeight: FontWeight.bold,
            ),
          ),
        ),
      ],
    );
  }

  @override
  void dispose() {
    emailController.dispose(); // Clean the resource with dispose
    passwordController.dispose(); // Clean the resource with dispose
    super.dispose(); // Make sure that dispose in the parent class is called.
  }
}
