# Engage

## Running in GitHub Codespaces

To run this project in a GitHub Codespace, follow these steps:

1.  **Create a `.env` file:**
    *   Create a new file named `.env` in the root of the project.
    *   Copy the contents of the `.env.example` file into the new `.env` file.

2.  **Add your Firebase credentials:**
    *   Open the `.env` file and replace the placeholder values with your actual Firebase project configuration. You can find these details in your Firebase project settings.

3.  **Install dependencies:**
    *   Open a terminal in your Codespace and run the following command to install the project's dependencies:
        ```bash
        npm install
        ```

4.  **Start the development server:**
    *   Once the dependencies are installed, start the development server with the following command:
        ```bash
        npm run dev
        ```
    *   When prompted, open the application in a browser. The application will be running on the port provided in the terminal.
