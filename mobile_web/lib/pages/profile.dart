import 'package:flutter_svg/flutter_svg.dart';
import 'package:namer_app/models/profile_models.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import 'package:flutter/material.dart';
import 'login.dart';

class ProfilePage extends StatefulWidget {
  @override
  ProfilePageState createState() => ProfilePageState();
}

class ProfilePageState extends State<ProfilePage> {
  ProfileModel profileData = ProfileModel(
      id: "",
      email: "",
      username: "",
      firstname: "",
      lastname: "",
      picture: "",
      phone: "");
  bool isEditing = false;
  bool isEditingPassword = false;

  TextEditingController emailController = TextEditingController();
  TextEditingController usernameController = TextEditingController();
  TextEditingController firstnameController = TextEditingController();
  TextEditingController lastnameController = TextEditingController();
  TextEditingController phoneController = TextEditingController();
  TextEditingController passwordController = TextEditingController();

  @override
  void initState() {
    super.initState();
    loadProfileInformations();
  }

  void loadProfileInformations() async {
    try {
      ProfileModel loadedProfile = await ProfileModel.getProfileInformations();
      setState(() {
        profileData = loadedProfile;
        emailController.text = profileData.email;
        usernameController.text = profileData.username;
        firstnameController.text = profileData.firstname;
        lastnameController.text = profileData.lastname;
        phoneController.text = profileData.phone;
      });
    } catch (error) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Error loading profile informations')),
      );
    }
  }

  Future<void> saveProfileChanges() async {
    try {
      await ProfileModel.updateProfile(
        id: profileData.id,
        email: emailController.text,
        username: usernameController.text,
        firstname: firstnameController.text,
        lastname: lastnameController.text,
        phone: phoneController.text,
      );
      setState(() {
        profileData.email = emailController.text;
        profileData.username = usernameController.text;
        profileData.firstname = firstnameController.text;
        profileData.lastname = lastnameController.text;
        profileData.phone = phoneController.text;
        isEditing = false;
      });
    } catch (error) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Error updating profile informations: $error')),
      );
    }
  }

  Future<void> savePasswordChanges() async {
    try {
      await ProfileModel.updatePassword(
        id: profileData.id,
        password: passwordController.text,
      );
      setState(() {
        isEditingPassword = false;
        passwordController.clear();
      });
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Password updated succesfully'), backgroundColor: Colors.green,),
      );
    } catch (error) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Error updating password: $error')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: appBar(context),
      backgroundColor: Colors.grey.shade400,
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Card(
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          elevation: 4.0,
          child: Padding(
            padding: const EdgeInsets.all(16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                CircleAvatar(
                  radius: 40,
                  backgroundImage: profileData.picture.isNotEmpty
                      ? NetworkImage(profileData.picture)
                      : null,
                  child: profileData.picture.isEmpty
                      ? SvgPicture.asset('assets/icons/default_profile.svg')
                      : null,
                ),
                SizedBox(height: 20),
                buildProfileField("Email", emailController, isEditing),
                buildProfileField("Username", usernameController, isEditing),
                buildProfileField("First Name", firstnameController, isEditing),
                buildProfileField("Last Name", lastnameController, isEditing),
                buildProfileField("Phone", phoneController, isEditing),
                SizedBox(height: 20),
                isEditing
                    ? ElevatedButton(
                        onPressed: saveProfileChanges,
                        child:
                            Text("Save", style: TextStyle(color: Colors.black)),
                      )
                    : ElevatedButton(
                        onPressed: () => setState(() => isEditing = true),
                        child: Text(
                          "Edit",
                          style: TextStyle(
                            color: Colors.black,
                          ),
                        ),
                      ),
                      SizedBox(height: 20),
                if (isEditingPassword)
                  buildProfileField("New Password", passwordController, true),
                ElevatedButton(
                  onPressed: () {
                    setState(() {
                      isEditingPassword = !isEditingPassword;
                    });
                  },
                  child: Text(isEditingPassword ? "Cancel Password Change" : "Change Password", style: TextStyle(color: Colors.black),),
                ),
                if (isEditingPassword)
                  ElevatedButton(
                    onPressed: savePasswordChanges,
                    child: Text("Save Password", style: TextStyle(color: Colors.black)),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget buildProfileField(
      String label, TextEditingController controller, bool isEditable) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8.0),
      child: TextField(
        controller: controller,
        readOnly: !isEditable,
        decoration: InputDecoration(
          labelText: label,
          border: OutlineInputBorder(),
          enabledBorder: OutlineInputBorder(
              borderSide: BorderSide(color: Colors.grey.shade400)),
          focusedBorder:
              OutlineInputBorder(borderSide: BorderSide(color: Colors.black)),
        ),
      ),
    );
  }

  AppBar appBar(BuildContext context) {
    return AppBar(
      title: Text('Profile'),
      actions: [
        IconButton(
          icon: Icon(Icons.logout),
          onPressed: () async {
            await context.read<AuthProvider>().logout();
            Navigator.pushReplacement(
              context,
              MaterialPageRoute(builder: (context) => LoginPage()),
            );
          },
        ),
      ],
    );
  }
}
