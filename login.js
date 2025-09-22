document.addEventListener("DOMContentLoaded", () => {
    // Animate elements on load
    document.querySelectorAll("[data-animate]").forEach((el, index) => {
        const delay = el.getAttribute('data-delay') || (index * 100);
        el.style.transitionDelay = `${delay}ms`;
        setTimeout(() => {
            el.classList.add('is-visible');
        }, 50);
    });

    // Form elements and toggles
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
    const showSignupBtn = document.getElementById("show-signup-btn");
    const showLoginBtn = document.getElementById("show-login-btn");
    const loginErrorMessage = document.getElementById("login-error-message");
    const formTitle = document.getElementById("form-title");
    const formSubtitle = document.getElementById("form-subtitle");

    // --- Form Toggling Logic ---
    showSignupBtn.addEventListener("click", () => {
        loginForm.classList.add("hidden");
        signupForm.classList.remove("hidden");
        formTitle.textContent = "Create an Account";
        formSubtitle.textContent = "Get started with your free analysis.";
    });

    showLoginBtn.addEventListener("click", () => {
        signupForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
        formTitle.textContent = "Welcome Back";
        formSubtitle.textContent = "Sign in to access your analysis dashboard.";
    });

    // --- Authentication Logic ---
    const DEMO_EMAIL = "user@example.com";
    const DEMO_PASSWORD = "password123";

    // Function to handle successful login/signup
    const handleAuthSuccess = () => {
        sessionStorage.setItem("isLoggedIn", "true");
        window.location.href = "analysis.html";
    };

    // Login form submission
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = loginForm.elements["login-email"].value;
        const password = loginForm.elements["login-password"].value;

        if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
            handleAuthSuccess();
        } else {
            loginErrorMessage.textContent = "Invalid email or password.";
        }
    });

    // Signup form submission (simulated)
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        // In a real app, you would register the user here.
        // For this demo, we will just log them in.
        handleAuthSuccess();
    });
});