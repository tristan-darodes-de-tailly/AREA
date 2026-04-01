import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:namer_app/models/actions_models.dart';
import 'package:namer_app/models/connection_models.dart';
import 'package:namer_app/models/reactions_models.dart';
import 'package:namer_app/models/services_models.dart';
import 'package:namer_app/pages/reactions.dart';
import 'package:namer_app/pages/profile.dart';
import 'package:namer_app/models/profile_models.dart';
import 'package:namer_app/widgets/custom_button.dart';
import 'package:hexcolor/hexcolor.dart';
import 'package:namer_app/widgets/custom_parameter.dart';

class ActionParameters {
  Map<String, dynamic> params;
  TextEditingController parameterController;
  Map<String, dynamic>? values;

  ActionParameters({
    required this.params,
    required this.parameterController,
    this.values,
  });
}

class ActionParameterPage extends StatefulWidget {
  final ActionsModel action;
  final ConnectionsModel service;
  ActionParameterPage(this.action, this.service, {super.key});

  @override
  State<ActionParameterPage> createState() => _ActionParameterPageState();
}

class _ActionParameterPageState extends State<ActionParameterPage> {
  String profilePicture = "";
  ReactionsModel? selectedReaction;
  List<ActionParameters> actionsParam = [];
  final parameterKey = GlobalKey<FormState>();


  @override
  void initState() {
    super.initState();
    _getProfilePicture();
    if (widget.action.param.isNotEmpty) {
      for (int i = 0; i != widget.action.param.length; i++) {
        ActionParameters temp = ActionParameters(
          params: widget.action.param[i],
          parameterController: TextEditingController());
        actionsParam.add(temp);
      }
    }
  }

  void _getProfilePicture() async {
    UserModel userInfo = await UserModel.getUserInformations();
    setState(() {
      profilePicture = userInfo.picture;
    });
  }

Map<String, dynamic> concatParameters(List<ActionParameters> actionParam) {
  Map<String, dynamic> allParams = {};
  if (actionParam.isEmpty) return allParams;

  for (ActionParameters param in actionParam) {
    if (param.values != null && param.values!.isNotEmpty) {
      allParams.addEntries(param.values!.entries);
    }
  }
  return allParams;
}

  @override
  Widget build(BuildContext context) {
    return Scaffold(
        appBar: appBar(),
        backgroundColor: Colors.white,
        body: SingleChildScrollView(
            child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            _action(context),
            _parametersInput(context),
            _validateParameter(context),
          ],
        )));
  }

  Form _parametersInput(BuildContext context) {
    return Form(
      key: parameterKey,
      child: Column(children: [
        for (int i = 0; i != actionsParam.length; i++)
          ParameterInput(
            controller: actionsParam[i].parameterController,
            parameters: actionsParam[i].params,
            validator: (value) {
              if (value == null || value.isEmpty) {
                return 'Please, submit your parameters';
              }
              return null;
            },
          ),
      ]));
  }

  Container _validateParameter(BuildContext context) {
    return Container(
      margin: EdgeInsets.only(top: 20),
      child: LoginSubmitFormButton(
          icon: null,
          label: 'validate',
          backgroundColor: Colors.grey.shade300,
          onPressed: () async {
            if (actionsParam.isEmpty || parameterKey.currentState!.validate()) {
              for (var param in actionsParam) {
                param.values = {
                  param.params['name']: (param.params['type'] == 'int')
                      ? int.parse(param.parameterController.text)
                      : param.parameterController.text,
                };
              }
              Navigator.push(
                context,
                MaterialPageRoute(
                    builder: (context) => ReactionsPage(widget.action,
                        widget.service, concatParameters(actionsParam))),
              );
            }
          }),
    );
  }

  SingleChildScrollView _action(BuildContext context) {
    return SingleChildScrollView(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Padding(
          padding: const EdgeInsets.only(left: 20),
          child: Text('Action',
              style: TextStyle(
                color: Colors.black,
                fontSize: 16,
                fontWeight: FontWeight.w500,
              ))),
      Container(
          width: double.infinity,
          padding: const EdgeInsets.all(15.0),
          child: _actionContainer(context))
    ]));
  }

  Padding _actionContainer(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(15.0),
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: HexColor(widget.service.serviceClr),
        ),
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: 25.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 25.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      widget.action.name,
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: 16.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
                    ),
                    SizedBox(height: 25),
                    Text(
                      widget.action.descr,
                      textAlign: TextAlign.start,
                      style: TextStyle(
                        fontSize: 12.0,
                        color: Colors.white,
                      ),
                      overflow: TextOverflow.ellipsis,
                      maxLines: 2,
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

  AppBar appBar() {
    return AppBar(
      title: Text(
        'Action',
        style: TextStyle(
          color: Colors.black,
          fontSize: 16,
          fontWeight: FontWeight.bold,
        ),
      ),
      backgroundColor: Colors.white,
      elevation: 0.0,
      centerTitle: true,
      actions: [
        GestureDetector(
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => ProfilePage()),
            );
          },
          child: Container(
            margin: EdgeInsets.all(10),
            alignment: Alignment.center,
            width: 37,
            height: 37,
            decoration: BoxDecoration(
              color: Colors.grey,
              borderRadius: BorderRadius.circular(10),
            ),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(10),
              child: profilePicture != ""
                  ? Image.network(
                      profilePicture,
                      height: 37,
                      width: 37,
                      fit: BoxFit.cover,
                    )
                  : SvgPicture.asset(
                      'assets/icons/default_profile.svg',
                      height: 37,
                      width: 37,
                    ),
            ),
          ),
        ),
      ],
    );
  }
}
