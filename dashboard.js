/**
 * ============================================
 * MODULE DASHBOARD
 * Gestion des statistiques et visualisations du tableau de bord
 * ============================================
 */

// ============================================
// INITIALISATION
// ============================================

/**
 * Initialise le dashboard au chargement de la page
 */
document.addEventListener('DOMContentLoaded', function() {
    // Check and initialize default data if missing
    const rooms = getRooms();
    const bookings = getBookings();
    const guests = getGuests();
    const services = getServices();
    if (rooms.length === 0 || bookings.length === 0 || guests.length === 0 || services.length === 0) {
        if (window.initializeData) {
            window.initializeData();
        }
    }

    initializeUserSession();
    displayUserInfo();
    loadKPIs();
    createCharts();
});

/**
 * Initialise la session utilisateur avec un utilisateur par défaut si nécessaire
 */
function initializeUserSession() {
    let currentUser = getCurrentUser();

    if (!currentUser) {
        // Création d'un utilisateur administrateur par défaut
        currentUser = {
            email: 'admin@hotel.com',
            name: 'Administrateur',
            role: 'admin'
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
}

/**
 * Affiche les informations de l'utilisateur connecté
 */
function displayUserInfo() {
    const currentUser = getCurrentUser();

    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userAvatar').textContent = currentUser.name.charAt(0).toUpperCase();
    }
}

// ============================================
// CALCUL DES INDICATEURS CLÉS DE PERFORMANCE (KPI)
// ============================================

/**
 * Charge et affiche tous les indicateurs clés de performance
 */
function loadKPIs() {
    // Récupération des données depuis le stockage local
    const rooms = getRooms();
    const bookings = getBookings();
    const guests = getGuests();
    const services = getServices();

    // Affichage des différents KPI
    displayTotalRooms(rooms);
    displayOccupancyRate(rooms);
    displayTodayBookings(bookings);
    displayMonthlyRevenue(bookings);
    displayActiveGuests(bookings);
    displayServicesCount(services);
}

/**
 * Affiche le nombre total de chambres
 * @param {Array} rooms - Liste des chambres
 */
function displayTotalRooms(rooms) {
    document.getElementById('totalRooms').textContent = rooms.length;
}

/**
 * Calcule et affiche le taux d'occupation des chambres
 * @param {Array} rooms - Liste des chambres
 */
function displayOccupancyRate(rooms) {
    const occupiedRooms = rooms.filter(room => room.status === 'occupied').length;
    const occupancyRate = rooms.length > 0 ? Math.round((occupiedRooms / rooms.length) * 100) : 0;
    document.getElementById('occupancyRate').textContent = occupancyRate + '%';
}

/**
 * Affiche le nombre de réservations pour aujourd'hui
 * @param {Array} bookings - Liste des réservations
 */
function displayTodayBookings(bookings) {
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = bookings.filter(booking => booking.checkIn === today).length;
    document.getElementById('todayBookings').textContent = todayBookings;
}

/**
 * Calcule et affiche les revenus du mois en cours
 * @param {Array} bookings - Liste des réservations
 */
function displayMonthlyRevenue(bookings) {
    const currentMonth = new Date().getMonth();
    const monthlyRevenue = bookings
        .filter(booking => {
            const bookingMonth = new Date(booking.checkIn).getMonth();
            return bookingMonth === currentMonth && booking.status === 'confirmed';
        })
        .reduce((sum, booking) => sum + booking.totalPrice, 0);

    document.getElementById('monthlyRevenue').textContent = monthlyRevenue.toLocaleString() + ' DH';
}

/**
 * Calcule et affiche le nombre de clients actifs
 * @param {Array} bookings - Liste des réservations
 */
function displayActiveGuests(bookings) {
    const activeGuestIds = bookings
        .filter(booking => booking.status === 'confirmed')
        .map(booking => booking.guestId);

    const uniqueActiveGuests = [...new Set(activeGuestIds)].length;
    document.getElementById('activeGuests').textContent = uniqueActiveGuests;
}

/**
 * Affiche le nombre de services disponibles
 * @param {Array} services - Liste des services
 */
function displayServicesCount(services) {
    document.getElementById('servicesCount').textContent = services.length;
}

// ============================================
// GESTION DES DONNÉES
// ============================================

/**
 * Réinitialise toutes les données de l'application
 */
function resetData() {
    const confirmed = confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données ? Cette action est irréversible.');

    if (confirmed) {
        clearAllData();
        location.reload();
    }
}

/**
 * CHART CREATION FUNCTIONS
 * Creates and configures all dashboard charts
 */

/**
 * Initialize all dashboard charts
 */
function createCharts() {
    // Ensure data is initialized if empty
    const rooms = getRooms();
    const bookings = getBookings();
    const guests = getGuests();
    const services = getServices();
    if (rooms.length === 0 || bookings.length === 0 || guests.length === 0 || services.length === 0) {
        if (window.initializeData) {
            window.initializeData();
        }
    }

    createRoomTypeChart();
    createBookingStatusChart();
    createMonthlyRevenueChart();
    createBookingTrendsChart();
    createOccupancyChart();
}

// 1. Pie Chart - Répartition des chambres par type
function createRoomTypeChart() {
    const rooms = getRooms();

    // Compter les chambres par type
    const roomTypes = {
        'simple': 0,
        'double': 0,
        'suite': 0,
        'deluxe': 0
    };

    rooms.forEach(room => {
        if (roomTypes[room.type] !== undefined) {
            roomTypes[room.type]++;
        }
    });

    // Créer les données dynamiquement, en excluant les types avec 0 chambres
    const labels = [];
    const data = [];
    const backgroundColor = [];
    const borderColor = [];

    if (roomTypes.simple > 0) {
        labels.push('Simple');
        data.push(roomTypes.simple);
        backgroundColor.push('#3b82f6');
        borderColor.push('#ffffff');
    }
    if (roomTypes.double > 0) {
        labels.push('Double');
        data.push(roomTypes.double);
        backgroundColor.push('#10b981');
        borderColor.push('#ffffff');
    }
    if (roomTypes.suite > 0) {
        labels.push('Suite');
        data.push(roomTypes.suite);
        backgroundColor.push('#f59e0b');
        borderColor.push('#ffffff');
    }
    if (roomTypes.deluxe > 0) {
        labels.push('Deluxe');
        data.push(roomTypes.deluxe);
        backgroundColor.push('#8b5cf6');
        borderColor.push('#ffffff');
    }

    const ctx = document.getElementById('roomTypeChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: backgroundColor,
                borderWidth: 2,
                borderColor: borderColor
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// 2. Donut Chart - Statut des réservations
function createBookingStatusChart() {
    const bookings = getBookings();

    // Compter les réservations par statut
    const statusCount = {
        'pending': 0,
        'confirmed': 0,
        'cancelled': 0,
        'completed': 0
    };

    bookings.forEach(booking => {
        if (statusCount[booking.status] !== undefined) {
            statusCount[booking.status]++;
        }
    });

    // Créer les données dynamiquement, en excluant les statuts avec 0 réservations
    const labels = [];
    const data = [];
    const backgroundColor = [];
    const borderColor = [];

    if (statusCount.pending > 0) {
        labels.push('En Attente');
        data.push(statusCount.pending);
        backgroundColor.push('#f59e0b');
        borderColor.push('#ffffff');
    }
    if (statusCount.confirmed > 0) {
        labels.push('Confirmée');
        data.push(statusCount.confirmed);
        backgroundColor.push('#10b981');
        borderColor.push('#ffffff');
    }
    if (statusCount.cancelled > 0) {
        labels.push('Annulée');
        data.push(statusCount.cancelled);
        backgroundColor.push('#ef4444');
        borderColor.push('#ffffff');
    }
    if (statusCount.completed > 0) {
        labels.push('Terminée');
        data.push(statusCount.completed);
        backgroundColor.push('#6b7280');
        borderColor.push('#ffffff');
    }

    const ctx = document.getElementById('bookingStatusChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: backgroundColor,
                borderWidth: 2,
                borderColor: borderColor
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// 3. Bar Chart - Revenus mensuels
function createMonthlyRevenueChart() {
    const bookings = getBookings();
    
    // Revenus par mois (6 derniers mois)
    const monthNames = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const currentMonth = new Date().getMonth();
    const revenues = new Array(6).fill(0);
    const labels = [];
    
    // Créer les labels des 6 derniers mois
    for (let i = 5; i >= 0; i--) {
        const monthIndex = (currentMonth - i + 12) % 12;
        labels.push(monthNames[monthIndex]);
    }
    
    // Calculer les revenus (données simulées pour la démo)
    revenues[0] = 15000;
    revenues[1] = 18000;
    revenues[2] = 22000;
    revenues[3] = 25000;
    revenues[4] = 20000;
    revenues[5] = bookings
        .filter(b => new Date(b.checkIn).getMonth() === currentMonth && b.status === 'confirmed')
        .reduce((sum, b) => sum + b.totalPrice, 0);
    
    const ctx = document.getElementById('monthlyRevenueChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Revenus (DH)',
                data: revenues,
                backgroundColor: '#3b82f6',
                borderColor: '#2563eb',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value.toLocaleString() + ' DH';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// 4. Line Chart - Évolution des réservations
function createBookingTrendsChart() {
    const monthNames = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const currentMonth = new Date().getMonth();
    const labels = [];
    
    // Créer les labels des 6 derniers mois
    for (let i = 5; i >= 0; i--) {
        const monthIndex = (currentMonth - i + 12) % 12;
        labels.push(monthNames[monthIndex]);
    }
    
    // Données simulées pour la démo
    const bookingData = [12, 15, 18, 22, 19, getBookings().length];
    
    const ctx = document.getElementById('bookingTrendsChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Nombre de Réservations',
                data: bookingData,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointBackgroundColor: '#10b981'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 5
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// 5. Area Chart - Taux d'occupation mensuel
function createOccupancyChart() {
    const monthNames = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const currentMonth = new Date().getMonth();
    const labels = [];
    
    // Créer les labels des 6 derniers mois
    for (let i = 5; i >= 0; i--) {
        const monthIndex = (currentMonth - i + 12) % 12;
        labels.push(monthNames[monthIndex]);
    }
    
    // Calculer le taux d'occupation actuel
    const rooms = getRooms();
    const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
    const currentOccupancy = rooms.length > 0 ? Math.round((occupiedRooms / rooms.length) * 100) : 0;
    
    // Données simulées pour la démo
    const occupancyData = [65, 70, 75, 80, 72, currentOccupancy];
    
    const ctx = document.getElementById('occupancyChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Taux d\'Occupation (%)',
                data: occupancyData,
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointBackgroundColor: '#8b5cf6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}
