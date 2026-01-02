# 🔐 React Password Generator

A sleek, responsive, and highly customizable password generator built with **ReactJS**. This tool allows users to create secure passwords by toggling character types and adjusting length in real-time.

---

## ✨ Features

* **Real-time Generation:** Passwords update instantly as you move the slider or toggle options using React `useEffect`.
* **Customizable Length:** Generate passwords from 0 up to 50 characters.
* **Character Control:** Options to include/exclude numbers and special characters.
* **One-Click Copy:** Built-in "Copy to Clipboard" functionality using the modern `navigator.clipboard` API.
* **Clean UI:** Simple, centered interface designed for ease of use.

---

## 🚀 How It Works

The application leverages the React component lifecycle to ensure a seamless user experience:

1.  **State Management:** Uses `useState` to track the password string, length slider, and boolean toggles for numbers/symbols.
2.  **Side Effects:** The `useEffect` hook monitors changes to the settings. Whenever you move the slider or check a box, the generator logic re-runs automatically.
3.  **Clipboard API:** Uses the `navigator.clipboard` web API for a modern, promise-based "copy-to-click" experience.



---

## 🛠️ Installation & Setup

To get this project running on your local machine:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/lucky-KRMU/Basic-password-generator-reactJS.git](https://github.com/lucky-KRMU/Basic-password-generator-reactJS.git)
    ```

2.  **Navigate into the project folder:**
    ```bash
    cd password-generator-react
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

---

## 📁 Project Structure

```text
├── src/
│   ├── App.jsx        # Main application logic and state
│   ├── css/
│   │   ├── App.css    # Component-specific styles
│   │   └── index.css  # Global styles and resets
│   └── main.jsx       # Entry point
├── public/            # Static assets
└── package.json       # Project dependencies