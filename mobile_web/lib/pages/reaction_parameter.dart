import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:namer_app/models/actions_models.dart';
import 'package:namer_app/models/reactions_models.dart';
import 'package:namer_app/pages/create_area.dart';
import 'package:namer_app/pages/profile.dart';
import 'package:namer_app/models/profile_models.dart';
import 'package:namer_app/widgets/custom_button.dart';
import 'package:namer_app/widgets/custom_parameter.dart';

class ReactionParameters {
  Map<String, dynamic> params;
  TextEditingController parameterController;
  Map<String, dynamic>? values;

  ReactionParameters({
    required this.params,
    required this.parameterController,
    this.values,
  });
}

class ReactionParameterPage extends StatefulWidget {
  final ReactionsModel reaction;
  final ActionsModel action;
  final String serviceId;
  Map<dynamic, dynamic> actionsParam;
  ReactionParameterPage(
      this.action, this.serviceId, this.reaction, this.actionsParam,
      {super.key});

  @override
  State<ReactionParameterPage> createState() => _ReactionParameterPageState();
}

class _ReactionParameterPageState extends State<ReactionParameterPage> {
  String profilePicture = "";
  ReactionsModel? selectedReaction;
  List<ReactionParameters> reactionsParam = [];
  final parameterKey = GlobalKey<FormState>();

  @override
  void initState() {
    super.initState();
    _getProfilePicture();
    if (widget.reaction.param.isNotEmpty) {
      for (int i = 0; i != widget.reaction.param.length; i++) {
        ReactionParameters temp = ReactionParameters(
            params: widget.reaction.param[i],
            parameterController: TextEditingController());
        reactionsParam.add(temp);
      }
    }
  }

  void _getProfilePicture() async {
    UserModel userInfo = await UserModel.getUserInformations();
    setState(() {
      profilePicture = userInfo.picture;
    });
  }

  Map<String, dynamic> concatParameters(
      List<ReactionParameters> reactionParam) {
    Map<String, dynamic> allParams = {};
    if (reactionParam.isEmpty) return allParams;

    for (ReactionParameters param in reactionParam) {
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
          for (int i = 0; i != reactionsParam.length; i++)
            ParameterInput(
              controller: reactionsParam[i].parameterController,
              parameters: reactionsParam[i].params,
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
            if (reactionsParam.isEmpty ||
                parameterKey.currentState!.validate()) {
              for (var param in reactionsParam) {
                param.values = {
                  param.params['name']: (param.params['type'] == 'int')
                      ? int.parse(param.parameterController.text)
                      : param.parameterController.text,
                };
              }
              Navigator.push(
                context,
                MaterialPageRoute(
                    builder: (context) => CreateAreaPage(
                        widget.action,
                        widget.reaction,
                        widget.actionsParam,
                        concatParameters(reactionsParam))),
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
          child: Text('Reaction',
              style: TextStyle(
                color: Colors.black,
                fontSize: 16,
                fontWeight: FontWeight.w500,
              ))),
      Container(
          width: double.infinity,
          padding: const EdgeInsets.all(15.0),
          child: _reactionContainer(context))
    ]));
  }

  Padding _reactionContainer(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(15.0),
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: Colors.grey.shade400,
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
                      widget.reaction.name,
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
                      widget.reaction.description,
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
        'Reaction',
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
