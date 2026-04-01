FROM instrumentisto/flutter:latest

RUN sdkmanager "platform-tools" "platforms;android-33" "build-tools;33.0.0" \
    && yes | sdkmanager --licenses

WORKDIR /app

COPY . /app

RUN flutter pub get

RUN flutter build apk --release
