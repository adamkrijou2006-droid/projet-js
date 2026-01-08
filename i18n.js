// ============================================
// INTERNATIONALISATION (i18n)
// ============================================

// Langues supportées
const languages = {
    'fr': 'Français',
    'ar': 'العربية',
    'en': 'English'
};

// Traductions
const translations = {
    // Français
    'fr': {
        // Authentification
        'login_title': 'Connexion - Gestion Hôtelière',
        'login_welcome': 'Connectez-vous pour accéder au système',
        'email': 'Email',
        'password': 'Mot de passe',
        'login': 'Se connecter',
        'test_accounts': 'Comptes de test',
        'admin': 'Admin',
        'user': 'Utilisateur',
        'invalid_credentials': 'Email ou mot de passe incorrect',

        // Navigation
        'dashboard': 'Tableau de Bord',
        'rooms': 'Chambres',
        'guests': 'Clients',
        'bookings': 'Réservations',
        'services': 'Services',
        'staff': 'Personnel',
        'logout': 'Déconnexion',

        // Dashboard
        'total_rooms': 'Total Chambres',
        'occupancy_rate': 'Taux d\'Occupation',
        'today_bookings': 'Réservations Aujourd\'hui',
        'monthly_revenue': 'Revenus du Mois',
        'active_guests': 'Clients Actifs',
        'available_services': 'Services Disponibles',

        // Graphiques
        'room_types': 'Répartition des Chambres par Type',
        'booking_status': 'Statut des Réservations',
        'monthly_revenue_chart': 'Revenus Mensuels',
        'booking_trends': 'Évolution des Réservations',
        'occupancy_trends': 'Taux d\'Occupation Mensuel',

        // Actions communes
        'add': 'Ajouter',
        'edit': 'Modifier',
        'delete': 'Supprimer',
        'view': 'Voir',
        'save': 'Enregistrer',
        'cancel': 'Annuler',
        'confirm': 'Confirmer',
        'close': 'Fermer',
        'export_csv': 'Exporter CSV',
        'export_pdf': 'Exporter PDF',
        'search': 'Rechercher...',

        // Messages
        'success': 'Succès!',
        'error': 'Erreur',
        'warning': 'Attention',
        'info': 'Information',
        'confirm_delete': 'Êtes-vous sûr de vouloir supprimer cet élément?',
        'delete_success': 'Élément supprimé avec succès',
        'save_success': 'Élément enregistré avec succès',
        'update_success': 'Élément mis à jour avec succès',
        'pdf_export_success': 'PDF exporté avec succès',

        // Filtres
        'all_statuses': 'Tous les statuts',
        'all_types': 'Tous les types',
        'available': 'Disponible',
        'occupied': 'Occupée',
        'maintenance': 'Maintenance',
        'pending': 'En Attente',
        'confirmed': 'Confirmée',
        'cancelled': 'Annulée',
        'completed': 'Terminée',

        // Pagination
        'showing': 'Affichage',
        'to': 'à',
        'of': 'sur',
        'entries': 'entrées',
        'previous': 'Précédent',
        'next': 'Suivant',

        // Labels de formulaires
        'room_number': 'Numéro de Chambre',
        'room_type': 'Type',
        'room_price': 'Prix par Nuit (DH)',
        'room_status': 'Statut',
        'room_equipments': 'Équipements',
        'first_name': 'Prénom',
        'last_name': 'Nom',
        'phone': 'Téléphone',
        'address': 'Adresse',
        'guest_type': 'Type de Client',
        'check_in': 'Arrivée',
        'check_out': 'Départ',
        'number_of_guests': 'Nombre de Personnes',
        'total_price': 'Prix Total (DH)',
        'booking_status': 'Statut',
        'service_name': 'Nom du Service',
        'service_description': 'Description',
        'service_availability': 'Disponibilité',
        'staff_name': 'Nom Complet',
        'staff_role': 'Rôle',
        'staff_schedule': 'Horaires',
        'staff_contact': 'Contact',
        'staff_status': 'Statut',

        // Types
        'simple': 'Simple',
        'double': 'Double',
        'suite': 'Suite',
        'deluxe': 'Deluxe',
        'vip': 'VIP',
        'regular': 'Régulier',
        'new': 'Nouveau',
        'manager': 'Manager',
        'receptionist': 'Réceptionniste',
        'housekeeper': 'Femme de Chambre',
        'chef': 'Chef',
        'active': 'Actif',
        'inactive': 'Inactif'
    },

    // Arabe
    'ar': {
        // Authentification
        'login_title': 'تسجيل الدخول - إدارة الفنادق',
        'login_welcome': 'سجل الدخول للوصول إلى النظام',
        'email': 'البريد الإلكتروني',
        'password': 'كلمة المرور',
        'login': 'تسجيل الدخول',
        'test_accounts': 'حسابات تجريبية',
        'admin': 'مدير',
        'user': 'مستخدم',
        'invalid_credentials': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',

        // Navigation
        'dashboard': 'لوحة التحكم',
        'rooms': 'الغرف',
        'guests': 'العملاء',
        'bookings': 'الحجوزات',
        'services': 'الخدمات',
        'staff': 'الموظفين',
        'logout': 'تسجيل الخروج',
        'refresh_data': 'تحديث البيانات',

        // Dashboard
        'total_rooms': 'إجمالي الغرف',
        'occupancy_rate': 'معدل الإشغال',
        'today_bookings': 'حجوزات اليوم',
        'monthly_revenue': 'إيرادات الشهر',
        'active_guests': 'العملاء النشطين',
        'available_services': 'الخدمات المتاحة',

        // Graphiques
        'room_types': 'توزيع الغرف حسب النوع',
        'booking_status': 'حالة الحجوزات',
        'monthly_revenue_chart': 'الإيرادات الشهرية',
        'booking_trends': 'تطور الحجوزات',
        'occupancy_trends': 'معدل الإشغال الشهري',

        // Actions communes
        'add': 'إضافة',
        'edit': 'تعديل',
        'delete': 'حذف',
        'view': 'عرض',
        'save': 'حفظ',
        'cancel': 'إلغاء',
        'confirm': 'تأكيد',
        'close': 'إغلاق',
        'export_csv': 'تصدير CSV',
        'export_pdf': 'تصدير PDF',
        'search': 'البحث...',

        // Messages
        'success': 'نجح!',
        'error': 'خطأ',
        'warning': 'تحذير',
        'info': 'معلومات',
        'confirm_delete': 'هل أنت متأكد من حذف هذا العنصر؟',
        'delete_success': 'تم حذف العنصر بنجاح',
        'save_success': 'تم حفظ العنصر بنجاح',
        'update_success': 'تم تحديث العنصر بنجاح',
        'pdf_export_success': 'تم تصدير PDF بنجاح',

        // Filtres
        'all_statuses': 'جميع الحالات',
        'all_types': 'جميع الأنواع',
        'available': 'متاح',
        'occupied': 'مشغول',
        'maintenance': 'صيانة',
        'pending': 'في الانتظار',
        'confirmed': 'مؤكد',
        'cancelled': 'ملغي',
        'completed': 'مكتمل',

        // Pagination
        'showing': 'عرض',
        'to': 'إلى',
        'of': 'من',
        'entries': 'مدخلات',
        'previous': 'السابق',
        'next': 'التالي',

        // Labels de formulaires
        'room_number': 'رقم الغرفة',
        'room_type': 'النوع',
        'room_price': 'السعر لليلة (درهم)',
        'room_status': 'الحالة',
        'room_equipments': 'المعدات',
        'first_name': 'الاسم الأول',
        'last_name': 'اسم العائلة',
        'phone': 'الهاتف',
        'address': 'العنوان',
        'guest_type': 'نوع العميل',
        'check_in': 'تاريخ الوصول',
        'check_out': 'تاريخ المغادرة',
        'number_of_guests': 'عدد الأشخاص',
        'total_price': 'السعر الإجمالي (درهم)',
        'booking_status': 'الحالة',
        'service_name': 'اسم الخدمة',
        'service_description': 'الوصف',
        'service_availability': 'التوفر',
        'staff_name': 'الاسم الكامل',
        'staff_role': 'الدور',
        'staff_schedule': 'المواعيد',
        'staff_contact': 'الاتصال',
        'staff_status': 'الحالة',

        // Types
        'simple': 'بسيط',
        'double': 'مزدوج',
        'suite': 'جناح',
        'deluxe': 'فاخر',
        'vip': 'VIP',
        'regular': 'عادي',
        'new': 'جديد',
        'manager': 'مدير',
        'receptionist': 'موظف استقبال',
        'housekeeper': 'عامل تنظيف',
        'chef': 'طباخ',
        'active': 'نشط',
        'inactive': 'غير نشط'
    },

    // Anglais
    'en': {
        // Authentification
        'login_title': 'Login - Hotel Management',
        'login_welcome': 'Login to access the system',
        'email': 'Email',
        'password': 'Password',
        'login': 'Login',
        'test_accounts': 'Test Accounts',
        'admin': 'Admin',
        'user': 'User',
        'invalid_credentials': 'Invalid email or password',

        // Navigation
        'dashboard': 'Dashboard',
        'rooms': 'Rooms',
        'guests': 'Guests',
        'bookings': 'Bookings',
        'services': 'Services',
        'staff': 'Staff',
        'logout': 'Logout',

        // Dashboard
        'total_rooms': 'Total Rooms',
        'occupancy_rate': 'Occupancy Rate',
        'today_bookings': 'Today\'s Bookings',
        'monthly_revenue': 'Monthly Revenue',
        'active_guests': 'Active Guests',
        'available_services': 'Available Services',

        // Graphiques
        'room_types': 'Room Distribution by Type',
        'booking_status': 'Booking Status',
        'monthly_revenue_chart': 'Monthly Revenue',
        'booking_trends': 'Booking Trends',
        'occupancy_trends': 'Monthly Occupancy Rate',

        // Actions communes
        'add': 'Add',
        'edit': 'Edit',
        'delete': 'Delete',
        'view': 'View',
        'save': 'Save',
        'cancel': 'Cancel',
        'confirm': 'Confirm',
        'close': 'Close',
        'export_csv': 'Export CSV',
        'export_pdf': 'Export PDF',
        'search': 'Search...',

        // Messages
        'success': 'Success!',
        'error': 'Error',
        'warning': 'Warning',
        'info': 'Information',
        'confirm_delete': 'Are you sure you want to delete this item?',
        'delete_success': 'Item deleted successfully',
        'save_success': 'Item saved successfully',
        'update_success': 'Item updated successfully',
        'pdf_export_success': 'PDF exported successfully',

        // Filtres
        'all_statuses': 'All Statuses',
        'all_types': 'All Types',
        'available': 'Available',
        'occupied': 'Occupied',
        'maintenance': 'Maintenance',
        'pending': 'Pending',
        'confirmed': 'Confirmed',
        'cancelled': 'Cancelled',
        'completed': 'Completed',

        // Pagination
        'showing': 'Showing',
        'to': 'to',
        'of': 'of',
        'entries': 'entries',
        'previous': 'Previous',
        'next': 'Next',

        // Labels de formulaires
        'room_number': 'Room Number',
        'room_type': 'Type',
        'room_price': 'Price per Night (DH)',
        'room_status': 'Status',
        'room_equipments': 'Equipments',
        'first_name': 'First Name',
        'last_name': 'Last Name',
        'phone': 'Phone',
        'address': 'Address',
        'guest_type': 'Guest Type',
        'check_in': 'Check In',
        'check_out': 'Check Out',
        'number_of_guests': 'Number of Guests',
        'total_price': 'Total Price (DH)',
        'booking_status': 'Status',
        'service_name': 'Service Name',
        'service_description': 'Description',
        'service_availability': 'Availability',
        'staff_name': 'Full Name',
        'staff_role': 'Role',
        'staff_schedule': 'Schedule',
        'staff_contact': 'Contact',
        'staff_status': 'Status',

        // Types
        'simple': 'Simple',
        'double': 'Double',
        'suite': 'Suite',
        'deluxe': 'Deluxe',
        'vip': 'VIP',
        'regular': 'Regular',
        'new': 'New',
        'manager': 'Manager',
        'receptionist': 'Receptionist',
        'housekeeper': 'Housekeeper',
        'chef': 'Chef',
        'active': 'Active',
        'inactive': 'Inactive'
    }
};

// Langue actuelle
let currentLanguage = localStorage.getItem('language') || 'fr';

// Fonction pour changer la langue
function changeLanguage(lang) {
    if (languages[lang]) {
        currentLanguage = lang;
        localStorage.setItem('language', lang);

        // Appliquer la direction RTL pour l'arabe
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;

        // Mettre à jour tous les éléments traduisibles
        updateTranslations();

        // Mettre à jour le sélecteur de langue
        updateLanguageSelector();
    }
}

// Fonction pour obtenir une traduction
function t(key) {
    return translations[currentLanguage][key] || translations['fr'][key] || key;
}

// Fonction pour mettre à jour tous les éléments traduisibles
function updateTranslations() {
    // Mettre à jour les éléments avec data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (element.tagName === 'INPUT' && element.type === 'placeholder') {
            element.placeholder = t(key);
        } else {
            element.textContent = t(key);
        }
    });

    // Mettre à jour les éléments avec data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        element.title = t(key);
    });

    // Mettre à jour les éléments avec data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = t(key);
    });
}

// Fonction pour créer le sélecteur de langue
function createLanguageSelector() {
    const selector = document.createElement('select');
    selector.id = 'languageSelector';
    selector.className = 'language-selector';

    Object.keys(languages).forEach(lang => {
        const option = document.createElement('option');
        option.value = lang;
        option.textContent = languages[lang];
        if (lang === currentLanguage) {
            option.selected = true;
        }
        selector.appendChild(option);
    });

    selector.addEventListener('change', (e) => {
        changeLanguage(e.target.value);
    });

    return selector;
}

// Fonction pour mettre à jour le sélecteur de langue
function updateLanguageSelector() {
    const selector = document.getElementById('languageSelector');
    if (selector) {
        selector.value = currentLanguage;
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    // Appliquer la langue actuelle
    changeLanguage(currentLanguage);

    // Créer et insérer le sélecteur de langue dans la navbar si elle existe
    const navbar = document.querySelector('.navbar-right');
    if (navbar) {
        const languageSelector = createLanguageSelector();
        navbar.insertBefore(languageSelector, navbar.firstChild);
    }
});

// Exporter les fonctions globales
window.t = t;
window.changeLanguage = changeLanguage;
