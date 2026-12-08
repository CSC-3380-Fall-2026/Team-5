# Time Capsule App: Team 5
Team 5's worlds longest README

## Members

- **Project Manager:** Liem Tran (ltran20LSU)
- **Communications Lead:** Reese Foret (reeseforet)
- **Git Master:** Ellie Bendich (ellieb44)
- **Design Lead:** Mikayla Ashley (mashl11)
- **Quality Assurance Tester:** Alana Rattanaxay (alanar12240)

## About Our Software

Time Capsule is a mobile application that allows users to preserve memories by creating digital time capsules that can be shared with friends and opened at a future date.

Users can create an account, log in, create a time capsule, select an unlock date, and invite other registered users to join. Members of a capsule can contribute written messages and photos while the capsule is locked. The contents remain hidden until the selected unlock date, when members can revisit their shared memories.

The application also includes a searchable friends directory, friend requests, direct messaging, in-app notifications. After a capsule is unlocked, users will be able to view their memories on a memory map and add photos to the provided video templates for viewing. Notifications alert users when they are added to a capsule or when another member contributes a memory, without revealing locked content.

Time Capsule uses a full-stack architecture consisting of:

- **Frontend:** React Native with TypeScript for the Android mobile application.
- **Backend:** Node.js with Express to handle API requests, user authentication, and application functionality.
- **Database:** MySQL to store user accounts, capsules, group memberships, memories, messages, friend requests, and notifications.

The frontend communicates with the backend through HTTP API requests, while the backend uses MySQL for persistent data storage.

The application can be built and run from source code using Android Studio. This README provides detailed instructions for running the project using either an Android Studio emulator or a physical Android phone connected to a Windows computer through USB.

## Platforms Tested On

- Android (Android Studio Emulator)
- Windows (Development Environment)

## Important Links

- **GitHub Repository:** https://github.com/CSC-3380-Fall-2026/Team-5
- **kanban Board:** https://docs.google.com/spreadsheets/d/1v80CYwCRHeV64cdP_TU2b5oAUFArYgjBOPEQhBGOrk0/edit?gid=1331035372#gid=1331035372
- **Designs:** [Insert Design Link]
- **Style Guide(s):** [Insert Style Guide Link]

## How to Run Dev and Test Environment


### Dependencies

The following software is required to build, run, and test the Time Capsule application on Windows. All required development tools have free or community editions available.

| Dependency | Version | Purpose |
|------------|---------|---------|
| Windows | Windows 10 or 11 (64-bit) | Operating system used for development and testing |
| Node.js | 24.x | Runs the Express backend and React Native development tools |
| npm | 11.x | Installs frontend and backend dependencies |
| React Native | 0.87.1 | Framework used to build the Android application |
| React | 19.2.3 | Frontend user interface library |
| TypeScript | Version specified in frontend package.json | Programming language used for the React Native frontend |
| Express | Version specified in backend package.json | Backend framework for API routes and authentication |
| MySQL Server | 9.6 | Stores users, capsules, memories, friend requests, direct messages, and notifications |
| MySQL Workbench | Compatible with installed MySQL Server | Used to manage and inspect the database |
| Android Studio | Current stable version compatible with the project | Provides Android SDK tools, emulator, and Android build environment |
| Android SDK | Installed through Android Studio | Required to compile and run the Android application |
| Android SDK Platform-Tools | Installed through Android Studio | Provides ADB for connecting Android devices and emulators |
| Java Development Kit (JDK) | 17 | Java environment required for Android builds |
| Git | 2.x | Clones the repository and manages version control |
| Visual Studio Code | Current stable version | Code editor used for frontend and backend development |

The React Native frontend and Express backend have separate package.json files. Running npm install in each directory installs the JavaScript dependencies defined by the project.

A physical Android phone is optional. The application can run on either an Android Studio emulator or a compatible Android device connected through USB.

The backend and MySQL database must be running for features requiring saved user data, including authentication, capsule creation, memory uploads, direct messages, and notifications.

### Downloading Dependencies

Before running the Time Capsule application, you must install several programs on your Windows computer. These programs are needed to run the application's backend, store information in its database, and build the Android application.

All required programs have free versions available. You do not need to purchase any software.

**Important:** Complete the following installation steps in order. Do not skip any programs, even if you plan to test the application on a physical Android phone instead of an emulator.

1. **Install Node.js and npm**

   Node.js allows your computer to run the application's backend server. npm is included with Node.js and is used to download the libraries required by the application.

   - Open a web browser, such as Google Chrome.
   - Visit https://nodejs.org/en/download.
   - Select the Node.js 24.x version for Windows.
   - Download the Windows installer (.msi file).
   - Open the downloaded installer.
   - Click **Next** and accept the license agreement.
   - Keep the default installation location and settings.
   - Continue clicking **Next**, then click **Install**.
   - When the installation finishes, click **Finish**.

   To confirm Node.js installed correctly:

   - Open the Windows Start menu.
   - Search for **PowerShell** and open it.
   - Type the following command and press Enter:

   ```powershell
   node -v
   ```

   This should display the installed Node.js version, beginning with `v24`.

   Next, type:

   ```powershell
   npm -v
   ```

   This should display an npm version number.

   If both commands display version numbers, Node.js and npm are installed successfully.

   If you see an error saying a command is not recognized, close PowerShell, reopen it, and try again.


   **Troubleshooting: PowerShell Script Execution Error**

   When using npm in PowerShell, you may receive an error stating that `npm.ps1` cannot be loaded because running scripts is disabled on your system.

   If this happens, enter the following command in the PowerShell terminal:
   - Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

   If PowerShell asks for confirmation, review the prompt and approve the change if you trust the scripts being used.

   This temporarily changes the script execution policy for the current PowerShell session, allowing npm commands to run.

   After entering the command, try running:
   - npm -v

   If a version number appears, npm is working correctly.

   **Important:** This setting only applies to the current PowerShell session. It does not permanently change your computer's execution policy. You may need to repeat it when opening a new PowerShell terminal.

   Only use this workaround if you encounter the script execution error. An alternative is to run `npm.cmd` instead of `npm`, which does not require changing PowerShell's execution policy.


2. **Install MySQL Server**

   MySQL is the database used by Time Capsule. It stores account information, passwords (as secure hashes), capsules, memories, friend requests, direct messages, and notifications.

   Without MySQL running, the application will not be able to save or retrieve this information.

   - Open https://dev.mysql.com/downloads/mysql/.
   - Download a Windows-compatible MySQL Server installer.
   - Open the installer and follow the installation instructions.
   - Use the default installation location unless you have a reason to change it.
   - When prompted to configure the server, use port `3306`.
   - If asked for an authentication method, use the recommended default.
   - When prompted to create a password for the `root` database account, enter a password you will remember.

   **Important:** Save this password somewhere secure. You will need it when connecting Time Capsule to the database.

   - If asked to configure MySQL as a Windows Service, enable that option.
   - Leave the option to start MySQL automatically enabled if available.
   - Complete the setup and allow the configuration process to finish.

   MySQL Server must be installed and running whenever you use the Time Capsule backend.

3. **Install MySQL Workbench**

   MySQL Workbench is a visual application that lets you connect to the database, view tables, and check whether information is being saved correctly.

   - Open https://dev.mysql.com/downloads/workbench/.
   - Download the Windows version of MySQL Workbench.
   - Open the installer and follow the instructions.
   - Once installed, open **MySQL Workbench** from the Windows Start menu.

   To connect to your MySQL Server:

   - On the MySQL Workbench home screen, find **MySQL Connections**.
   - Click the **+** symbol to create a new connection.
   - Enter `Time Capsule Local` as the Connection Name.
   - Set the connection method to **mysql**.
   - Set **Hostname** to `127.0.0.1`.
   - Set **Port** to `3306`.
   - Set **Username** to `root`.
   - Click **Test Connection**.
   - Enter the MySQL password you created in Step 2.
   - If the connection succeeds, click **OK** to save it.

   You should now see a connection named `Time Capsule Local`.

   Double-click this connection to open the database editor.

   **Note:** You do not need to manually create the application's tables yet. That will be covered in the project setup instructions.

4. **Install Android Studio**

   Android Studio provides the tools needed to build and run the Time Capsule Android application.

   It also includes an Android emulator, which allows you to run a simulated Android phone on your computer if you do not have a physical Android device.

   - Open https://developer.android.com/studio.
   - Click **Download Android Studio**.
   - Accept the terms and download the Windows installer.
   - Open the downloaded file.
   - Follow the installation wizard.
   - Keep the default installation location and recommended components.
   - When the installation finishes, launch Android Studio.
   - If asked whether to import previous settings, select the option for a new installation.
   - Complete the Android Studio Setup Wizard.
   - Choose the **Standard** installation type when available.
   - Allow Android Studio to download and install the required SDK components.

   Android Studio may need to download additional files during its first launch. Make sure your computer remains connected to the internet.

   Once setup is complete, confirm that the Android SDK tools are installed:

   - Open Android Studio.
   - On the welcome screen, click **More Actions**, then **SDK Manager**. If a project is open, you can also find SDK Manager through the Android Studio settings.
   - Select the **SDK Platforms** tab.
   - Confirm that an Android platform compatible with the project's configuration is installed.
   - Select the **SDK Tools** tab.
   - Verify that the following tools are installed:
     - Android SDK Build-Tools
     - Android SDK Platform-Tools
     - Android SDK Command-line Tools
     - Android Emulator
   - If any are missing, check their boxes and click **Apply** to install them.

   Near the top of SDK Manager, locate the **Android SDK Location**.

   On most Windows computers, this location looks similar to:

   ```text
   C:\Users\<YourWindowsUsername>\AppData\Local\Android\Sdk
   ```

   The portion labeled `<YourWindowsUsername>` represents your own Windows account folder.

   Remember where this folder is located because it contains important Android development tools.

   **Note:** You do not need to create an emulator yet. We will explain how to do that later in the setup instructions.

5. **Install Java Development Kit (JDK)**

   Java is required to build the Android application using Gradle, the build system used by Android projects.

   - Open https://adoptium.net/.
   - Find the Eclipse Temurin downloads.
   - Select JDK version 17 for Windows x64.
   - Download the Windows installer.
   - Open the installer.
   - Follow the installation wizard.
   - If an option to set the `JAVA_HOME` environment variable is available, enable it.
   - Complete the installation.

   To verify Java is installed:

   Open PowerShell. and Enter:
   - java -version

   This command should display information about the installed Java version.

   Next, Enter:
   - echo $env:JAVA_HOME

   This should display the folder where your Java installation is located. If folder is located move to step 6.

   If `JAVA_HOME` is blank, you may need to configure it manually through Windows Environment Variables.

   To do this:

   - Open the Windows Start menu.
   - Search for **Edit the system environment variables**.
   - Open it and click **Environment Variables**.
   - Under **User variables**, click **New**.
   - Enter `JAVA_HOME` as the variable name.
   - Enter the location of your installed JDK as the variable value.
   - Click **OK** to save the changes.
   - Close and reopen PowerShell.

   Run the verification commands again to confirm the environment variable is configured correctly.



**Troubleshooting: Configure Java and Android SDK Environment Variables**

If the Android application fails to build because Java or the Android SDK cannot be found, you may need to configure the environment variables manually.

Environment variables tell Windows where important development tools are installed.

The following commands configure Java and Android SDK paths for the current PowerShell terminal session.

1. Open Visual Studio Code.
2. Click **Terminal > New Terminal**.
3. Make sure the terminal is using PowerShell.
4. Copy and paste the following commands, one at a time:

```copy and paste below
$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT=$env:ANDROID_HOME
$env:Path="$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:Path"
```

These commands perform the following tasks:

- `JAVA_HOME` tells the Android build system where to find Java. This example uses the Java Runtime included with Android Studio.
- `ANDROID_HOME` identifies the folder containing the Android SDK.
- `ANDROID_SDK_ROOT` provides the same Android SDK location for tools that still use this variable.
- `Path` tells PowerShell where to find Java, Android Debug Bridge (ADB), and the Android emulator.

**Important:** These paths assume Android Studio was installed in its default location. If Android Studio or the Android SDK was installed somewhere else, replace the paths with the correct installation locations.

After entering the commands, verify the configuration:

```copy and paste below
java -version
echo $env:JAVA_HOME
echo $env:ANDROID_HOME
adb version
```

Each command should display information rather than an error.

If Java or ADB is still not recognized, double-check the installation paths and confirm that the required SDK components are installed in Android Studio.

**Note:** These environment variable changes are temporary. They only apply to the PowerShell session in which the commands were entered.

If you open a new terminal or restart VS Code, you may need to enter them again.

Run these commands in the terminal you will use to build the Android application, before running `npm run android`.

6. **Install Git**

   Git is used to download the Time Capsule source code from GitHub.

   - Visit https://git-scm.com/downloads/win.
   - Download Git for Windows.
   - Open the downloaded installer.
   - Follow the installation instructions.
   - The recommended default settings are sufficient.
   - Complete the installation.

   To verify Git installed correctly:

   open powershell. Enter:
   - git --version

   If Git is installed, the command will display a version number.

   Git will be used in the next section to clone the project repository onto your computer.

7. **Install Visual Studio Code**

   Visual Studio Code (VS Code) is a free code editor used to open the Time Capsule project, edit its files, and run commands.

   - Visit https://code.visualstudio.com/.
   - Click **Download for Windows**.
   - Open the downloaded installer.
   - Accept the license agreement.
   - Keep the default installation options.
   - If available, enable the options to add VS Code to PATH and add **Open with Code** to the Windows Explorer context menu.
   - Complete the installation.
   - Open Visual Studio Code.

   The following extensions are recommended for working with the project:

   - **ESLint:** Helps identify errors and potential problems in JavaScript and TypeScript code.
   - **Prettier - Code formatter:** Helps format code consistently.
   - **React Native Tools:** Provides additional tools for developing and debugging React Native applications.

   To install an extension:

   - Open VS Code.
   - Click the **Extensions** icon in the left sidebar.
   - Type the extension's name into the search box.
   - Select the matching extension and click **Install**.
   - Repeat for each recommended extension.

   These extensions are helpful for development but are not required simply to run the application.

   VS Code includes a built-in terminal, so you can run commands without opening a separate PowerShell window.

   To open it:

   - Click **Terminal** in the top menu.
   - Select **New Terminal**.
   - A terminal panel should appear at the bottom of VS Code.
   - Make sure the terminal is using **PowerShell**.
8.  **Enable Auto Save in Visual Studio Code (Recommended)**

   Auto Save automatically saves changes made to project files, so you do not have to manually save every time you edit code or documentation.

   To enable Auto Save:

   - Open Visual Studio Code.
   - Click **File** in the top-left menu.
   - Click **Auto Save**.
   - Make sure a checkmark appears next to Auto Save.

   To configure how often files are saved:

   - Click **File > Preferences > Settings**.
   - Type `Auto Save` into the Settings search bar.
   - Find **Files: Auto Save** and select `afterDelay`.
   - Find **Files: Auto Save Delay** and enter `1000`.

   This setting automatically saves modified files approximately one second after you stop typing.

9. **Verify Android Debug Bridge (ADB)**

   Android Debug Bridge, usually called ADB, is a tool that allows your computer to communicate with Android phones and emulators.

   ADB is included with the Android SDK Platform-Tools installed in Step 4.

   To check whether ADB is available:

   Open PowerShell or the VS Code terminal. Enter:
   - adb version

   If ADB is configured correctly, the command will display its version information.

   If you receive an error saying `adb` is not recognized, Windows may not know where to find it.

   To fix this:

   - Open Android Studio's SDK Manager and locate the Android SDK installation folder.
   - Open that folder using Windows File Explorer.
   - Find the folder named `platform-tools`.
   - Copy the full path to this folder.

   The path will usually look similar to:
   "C:\Users\<YourWindowsUsername>\AppData\Local\Android\Sdk\platform-tools"

   - Open the Windows Start menu.
   - Search for **Edit environment variables for your account**.
   - Open the Environment Variables window.
   - Under **User variables**, select the variable named `Path`.
   - Click **Edit**, then **New**.
   - Paste the path to your `platform-tools` folder.
   - Click **OK** to save the changes.
   - Close and reopen PowerShell or VS Code.

   Run the command again: 
   - adb version
   

   If it displays version information, ADB is ready to use.

   Later in this README, ADB will be used to confirm that the emulator or physical Android phone is connected and to allow the mobile application to communicate with the backend server.

Once all eight steps are complete, your computer should have the software needed to begin setting up Time Capsule.

Continue to the Commands section below to clone the repository, install the project dependencies, configure the database, start the backend server, and run the Android application.

### Commands


#### 1. Clone the Repository

The first step is to download the Time Capsule project from GitHub onto your computer. This process is called "cloning" a repository.

A repository contains the project's source code, configuration files, and documentation. Cloning creates a local copy of those files on your computer.

**Step 1: Open Visual Studio Code**

1. Open the Windows Start menu.
2. Search for **Visual Studio Code** and open it.
3. At the top of VS Code, click **Terminal**.
4. Select **New Terminal**.
5. A terminal window should appear at the bottom of VS Code.
6. Make sure the terminal is using **PowerShell**. If it is not, click the dropdown arrow next to the plus (+) icon in the terminal panel and select PowerShell.

The terminal is where you will type commands to download and run the application.

**Step 2: Choose where to download the project**

The project can be downloaded into any folder where you have permission to save files. For simplicity, these instructions use a folder named `Projects` inside your Windows user directory.

In the VS Code terminal, enter:
- cd $HOME

This changes the terminal's current location to your Windows user folder.

Next, enter:
- mkdir Projects -Force

This creates a folder named `Projects` if one does not already exist.

Now enter:
- cd Projects

Your terminal is now inside the folder where the project will be downloaded.

**Step 3: Clone the GitHub repository**

Enter the following command:
- git clone https://github.com/CSC-3380-Fall-2026/Team-5.git

Press **Enter**.

Git will download the repository and create a new folder named `Team-5`.

You should see messages indicating that Git is cloning the repository, receiving objects, and resolving files.

Wait until the command finishes and the PowerShell prompt appears again.

**Step 4: Open the project folder**

Enter:
- cd Team-5

You are now inside the project's main folder.

Next, make sure you are using the `main` branch, which contains the final version intended for grading:
- git checkout main

To verify the current branch, enter:
- git branch --show-current

The expected output is:
main

**Step 5: Open the downloaded project in VS Code**

In the VS Code terminal, enter:
- code .

The period (`.`) tells VS Code to open the folder you are currently inside.

If VS Code asks whether you trust the authors of the files, select **Yes, I trust the authors**, provided you cloned the official Team 5 repository.

The project's files should now appear in the Explorer panel on the left side of VS Code.

If the `code .` command is not recognized, click **File > Open Folder** in VS Code and manually select the downloaded `Team-5` folder.

**Step 6: Verify the repository downloaded correctly**

In the Explorer panel, you should see the project's main folders and files, including:

- `backend` — Contains the Node.js server, database setup scripts, and API code.
- `frontend` — Contains the React Native Android application.
- `README.md` — Contains the setup and project documentation.

The React Native application is located inside:
"frontend/TimeCapsuleApp"

The Node.js backend is located inside:
"backend"

To verify the folders exist, enter:
- dir

PowerShell should display the files and folders in the repository.

**Important:** Keep the downloaded folder structure unchanged. The setup commands later in this README depend on the frontend and backend remaining in their original locations.

**Step 7: Continue to backend setup**

At this point, the project has been downloaded successfully, but it is not ready to run yet.

You must still install the project's dependencies, configure the MySQL database, and start the backend server before launching the Android application.

Continue to **2. Set Up the Backend** below.


#### 2. Set Up the Backend

The backend is the part of Time Capsule responsible for processing requests from the Android application and communicating with the MySQL database.

For example, when a user logs in, creates a capsule, or saves a memory, the Android application sends a request to the backend. The backend processes that request and stores or retrieves the appropriate information from MySQL.

The backend must be running before the Android application can successfully log in or access saved data.

**Step 1: Open the backend folder**

Make sure the Team 5 repository is open in Visual Studio Code.

1. At the top of VS Code, click **Terminal**.
2. Click **New Terminal**.
3. Make sure you are using PowerShell.
4. Make sure the terminal is in the main `Team-5` repository folder.

Enter:
- cd backend

Press Enter.

This moves the terminal into the `backend` folder, which contains the Node.js server and database configuration files.

**Step 2: Install the backend dependencies**

The backend uses several external JavaScript libraries, including Express for the server, MySQL2 for database connections, and JSON Web Tokens for authentication.

These libraries are listed in the backend's `package.json` file.

To install them, enter:
- Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
- npm install

Press Enter.

npm will download and install the required libraries into a folder named `node_modules`.

This may take a few moments depending on your internet connection.

When the command finishes, you should see the PowerShell prompt again.

To verify that the libraries were installed, look inside the backend folder in VS Code. A folder named `node_modules` should now exist.

Do not manually modify the contents of `node_modules`.

**Step 3: Create the backend environment file**

The backend needs configuration information so it knows how to connect to MySQL and authenticate users.

This information is stored in a file named `.env`.

The repository provides a template named `.env.example`, but you must create your own `.env` file using your local computer's database information.

In the PowerShell terminal, make sure you are still inside the `backend` folder.

Enter:
- Copy-Item .env.example .env

This creates a new file named `.env` using the example file as a starting point.

In the VS Code Explorer panel:

1. Expand the `backend` folder.
2. Find the newly created `.env` file.
3. Click it to open it.

Replace its database configuration values with the following:

``` copy below 
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=time_capsule_dev
ENABLE_DEV_PASSWORD_RESET=true
```

You must replace `YOUR_MYSQL_PASSWORD` with the actual password you created when installing MySQL Server.

The configuration fields mean:

- `DB_HOST`: The address of the computer running MySQL. `127.0.0.1` means the same computer running the backend.
- `DB_PORT`: The port MySQL uses for connections. The default is `3306`.
- `DB_USER`: The MySQL account used by the backend. These instructions use the local `root` account created during installation.
- `DB_PASSWORD`: The password for that MySQL account.
- `DB_NAME`: The name of the database used by Time Capsule.

The application also requires a `JWT_SECRET`, which is used to securely sign login tokens.

To generate a random secret, open a separate PowerShell terminal and enter:
- node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Copy the long string printed in the terminal.

Return to your `.env` file and add a new line at the bottom of the file:

```copy below
JWT_SECRET=PASTE_YOUR_GENERATED_SECRET_HERE
```

Replace `PASTE_YOUR_GENERATED_SECRET_HERE` with the random string you copied. String should still be in the terminal to recopy.

Do not add quotation marks around the secret.

Your completed `.env` file should include `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `JWT_SECRET`.

You may leave the optional settings from `.env.example` in place.

**Important:** The `.env` file contains private credentials. Never upload it to GitHub, commit it to the repository, or share your actual passwords and JWT secret.

**Step 4: Make sure MySQL Server is running**

Before creating the database, confirm that MySQL Server is running on your computer.

1. Open the Windows Start menu.
2. Search for **Services** and open it.
3. Scroll through the list of Windows services.
4. Find the MySQL service. Depending on your installation, it may be named `MySQL80`, `MySQL96`, or something similar.
5. Check the **Status** column.
6. If it says **Running**, MySQL is ready.
7. If the service is stopped, right-click it and select **Start**.

You can also confirm that MySQL is working by opening MySQL Workbench and connecting to the `Time Capsule Local` connection created earlier.

If Workbench connects successfully, your local MySQL server is available.

**Step 5: Initialize the Time Capsule database**

Time Capsule includes a setup script that creates its database and initial tables.

You do not need to manually create every table in MySQL Workbench.

Return to the VS Code terminal.

Make sure your terminal is inside the `backend` folder.

Enter:
- npm run setup

Press Enter.

This command performs two main tasks:

1. Runs the database initialization script, which reads `backend/db/schema.sql` and creates the `time_capsule_dev` database and its initial tables.
2. Runs the local setup script, which creates the backend storage directories and verifies the MySQL database connection.

During successful setup, the terminal should display messages similar to:

```text
Initializing Time Capsule database...
Database and tables initialized successfully.
Preparing local Time Capsule environment...
Storage ready: storage\uploads
Storage ready: storage\videos
Storage ready: storage\temp
Database connection successful.
Local setup completed successfully.
```

If you see these messages without errors, the initial database setup was successful.

If the command reports an access-denied error, double-check the `DB_USER` and `DB_PASSWORD` values in your `.env` file.

If it reports that it cannot connect to MySQL, confirm that MySQL Server is running and that the port is correct.

**Step 6: Verify the database in MySQL Workbench**

Open MySQL Workbench.

1. Double-click your `Time Capsule Local` connection.
2. On the left side, find the **Schemas** panel.
3. If you do not see `time_capsule_dev`, click the refresh icon in the Schemas panel.
4. Expand the `time_capsule_dev` database.
5. Expand **Tables**.

You should see tables such as:

- `app_users` — Stores registered user accounts.
- `capsule_groups` — Stores capsule groups.
- `group_members` — Stores the users belonging to each group.
- `capsules` — Stores capsule information and unlock dates.
- `messages` — Stores written memories and photo data.
- `friend_requests` — Stores friend request information.

Additional tables, such as direct messages and notifications, are initialized by the backend when the server starts.

You can verify that the database exists by opening a new SQL query tab in MySQL Workbench and entering:
- SHOW DATABASES;

Click the lightning bolt icon to execute the query.

The results should include:

```text
time_capsule_dev
```

**Step 7: Start the backend server**

Return to the VS Code terminal.

Make sure you are inside the `backend` folder.

Enter:
- node server.js

Press Enter.

If the server connects to MySQL successfully, you should see:

```text
API running on port 3000
MySQL connection successful
```

This means the backend server is running and listening for requests.

Do not close this terminal while using the application. Closing the terminal or stopping the Node.js process will stop the backend.

If you need to stop the server, select its terminal and press **Ctrl + C**.

To restart it later, run:
- node server.js

**Step 8: Verify that the backend is working**

With the backend still running, open a web browser on the same Windows computer.

In the address bar, enter:

```text
http://localhost:3000/api/health
```

Press Enter.

If the backend and database are working, the browser should display a response similar to:

```json
{
  "status": "ok",
  "database": "connected"
}
```

This confirms that the backend server is responding and that it can communicate with MySQL.

If the page does not load, make sure the terminal running `node server.js` is still open.

If the page reports that the database is disconnected, check that MySQL Server is running and that the credentials in `.env` are correct.

**Step 9: Keep the backend running**

The backend setup is now complete.

Keep the terminal running `node server.js` open while continuing with the frontend setup.

You will use separate terminals for the React Native development server and Android application commands.

The Android application will communicate with this backend using port `3000`.

Continue to **3. Set Up the Frontend** below.



#### 3. Set Up the Frontend

The frontend is the part of Time Capsule that displays the application's screens, buttons, images, and other features.

Time Capsule uses React Native with TypeScript to create its Android application. React Native allows developers to build mobile applications using JavaScript and React.

Before running the frontend, make sure you have completed the previous steps and that your Node.js backend and MySQL database are running correctly.

**Step 1: Open a new terminal in Visual Studio Code**

To open another terminal:

1. Return to Visual Studio Code.
2. Click **Terminal** in the top menu.
3. Select **New Terminal**.
4. A new terminal will appear at the bottom of VS Code.
5. Make sure the new terminal is using PowerShell.

You should now have one terminal for the backend and another terminal for the frontend.

**Step 2: Navigate to the React Native application**

The frontend is stored inside the `frontend/TimeCapsuleApp` folder of the repository.

If your new terminal opens in the main `Team-5` repository folder, enter:
- cd frontend/TimeCapsuleApp

If your terminal is still inside the `backend` folder, first enter:
- cd ..
- cd frontend/TimeCapsuleApp

To confirm that you are in the correct folder, enter:
- dir

You should see files and folders such as:

- `App.tsx` — Contains the application's main navigation setup.
- `package.json` — Lists the frontend dependencies and available commands.
- `src` — Contains the application's screens, components, and other frontend code.
- `android` — Contains the native Android project and build configuration.

If these files appear, you are in the correct folder.

**Step 3: Install the frontend dependencies**

The application requires several external libraries to function correctly.

These libraries handle features such as screen navigation, icons, image selection, secure login storage, and video functionality.

You do not need to download each library manually.

The project's `package.json` file lists the libraries required by the application.

In the terminal, enter:
- Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
- npm install

Press Enter.

npm will automatically download and install the required libraries.

When installation finishes, a `node_modules` folder should appear inside `frontend/TimeCapsuleApp`.

This folder contains the installed JavaScript libraries required by the project.

Do not manually modify the contents of `node_modules`.

If npm displays a message about vulnerabilities or available updates, do not automatically upgrade packages. Changing dependency versions could introduce compatibility problems.

If the installation fails, read the error message and confirm that Node.js and npm are installed correctly.

**Step 4: Verify the Android SDK installation**

Set Andriod Enviroment: 
Open a New terminal and end: 
- $env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"
- $env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
- $env:ANDROID_SDK_ROOT=$env:ANDROID_HOME
- $env:Path="$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:Path"

React Native needs access to the Android SDK to build the application.

The Android SDK was installed earlier when setting up Android Studio.

To confirm its location:

1. Open Android Studio.
2. From the welcome screen, select **More Actions > SDK Manager**.
3. If you already have a project open, access SDK Manager through Android Studio's settings.
4. Find the field labeled **Android SDK Location**.
5. Copy or write down the folder path shown there.

On most Windows computers, the Android SDK is located at:

```text
C:\Users\<YourWindowsUsername>\AppData\Local\Android\Sdk
```

Your actual installation location may be different.

You can verify whether Windows has an Android SDK environment variable configured by opening PowerShell and entering:

```powershell
echo $env:ANDROID_HOME
```

If a folder path appears, confirm that it matches the Android SDK location displayed in Android Studio.

If nothing appears, configure the environment variable:

1. Open the Windows Start menu.
2. Search for **Edit environment variables for your account**.
3. Open the Environment Variables window.
4. Under **User variables**, click **New**.
5. Enter `ANDROID_HOME` as the variable name.
6. Enter your actual Android SDK folder path as the variable value.
7. Click **OK** to save it.

Next, select the user variable named `Path` and click **Edit**.

Add these two entries if they are not already present:

```text
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
```

Click **OK** to save your changes.

Close and reopen VS Code and PowerShell so the updated environment variables are available.

To verify the configuration, open a new PowerShell terminal and enter:

```powershell
echo $env:ANDROID_HOME
adb version
```

The first command should display your Android SDK folder.

The second should display Android Debug Bridge version information.

If both commands work, the Android SDK tools are accessible.

**Step 5: Verify Java**

React Native uses Gradle to compile the Android application. Gradle requires a compatible Java Development Kit.

Open PowerShell and enter:

```powershell
java -version
```

Then enter:

```powershell
echo $env:JAVA_HOME
```

The first command should display the installed Java version.

The second should display the JDK installation directory.

If Java is not recognized or `JAVA_HOME` is empty, return to the Java installation instructions in the Downloading Dependencies section.

The Java version must be compatible with the Android Gradle configuration included in the repository.

**Step 6: Start the React Native development server**

React Native uses a development server called Metro.

Metro processes the application's JavaScript and TypeScript code and provides it to the Android application while it is running.

Open a new terminal inside:

```text
frontend/TimeCapsuleApp
```

Enter:
- Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
- npm start

Press Enter.

The Metro development server should begin starting.

After startup, you should see information indicating that Metro is running and ready to serve the application.

The default Metro development server port is `8081`.

If Metro reports that the port is already in use, check whether another Metro server is running before starting an additional instance. If metro asks to use a different port select 'No'.

Keep the Metro terminal open while testing the application.

**Important:** Starting Metro does not automatically install or open the Android application. Metro only provides the JavaScript development server.

The next step is to build and launch the Android application using either an Android Studio emulator or a physical Android phone.

**Step 7: Understand the three running components**

All three must be available for full application functionality during development.
You should now have:

- MySQL Server running as a Windows service.
- One VS Code terminal running `node server.js`.
- Another VS Code terminal running `npm start`.

You will use an additional terminal to build and install the application on an Android device.

**Step 8: Continue to Android device setup**

The React Native frontend dependencies are now installed and the Metro development server is ready.

The next step is to select how you want to run the application.

Time Capsule can be tested using either:

- **Android Studio Emulator:** Runs a virtual Android phone directly on your Windows computer. No physical Android phone is required.
- **Physical Android Phone:** Runs the application on a compatible Android device connected to your Windows computer using a USB data cable.

Both methods use the same source code, backend server, and MySQL database.

Continue to **4. Run the Android Application** below for instructions on launching the application.



#### 4. Run the Android Application

Time Capsule can be run using two different methods:

1. **Physical Android Phone (Recommended):** Run Time Capsule on a real Android phone connected to your Windows computer using a USB cable. This was the preferred testing method during development.
2. **Android Studio Emulator (Alternative):** Run Time Capsule on a virtual Android phone using Android Studio. This option does not require a physical device.

Both methods use the same React Native application, Node.js backend, and MySQL database.

**Only one method is required.** We recommend using a physical Android phone when available, but the emulator is an alternative if a physical device is not available.

Before beginning, verify that:

- MySQL Server is running.
- The backend server is running on port `3000`.
- The Metro development server is running, normally on port `8081`.
- All frontend and backend dependencies have been installed.
- Android Studio and the Android SDK are installed.

You should already have two terminal windows running. Leave both terminals open while running the Android application.

---

**OPTION 1: RUN USING A PHYSICAL ANDROID PHONE (RECOMMENDED)**

Skip to Andriod Studio Emulator if you do not have a physical phone available (line 1345)

This option allows Time Capsule to run on a real Android phone rather than a simulated device.

The application was tested on a Samsung Galaxy S26 connected to a Windows computer using USB.

This method requires:

- A compatible Android smartphone.
- A USB cable that supports data transfer.
- A Windows computer with Android Studio and ADB installed.
- Access to the phone's Settings application.

The phone should remain connected to the development computer during setup and testing.

**Step 1: Connect the Android phone to your computer**

1. Turn on your Android phone.
2. Unlock the phone.
3. Connect the phone to your Windows computer using a USB cable.
4. If the phone displays a USB connection notification, tap it.
5. If necessary, change the USB connection mode to **File Transfer / Android Auto** or another mode that permits data communication.

Some USB cables only support charging. If the computer does not recognize the phone, try a different USB cable or USB port.

**Step 2: Enable Developer Options on the phone**

Android hides advanced development settings by default.

To allow your computer to install and debug the Time Capsule application, you must enable Developer Options.

On a Samsung Galaxy phone:

1. Open the phone's **Settings** application.
2. Scroll down and select **About phone**.
3. Select **Software information**.
4. Find **Build number**.
5. Tap **Build number** seven times.
6. If prompted, enter the phone's PIN or password.
7. A message should indicate that Developer Options have been enabled.

On other Android brands, the Build number setting may be located directly under **Settings > About phone**.

**Step 3: Enable USB Debugging**

USB Debugging allows Android Debug Bridge (ADB) on your computer to communicate with the connected phone.

On the Samsung phone:

1. Return to the main Settings screen.
2. Scroll down and select **Developer options**.
3. Find **USB debugging**.
4. Turn USB debugging **On**.
5. Read the confirmation message.
6. Select **OK** to enable USB debugging.

Keep the phone unlocked and connected to the computer.

**Step 4: Authorize your computer**

After enabling USB debugging, the phone may display a message asking:

`Allow USB debugging?`

This prompt allows the connected computer to communicate with the phone.

1. Confirm that the computer shown is your own trusted development computer.
2. Optionally enable **Always allow from this computer**.
3. Tap **Allow**.

Do not authorize an unfamiliar computer.

**Step 5: Verify the physical device is detected**

Return to Visual Studio Code.

Open a new PowerShell terminal using **Terminal > New Terminal**.

Enter:
- adb devices

Press Enter.

You should see a list of connected Android devices.

Example:

```text
List of devices attached
RFGL61LRGPL    device
```

The identifier shown above is an example from the phone used during development. Your phone will have its own device identifier.

The word `device` indicates that ADB recognizes the phone and that the USB debugging connection is authorized.

If you see `unauthorized`:

- Unlock the phone.
- Look for a USB debugging permission prompt.
- Select **Allow**.
- Run `adb devices` again.

If the list is empty:

- Check that USB debugging is enabled.
- Reconnect the USB cable.
- Try a different USB port.
- Confirm that the USB cable supports data transfer.
- Check whether Windows needs a USB driver for your phone.

Do not continue until ADB lists the phone with the status `device`.

**Step 6: Configure the backend connection for the physical phone**

The Android emulator uses `10.0.2.2` to connect to the backend on your computer.

A physical Android phone does not use this emulator-specific address.

For physical-phone testing over USB, Time Capsule can use ADB reverse port forwarding.

ADB reverse allows a network request made by the phone to a specified local port to be forwarded over USB to the same port on the development computer.

First, open the following file in Visual Studio Code:

```text
frontend/TimeCapsuleApp/src/services/api.ts
```

Find the `API_BASE_URL` configuration near the top.

The original Android configuration uses:

```typescript
export const API_BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:3000'
    : 'http://localhost:3000';
```

For physical-phone testing using ADB reverse, temporarily replace it with:

```typescript
export const API_BASE_URL =
  'http://localhost:3000';
```

Save the file.

This tells the physical Android phone to connect to port `3000` on its own localhost. In the next step, ADB reverse will forward that connection through USB to the backend running on your Windows computer.

**Important:** This is a local development change. If you switch back to the emulator without configuring equivalent port forwarding, restore the original `10.0.2.2` configuration.

**Step 7: Configure ADB reverse port forwarding**

Make sure the phone is still connected through USB.

Make sure the backend server is running on port `3000`.

In PowerShell, enter:
- adb reverse tcp:3000 tcp:3000

This forwards requests from port `3000` on the Android device to port `3000` on your computer.

Metro also needs to communicate with the phone.

If Metro is using its default port `8081`, enter:
- adb reverse tcp:8081 tcp:8081

This forwards Metro's development server connection through USB.

To verify the forwarding rules, enter:
- adb reverse --list

You should see forwarding entries for ports `3000` and `8081`.

**Important:** If both an emulator and a physical Android phone are connected, ADB may report that multiple devices are available.

In this case, run:
- adb devices

Find your physical phone's device identifier.

Then specify that identifier in each ADB command:
- adb -s YOUR_DEVICE_ID reverse tcp:3000 tcp:3000
- adb -s YOUR_DEVICE_ID reverse tcp:8081 tcp:8081

Replace `YOUR_DEVICE_ID` with the actual identifier shown by `adb devices`.

If your Metro server uses a port other than `8081`, replace `8081` in the forwarding command with the actual Metro port.

**Step 8: Build and install the app on the phone**

Return to Visual Studio Code.

Make sure the following are running:

- MySQL Server
- The Node.js backend
- Metro

Keep the phone connected through USB.

Open a new PowerShell terminal and navigate to:

```text
frontend/TimeCapsuleApp
```

If the physical phone is the only connected Android device, enter:
- npm run android

React Native will build the Android application, install it on the connected phone, and attempt to launch it.

If multiple Android devices are connected, specify the physical device using:
- npx react-native run-android --deviceId YOUR_DEVICE_ID

Replace `YOUR_DEVICE_ID` with the identifier from `adb devices`.

During installation, Android may ask for permission to install the application.

Follow the prompts on your own trusted device.

After a successful installation, Time Capsule should appear on the phone and launch automatically.

**Step 9: Test the backend connection**

Once the application opens:

1. Make sure the phone is still connected through USB.
2. Confirm that ADB reverse port forwarding is active.
3. Open the Time Capsule Login screen.
4. Create a new account or log in using an existing account.
5. Confirm that the Home screen loads.
6. Create a test capsule.
7. Verify that the capsule appears in My Capsules.

If login and capsule creation work, the physical phone is communicating successfully with the backend and MySQL database.

If the app opens but cannot log in:

- Confirm that `API_BASE_URL` is set to `http://localhost:3000`.
- Confirm that `adb reverse tcp:3000 tcp:3000` has been run for the correct physical device.
- Confirm that the backend is running on port `3000`.
- Confirm that MySQL Server is running.
- Check the backend terminal for error messages.

If the app cannot load its React Native JavaScript bundle:

- Make sure Metro is running.
- Confirm the Metro port.
- Verify that the ADB reverse rule for Metro is active.
- Reopen the application or rebuild it if necessary.

**Step 10: Keep the phone connected while testing**

During this development setup, keep:

- MySQL Server running.
- The backend terminal open.
- The Metro terminal open.
- The Android phone connected through USB.
- USB debugging enabled.

ADB reverse forwarding may need to be configured again if the phone disconnects or restarts.

If the phone disconnects, reconnect it and repeat the ADB reverse commands.

The application can be launched from its icon after installation, but its development build still needs access to the backend and Metro environment while testing.

After testing, USB debugging may be disabled in the phone's Developer Options if it is no longer needed.

---

**OPTION 2: RUN USING THE ANDROID STUDIO EMULATOR (ALTERNATIVE)**

This option is recommended for anyone who does not have access to a physical Android phone.

An Android emulator creates a virtual Android device on your Windows computer. It allows you to interact with Time Capsule almost exactly as you would on a real phone.

**Step 1: Open Android Studio**

1. Open the Windows Start menu.
2. Search for **Android Studio** and open it.
3. Wait for Android Studio to finish loading.
4. On the welcome screen, click **More Actions**.
5. Select **Virtual Device Manager** or **Device Manager**, depending on your Android Studio version.

If you already have a project open, you can access Device Manager using **Tools > Device Manager**.

Device Manager allows you to create and run virtual Android devices.

**Step 2: Create an Android emulator**

If you already have a working Android emulator, you can skip this step.

Otherwise:

1. Open **Device Manager**.
2. Click the **+** button or **Create Virtual Device**.
3. Select **Phone** as the device category.
4. Choose a Pixel 7 phone model
5. Click **Next**.
6. Set the API to 'API 37.0 "VanillaIceCream"; Android 15.0'
7. Click **Finish**.
8. Allow system to download

Your new emulator should now appear in Device Manager.

**Step 3: Start the emulator**

1. Find the virtual device you created in Device Manager.
2. Click the triangular **Play** button next to the device.
3. Wait for the emulator window to appear.
4. The virtual phone will begin starting Android.
5. Wait until the Android home screen is fully visible.

The first startup may take longer than later startups because Android must initialize its virtual device.

Do not close the emulator after it starts.

**Step 4: Confirm the emulator is connected**

Return to Visual Studio Code.

Open a new PowerShell terminal using **Terminal > New Terminal**.

Enter:
$env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT=$env:ANDROID_HOME
$env:Path="$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;$env:Path"
adb devices

Press Enter.

This command displays Android devices connected to your computer.

You should see output similar to:

```text
List of devices attached
emulator-5554    device
```

The emulator number may be different on your computer.

The word `device` indicates that ADB successfully recognizes the emulator.

If you see `offline`, allow the emulator to finish starting and run the command again.

If no devices appear, make sure the emulator is running and that Android SDK Platform-Tools are installed.

**Step 5: Verify the backend address for the emulator**

The Android emulator cannot use `localhost` to access a backend running on your Windows computer.

Instead, the Android emulator uses the special address `10.0.2.2` to reach the computer's localhost.

In Visual Studio Code, open:

```text
frontend/TimeCapsuleApp/src/services/api.ts
```

Find the `API_BASE_URL` configuration near the top of the file.

For emulator testing, the Android backend address must resolve to:

```text
http://10.0.2.2:3000
```

In this project, the Android API configuration uses `10.0.2.2` by default.

If you previously changed the address to `localhost` for physical-phone testing, restore the original configuration:

```typescript
export const API_BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:3000'
    : 'http://localhost:3000';
```

Make sure the `Platform` import at the top of the file is still present.

Save the file.

Make sure your backend is still running on port `3000`.

**Step 6: Build and install Time Capsule**

Return to Visual Studio Code.

Open a new PowerShell terminal. Leave the backend and Metro terminals running.

Navigate to the React Native application folder.

If your terminal opens in the main `Team-5` folder, enter:
- cd frontend/TimeCapsuleApp

If you are unsure where the terminal is located, you can use the following command to display the current directory:
- pwd

Once you are inside `frontend/TimeCapsuleApp`, enter:
- $env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"
- $env:ANDROID_HOME="$env:LOCALAPPDATA\Android\Sdk"
- $env:ANDROID_SDK_ROOT=$env:ANDROID_HOME
- $env:Path="$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator;- - $env:Path"
- npm.cmd run android

Press Enter.

If asked to run on different port, select 'No'

React Native will start the Android build process using Gradle.

During this process:

- Gradle compiles the native Android project.
- The application is packaged for Android.
- The application is installed on the running emulator.
- React Native attempts to launch the application.

The first build may take longer because Gradle may need to download additional dependencies.

Do not close the terminal while the build is running.

If the build succeeds, the terminal should display a message indicating that the Android build completed successfully.

The Time Capsule application should then open on the emulator.

**Step 7: Verify the application works**

Once Time Capsule launches:

1. Wait for the Login screen to appear.
2. Create a new account using the Sign Up screen, or log in with an existing account.
3. Confirm that the Home screen appears.
4. Navigate to My Capsules.
5. Create a test capsule.
6. Confirm that the capsule appears in the capsule list.

If you can register, log in, and create a capsule, the emulator is communicating with the backend and database.

If login fails, check:

- That the backend terminal is still running.
- That MySQL Server is running.
- That the Android API address is `http://10.0.2.2:3000`.
- That the backend health endpoint works in your computer's browser.

**Step 8: Keep the development environment running**

While testing Time Capsule, keep the following running:

- MySQL Server
- The backend terminal
- The Metro terminal
- The Android emulator

You can interact with the application using the emulator's simulated touchscreen.

You may now proceed to the application testing instructions.


#### 5. Test the Application


#### 5. Test the Application

After successfully launching Time Capsule on a physical Android phone or Android Studio emulator, use the following instructions to test the application's features.

These tests help verify that the frontend, backend, and MySQL database are communicating correctly.

Before beginning:

- Make sure MySQL Server is running.
- Make sure the Node.js backend is running on port `3000`.
- Make sure the Metro development server is running.
- Make sure the Android application is open on the selected device.
- Keep the backend and Metro terminals open throughout testing.

**1. Test Account Registration**

1. Open Time Capsule on your Android device.
2. On the Login screen, select the option to create an account.
3. Enter a name, email address, and password.
4. Use a valid email address and a password containing at least eight characters.
5. Submit the registration form.
6. Confirm that the application displays a successful registration result.
7. Return to the Login screen if necessary.

Expected result: A new user account is created and stored in the MySQL database.

To test account validation, try submitting the form with missing information or an invalid email address. The application should display an error rather than creating an invalid account.

**2. Test Login and Logout**

1. Open the Login screen.
2. Enter the email address and password of the account created in the previous test.
3. Tap the Login button.
4. Confirm that the application navigates to the Home screen.
5. Open the Profile screen then Account settings.
6. Find and select the Logout option.
7. Confirm that you are returned to the Login screen.
8. Log in again using the same account.

Expected result: The application successfully authenticates registered users and allows them to log out and log back in.

You can also test an incorrect password. The application should reject the login attempt and display an error message.

**3. Create a Second Test Account**

Some Time Capsule features involve interactions between different users. These include friend requests, shared capsules, direct messages, and notifications.

To test these features, create a second account.

1. Log out of the first account.
2. Open the Sign Up screen.
3. Register another account using a different name and email address.
4. Log in to the second account.
5. Confirm that the second account can access the Home screen.

For the remainder of these instructions, the first account will be called **User A**, and the second account will be called **User B**.

You may switch between accounts by logging out and logging in again.

**4. Test the Friends System**

1. Log in as User A.
2. Open the Friends screen.
3. Find the option to search for or discover registered users.
4. Search for User B using the name entered during registration.
5. Confirm that User B appears in the search results.
6. Send User B a friend request.
7. Log out of User A.
8. Log in as User B.
9. Open the Friends screen.
10. Find the incoming friend request from User A.
11. Accept the request.
12. Confirm that User A is now listed as a friend.
13. Log back in as User A and verify that User B is also recognized as a friend.

Expected result: Friend requests are stored persistently, and both accounts recognize the accepted friendship.

If the interface provides an option to decline requests, this can also be tested using another account.

**5. Test Capsule Creation**

1. Log in as User A.
2. From the Home screen, select **My Capsules**.
3. Select **Create New Capsule**.
4. Enter a name for the capsule, such as `Test Memories`.
5. Select an unlock date in the future.
6. Add User B to the capsule using the available friend selection interface.
7. Submit the form to create the capsule.
8. Return to My Capsules.
9. Confirm that `Test Memories` appears in the list.

Expected result: The capsule is saved successfully, displays its correct name and unlock date, and includes the selected member.

**6. Test Adding Memories**

1. As User A, Open My Capsules.
3. Select the capsule created in the previous test.
4. Confirm that its status is Locked.
5. Select **Add Memory**.
6. Enter a written message, such as `Our first test memory`.
7. Select a photo from the device's photo library.
8. Add a location by searching then selecting the closest location
8. Save the memory.
9. Return to the capsule details.

Expected result: The memory is saved successfully, and the capsule's memory count increases.

Because the capsule is locked, its contents should not be visible on the Capsule Details screen.

Repeat this process using User B to verify that multiple capsule members can contribute memories.

**7. Test Capsule Locking and Unlocking**

1. Open a capsule with a future unlock date.
2. Confirm that its status is Locked.
3. Verify that the saved memory text and photos are hidden.
4. Confirm that the capsule displays the number of memories contributed without revealing their contents.
5. If the development build provides the **Unlock now for testing** option, select it.
6. Wait for the capsule status to update.
7. Confirm that the capsule is now Unlocked.
8. Verify that the previously saved memories are visible.
9. Navigate away from the capsule and open it again.

Expected result: Locked capsules protect their memory contents. After unlocking, saved memories become visible and remain available when the capsule is reopened.

The test-unlock option is intended for development and demonstration purposes.

**8. Test Direct Messaging and Capsules as User B**

1. As User A. Open the Direct Messages (DMs) screen.
2. Select User B or open an existing conversation with User B.
3. Send a message, such as `Hello from User A`.
4. Confirm that the message appears in the conversation.
5. Log out of User A.
6. Log in as User B.
7. Confirm there are notifications in the top right that User A added you to a capsule
8. Confirm that you can view capsule and memories
9. Confirm there is a notification on DMs, Open the DMs screen.
10. Open the conversation with User A.
11. Confirm that the message is visible.
11. Send a reply.
12. Log back in as User A and open the conversation again.

Expected result: Messages are saved in MySQL and remain available after switching accounts.

If the Home screen displays an unread message badge, verify that it appears when a new message is received and updates after the message is read.

**9. Test the Memory Map**

The Memory Map allows users to view locations associated with saved memories.

1. Log in to an account that belongs to a capsule.
2. Open a locked capsule.
3. Select Add Memory.
4. Enter a written memory and optionally choose a photo.
5. Select the option to add a location.
6. Search for a place or select a location using the map.
7. If available, adjust the location pin to the desired position.
8. Save the selected location.
9. Save the memory.
10. Return to the Home screen and open Memory Map.

If the capsule is still locked, its memory contents should not appear on the Memory Map.

To test the completed map:

1. Unlock the test capsule using the development unlock option.
2. Return to Memory Map.
3. Confirm that a location marker appears for the saved memory.
4. Tap the marker.
5. Confirm that the location and associated memory information appear.
6. Verify that the photo preview is displayed.
7. Select the option to open the memory.
8. Confirm that the application navigates to the corresponding capsule.

Expected result: Memories with saved locations appear on the map after their capsules unlock, and users can navigate from map markers to the associated memories.

**11. Test Profile and Account Settings**

1. Log in to an existing account.
2. Open the Profile screen.
3. Navigate to the account settings.
4. Find the option to edit profile information.
5. Update the account's name or biography.
6. Save the changes.
7. Return to the Profile screen.
8. Confirm that the updated information is displayed.
9. Navigate away from the Profile screen and return to verify that the changes persist.

If the settings interface provides password or email changes, test these features using the appropriate account credentials.

Expected result: Updated account information is saved in MySQL and remains available after reopening the application.

**12. Test Video Templates**

1. Log in to the application.
2. Open the Video Templates screen from Home.
3. Review the available templates and video-related options.
4. Select an available template or preview.
5. Confirm that the implemented template interface responds correctly.
6. Return to the Home screen and verify that navigation still works.

Expected result: The implemented Video Templates interface loads without crashing, and available previews or controls behave as intended.


**14. Troubleshooting During Testing**

If a feature does not work, use the following checks before restarting the entire setup:

- **Login fails:** Verify that the backend is running and that the Android application is using the correct backend address.
- **Database connection fails:** Confirm that MySQL Server is running and that the credentials in `backend/.env` are correct.
- **Application cannot connect to the backend:** Check the backend port and the emulator or physical-phone connection configuration.
- **Physical phone cannot connect:** Run `adb devices` and verify that the ADB reverse forwarding rules are active.
- **Application cannot load JavaScript:** Make sure Metro is running and that the device can reach its development server.
- **Capsules or messages do not appear:** Confirm that you are logged into the correct account and that the backend is connected to MySQL.
- **Memory Map does not load:** Confirm that the device has an internet connection for map tiles and location searching.
- **Recent changes are not visible:** Save the source files, reload the application, and rebuild if the changes affect native Android configuration.

If an error continues, check the backend, Metro, and Android build terminals for the specific error message.


