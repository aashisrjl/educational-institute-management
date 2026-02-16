# Saral Pathshala

**Saral Pathshala** is a user-friendly platform designed for students to easily register and apply for exams, take online exams, prepare for upcoming tests, and view their results in one place.

## Features
- **User Registration**: Create an account to access all the platform's features.
- **Exam Application**: Apply for upcoming exams with just a few clicks.
-  **Online Exams**: Participate in exams from the comfort of your home.
-  **Mock Test**: Access materials to help you prepare for exams.
-  **View Results**: Instantly view your exam results once they are published.
- **Security with reCAPTCHA**: Secure user verification using Google’s reCAPTCHA.

## Getting Started

### Prerequisites
-   [Flutter](https://flutter.dev/) installed on your local machine.
-   Google reCAPTCHA keys for user verification.
-   Dart 3.4.1 (or compatible version).


To get started with this project, follow these steps:
1. **Clone the Repository**
   ```bash 
   git clone https://gitlab.com/sawin0/sikai.git
   cd sikai
   ```
2.  **Install Dependencies**
    Make sure you have Flutter installed. Run the following command to install the dependencies:
    ```bash 
    flutter pub get
    ```
3.  **Set up the environment variables in a `.env` file:**
    ```bash 
    cp .env.example .env
    ```
    Fill in your Google reCAPTCHA site key and the frondend url in the `.env` file.
4. **Generate environment variable files using the `envied` package:**
   ```bash 
   flutter pub run build_runner build
   ```
5. **Run the App**
   You can run the app on an emulator or a physical device:
   ```bash 
   flutter run
   ```

### Troubleshooting

-   **Kotlin Issues**: Ensure that the Kotlin version in the `build.gradle` file is compatible with your Flutter version.
-   **Gradle Sync Errors**: Clear the Flutter cache and re-install dependencies:
    ```bash 
    flutter clean
    flutter pub get
    ```

✨ **Happy Coding!** ✨

🚀 Keep building, stay curious, and let’s create amazing things together! 💻🌟

👨‍💻👩‍💻 Feel free to reach out or contribute to make Saral Shikshay even better.  
Cheers! 😄

