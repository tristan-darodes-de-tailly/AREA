import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:namer_app/pages/login.dart';
import '../widgets/custom_button.dart';
import '../widgets/custom_input.dart';
import '../providers/auth_provider.dart';

class CreateAccountPage extends StatefulWidget {
  @override
  CreateAccountPageState createState() =>
      CreateAccountPageState();
}

class CreateAccountPageState extends State<CreateAccountPage> {
  final emailController = TextEditingController();
  final usernameController = TextEditingController();
  final passwordController = TextEditingController();
  final firstnameController = TextEditingController();
  final lastnameController = TextEditingController();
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
              IconButton(
                icon: Icon(Icons.login, color: Colors.black),
                onPressed: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(builder: (context) => LoginPage()),
                  );
                },
              ),
              SizedBox(height: 32),
              Text(
                'Create Account',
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
                    LoginInputText(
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
                    ),
                    SizedBox(height: 16),
                    LoginInputText(
                      controller: usernameController,
                      labelText: 'Username',
                      icon: Icons.person,
                      keyboardType: TextInputType.name,
                      borderWidth: 5.0,
                      validator: (value) {
                        if (value == null || value.isEmpty) {
                          return 'Please, submit your username';
                        }
                        return null;
                      },
                    ),
                    SizedBox(height: 16),
                    LoginInputText(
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
                    ),
                    SizedBox(height: 16),
                    LoginInputText(
                      controller: firstnameController,
                      labelText: 'Firstname',
                      icon: Icons.person,
                      keyboardType: TextInputType.name,
                      borderWidth: 5.0,
                      validator: (value) {
                        if (value == null || value.isEmpty) {
                          return 'Please, submit your Firstname';
                        }
                        return null;
                      },
                    ),
                    SizedBox(height: 16),
                    LoginInputText(
                      controller: lastnameController,
                      labelText: 'LastName',
                      icon: Icons.person,
                      keyboardType: TextInputType.name,
                      borderWidth: 5.0,
                      validator: (value) {
                        if (value == null || value.isEmpty) {
                          return 'Please, submit your Lastname';
                        }
                        return null;
                      },
                    ),
                    SizedBox(height: 16),
                    LoginSubmitFormButton(
                      icon: null,
                      label: 'Create Account',
                      backgroundColor: Colors.grey.shade400,
                      onPressed: () async {
                        if (formKey.currentState!.validate()) {
                          try {
                            await context.read<AuthProvider>().createAccount(
                                  emailController.text,
                                  usernameController.text,
                                  passwordController.text,
                                  firstnameController.text,
                                  lastnameController.text,
                                );
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                  builder: (context) => LoginPage()),
                            );
                          } catch (error) {
                            ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(content: Text(error.toString())),
                            );
                          }
                        }
                      },
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  void dispose() {
    usernameController.dispose();
    emailController.dispose();
    passwordController.dispose();
    super.dispose();
  }
}
