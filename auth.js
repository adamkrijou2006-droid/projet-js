/**
 * ============================================
 * SYSTÈME D'AUTHENTIFICATION
 * Gestion de l'authentification utilisateur
 * ============================================
 */

// Configuration des utilisateurs par défaut
const DEFAULT_USERS = [
    {
        email: 'admin@hotel.com',
        password: 'admin123',
        name: 'Administrateur',
        role: 'admin'
    },
    {
        email: 'user@hotel.com',
        password: 'user123',
        name: 'Utilisateur',
        role: 'user'
    }
];

// ============================================
// INITIALISATION ET ÉVÉNEMENTS
// ============================================

/**
 * Initialise les événements d'authentification au chargement de la page
 */
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
});

/**
 * Gère la soumission du formulaire de connexion
 * @param {Event} e - L'événement de soumission
 */
function handleLoginSubmit(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value.trim();

    if (validateLoginForm(email, password)) {
        performLogin(email, password);
    }
}

// ============================================
// VALIDATION DU FORMULAIRE
// ============================================

/**
 * Valide les champs du formulaire de connexion
 * @param {string} email - L'adresse email saisie
 * @param {string} password - Le mot de passe saisi
 * @returns {boolean} True si le formulaire est valide
 */
function validateLoginForm(email, password) {
    let isValid = true;

    // Récupération des éléments DOM
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    // Réinitialisation des erreurs
    resetFormErrors(emailError, passwordError, emailInput, passwordInput);

    // Validation de l'email
    if (!isValidEmail(email)) {
        showEmailError(emailError, emailInput);
        isValid = false;
    }

    // Validation du mot de passe
    if (!isValidPassword(password)) {
        showPasswordError(passwordError, passwordInput);
        isValid = false;
    }

    return isValid;
}

/**
 * Réinitialise les erreurs du formulaire
 */
function resetFormErrors(emailError, passwordError, emailInput, passwordInput) {
    emailError.classList.remove('show');
    passwordError.classList.remove('show');
    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');
}

/**
 * Vérifie si l'email est valide
 * @param {string} email - L'adresse email à vérifier
 * @returns {boolean} True si l'email est valide
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return email && emailRegex.test(email);
}

/**
 * Vérifie si le mot de passe est valide
 * @param {string} password - Le mot de passe à vérifier
 * @returns {boolean} True si le mot de passe est valide
 */
function isValidPassword(password) {
    return password && password.length >= 6;
}

/**
 * Affiche l'erreur d'email
 */
function showEmailError(emailError, emailInput) {
    emailError.classList.add('show');
    emailInput.classList.add('error');
}

/**
 * Affiche l'erreur de mot de passe
 */
function showPasswordError(passwordError, passwordInput) {
    passwordError.textContent = 'Le mot de passe doit contenir au moins 6 caractères';
    passwordError.classList.add('show');
    passwordInput.classList.add('error');
}

// ============================================
// AUTHENTIFICATION
// ============================================

/**
 * Effectue la connexion de l'utilisateur
 * @param {string} email - L'adresse email
 * @param {string} password - Le mot de passe
 */
function performLogin(email, password) {
    const user = findUserByCredentials(email, password);
    const loginError = document.getElementById('loginError');

    if (user) {
        handleSuccessfulLogin(user);
    } else {
        handleFailedLogin(loginError);
    }
}

/**
 * Recherche un utilisateur par ses identifiants
 * @param {string} email - L'adresse email
 * @param {string} password - Le mot de passe
 * @returns {Object|null} L'utilisateur trouvé ou null
 */
function findUserByCredentials(email, password) {
    return DEFAULT_USERS.find(user => user.email === email && user.password === password);
}

/**
 * Gère une connexion réussie
 * @param {Object} user - L'utilisateur connecté
 */
function handleSuccessfulLogin(user) {
    console.log('Connexion réussie:', user.name);

    // Sauvegarde de l'utilisateur en session
    saveUserSession(user);

    // Redirection vers le dashboard
    window.location.href = 'dashboard.html';
}

/**
 * Gère une connexion échouée
 * @param {HTMLElement} loginError - L'élément d'erreur
 */
function handleFailedLogin(loginError) {
    loginError.classList.add('show');

    // Ajout de la classe error aux champs
    document.getElementById('email').classList.add('error');
    document.getElementById('password').classList.add('error');

    // Masquage automatique de l'erreur après 3 secondes
    setTimeout(() => {
        loginError.classList.remove('show');
    }, 3000);
}

/**
 * Sauvegarde l'utilisateur en session
 * @param {Object} user - L'utilisateur à sauvegarder
 */
function saveUserSession(user) {
    const sessionData = {
        email: user.email,
        name: user.name,
        role: user.role
    };
    localStorage.setItem('currentUser', JSON.stringify(sessionData));
}

// ============================================
// UTILITAIRES DE SESSION
// ============================================

/**
 * Vérifie si un utilisateur est connecté
 * @returns {boolean} True si un utilisateur est connecté
 */
function isLoggedIn() {
    const user = localStorage.getItem('currentUser');
    return user !== null;
}

/**
 * Récupère l'utilisateur actuellement connecté
 * @returns {Object|null} L'utilisateur connecté ou null
 */
function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

/**
 * Déconnecte l'utilisateur actuel
 */
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '/index.html';
}
