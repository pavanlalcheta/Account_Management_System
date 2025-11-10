# Account Management System

This is a basic React application where users can register, log in, and manage their account details.
It is built using React (with JSX, props, and state) and styled using Bootstrap for a clean and responsive design.

# Features
Register: Create a new account with name, email, and password
Login: Access your account using your registered credentials
Account Page: View and edit your account information
Logout: Safely log out and return to the login page
All data is managed using React state (no backend)

# How it Works

1.App Initialization
    When the app starts, it shows the Login Page by default.
    The app uses React’s useState to keep track of:
    The current page (login, register, or account)
    The user information (name, email, and password)

2.Register Page

    A new user can go to the Register Page and enter their name, email, and password.
    When the user clicks Register, the data is saved in React’s state (not in a database).
    After successful registration, the app redirects back to the Login Page.

3.Login Page

    The user enters their registered email and password.
    The app checks if the entered credentials match the saved user data in state.
    If the details are correct, it redirects to the Account Page.
    If not, it shows an alert saying “Invalid Credentials or User Not Registered.”

4.Account Page

    The Account Page displays the user’s name and email.
    The user can edit and update their information using input fields.
    Changes are updated immediately in React state.
    There’s also a Logout button that redirects the user back to the Login Page.

5.Navigation

    The app switches between pages (Login, Register, Account) using conditional rendering —
    meaning only one page is shown at a time depending on the page state.

6.Design
    The app uses Bootstrap for styling and layout, making it look clean, simple, and responsive on all devices.