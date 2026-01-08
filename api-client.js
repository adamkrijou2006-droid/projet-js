/**
 * ============================================
 * MODULE CLIENT API EXTERNE
 * Gestion du chargement des données initiales depuis des APIs externes
 * ============================================
 */

// ============================================
// CONSTANTES DE CONFIGURATION
// ============================================

/** URL de base pour l'API FakeStore (utilisée pour les produits/services) */
const API_BASE_URL = 'https://fakestoreapi.com';

/** URL de base pour l'API ReqRes (utilisée pour les utilisateurs) */
const REQRES_BASE_URL = 'https://reqres.in/api';

// ============================================
// CHARGEMENT DES DONNÉES INITIALES
// ============================================

/**
 * Charge les données initiales depuis les APIs externes
 * @returns {Promise<boolean>} Succès du chargement
 */
async function loadInitialData() {
    try {
        console.log('🔄 Chargement des données initiales depuis les APIs externes...');

        // Chargement parallèle des données depuis les APIs
        const users = await loadUsersFromAPI();
        const products = await loadProductsFromAPI();

        // Conversion et sauvegarde dans le stockage local
        await initializeLocalStorage(users, products);

        console.log('✅ Données initiales chargées avec succès');
        return true;

    } catch (error) {
        console.error('❌ Erreur lors du chargement des données:', error);
        // Fallback vers les données par défaut en cas d'échec
        initializeDefaultData();
        return false;
    }
}

// Charger les utilisateurs depuis ReqRes
async function loadUsersFromAPI() {
    try {
        const response = await fetch(`${REQRES_BASE_URL}/users?page=1&per_page=8`);
        if (!response.ok) throw new Error('Erreur API ReqRes');

        const data = await response.json();
        return data.data.map(user => ({
            id: `user_${user.id}`,
            email: user.email,
            name: `${user.first_name} ${user.last_name}`,
            role: user.id <= 2 ? 'admin' : 'user'
        }));
    } catch (error) {
        console.warn('⚠️ Impossible de charger les utilisateurs depuis ReqRes, utilisation des données par défaut');
        return getDefaultUsers();
    }
}

// Charger les produits depuis FakeStoreAPI
async function loadProductsFromAPI() {
    try {
        const response = await fetch(`${API_BASE_URL}/products?limit=12`);
        if (!response.ok) throw new Error('Erreur API FakeStore');

        const products = await response.json();

        // Convertir les produits en services hôteliers
        return products.map(product => ({
            id: `service_${product.id}`,
            name: product.title.length > 30 ? product.title.substring(0, 30) + '...' : product.title,
            price: Math.round(product.price * 10), // Convertir en dirhams
            description: product.description.length > 100 ? product.description.substring(0, 100) + '...' : product.description,
            availability: Math.random() > 0.2 ? 'Disponible' : 'Indisponible'
        }));
    } catch (error) {
        console.warn('⚠️ Impossible de charger les produits depuis FakeStore, utilisation des données par défaut');
        return getDefaultServices();
    }
}

// Initialiser le localStorage avec les données chargées
async function initializeLocalStorage(users, services) {
    // Utilisateurs
    localStorage.setItem('users', JSON.stringify(users));

    // Générer des chambres dynamiques
    const rooms = generateRoomsFromAPI(services.length);
    localStorage.setItem('rooms', JSON.stringify(rooms));

    // Générer des clients depuis les utilisateurs
    const guests = generateGuestsFromUsers(users);
    localStorage.setItem('guests', JSON.stringify(guests));

    // Services
    localStorage.setItem('services', JSON.stringify(services));

    // Générer des réservations
    const bookings = generateBookingsFromData(rooms, guests);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    // Personnel
    const staff = getDefaultStaff();
    localStorage.setItem('staff', JSON.stringify(staff));
}

// Générer des chambres basées sur les services disponibles
function generateRoomsFromAPI(serviceCount) {
    const roomTypes = ['simple', 'double', 'suite', 'deluxe'];
    const rooms = [];

    for (let i = 1; i <= Math.min(serviceCount + 4, 12); i++) {
        const type = roomTypes[Math.floor(Math.random() * roomTypes.length)];
        let price, equipments;

        switch (type) {
            case 'simple':
                price = 150 + Math.floor(Math.random() * 50);
                equipments = 'WiFi, TV';
                break;
            case 'double':
                price = 250 + Math.floor(Math.random() * 100);
                equipments = 'WiFi, TV, Climatisation';
                break;
            case 'suite':
                price = 500 + Math.floor(Math.random() * 200);
                equipments = 'WiFi, TV, Climatisation, Mini-bar, Balcon';
                break;
            case 'deluxe':
                price = 800 + Math.floor(Math.random() * 400);
                equipments = 'WiFi, TV, Climatisation, Mini-bar, Balcon, Jacuzzi';
                break;
        }

        rooms.push({
            id: `room_${100 + i}`,
            number: `${100 + i}`,
            type: type,
            price: price,
            status: Math.random() > 0.7 ? 'occupied' : 'available',
            equipments: equipments
        });
    }

    return rooms;
}

// Générer des clients depuis les utilisateurs API
function generateGuestsFromUsers(users) {
    const guestTypes = ['vip', 'regular', 'new'];
    const cities = ['Casablanca', 'Rabat', 'Marrakech', 'Fès', 'Tanger', 'Agadir'];

    return users.map((user, index) => ({
        id: `guest_${index + 1}`,
        firstName: user.name.split(' ')[0] || 'Prénom',
        lastName: user.name.split(' ')[1] || 'Nom',
        email: user.email,
        phone: `+212600${String(Math.floor(Math.random() * 900000) + 100000).padStart(6, '0')}`,
        address: `${cities[Math.floor(Math.random() * cities.length)]}, Maroc`,
        type: guestTypes[Math.floor(Math.random() * guestTypes.length)]
    }));
}

// Générer des réservations réalistes
function generateBookingsFromData(rooms, guests) {
    const bookings = [];
    const statuses = ['confirmed', 'pending', 'confirmed', 'confirmed']; // Plus de confirmées

    // Créer quelques réservations
    for (let i = 0; i < Math.min(rooms.length, guests.length, 8); i++) {
        const room = rooms[i];
        const guest = guests[Math.floor(Math.random() * guests.length)];
        const days = Math.floor(Math.random() * 7) + 1;
        const startDate = new Date();
        startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 30));

        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + days);

        bookings.push({
            id: `booking_${i + 1}`,
            guestId: guest.id,
            guestName: `${guest.firstName} ${guest.lastName}`,
            roomId: room.id,
            roomNumber: room.number,
            checkIn: startDate.toISOString().split('T')[0],
            checkOut: endDate.toISOString().split('T')[0],
            numberOfGuests: Math.floor(Math.random() * 4) + 1,
            totalPrice: room.price * days,
            status: statuses[Math.floor(Math.random() * statuses.length)]
        });
    }

    return bookings;
}

// ============================================
// DONNÉES PAR DÉFAUT (FALLBACK)
// ============================================

function getDefaultUsers() {
    return [
        {
            id: 'user_admin',
            email: 'admin@app.com',
            name: 'Administrateur',
            role: 'admin'
        },
        {
            id: 'user_user',
            email: 'user@app.com',
            name: 'Utilisateur',
            role: 'user'
        }
    ];
}

function getDefaultServices() {
    return [
        { id: 'service_1', name: 'Restaurant', price: 150, description: 'Petit-déjeuner buffet', availability: 'Disponible' },
        { id: 'service_2', name: 'Spa', price: 300, description: 'Massage relaxant 1h', availability: 'Disponible' },
        { id: 'service_3', name: 'Blanchisserie', price: 50, description: 'Service de nettoyage', availability: 'Disponible' },
        { id: 'service_4', name: 'Room Service', price: 100, description: 'Service en chambre 24h/24', availability: 'Disponible' },
        { id: 'service_5', name: 'Salle de Sport', price: 0, description: 'Accès gratuit pour les clients', availability: 'Disponible' },
        { id: 'service_6', name: 'Piscine', price: 0, description: 'Piscine chauffée', availability: 'Disponible' }
    ];
}

function getDefaultStaff() {
    return [
        { id: 'staff_1', name: 'Hassan Alaoui', role: 'manager', schedule: '08:00-17:00', contact: '+212600000010', status: 'active' },
        { id: 'staff_2', name: 'Nadia Benjelloun', role: 'receptionist', schedule: '08:00-16:00', contact: '+212600000011', status: 'active' },
        { id: 'staff_3', name: 'Omar Fassi', role: 'receptionist', schedule: '16:00-00:00', contact: '+212600000012', status: 'active' },
        { id: 'staff_4', name: 'Zineb Amrani', role: 'housekeeper', schedule: '09:00-17:00', contact: '+212600000013', status: 'active' },
        { id: 'staff_5', name: 'Rachid Berrada', role: 'chef', schedule: '06:00-14:00', contact: '+212600000014', status: 'active' },
        { id: 'staff_6', name: 'Laila Fassi', role: 'housekeeper', schedule: '09:00-17:00', contact: '+212600000015', status: 'active' }
    ];
}

// Initialiser avec les données par défaut si APIs échouent
function initializeDefaultData() {
    console.log('🔄 Utilisation des données par défaut...');

    localStorage.setItem('users', JSON.stringify(getDefaultUsers()));
    localStorage.setItem('rooms', JSON.stringify(getDefaultRooms()));
    localStorage.setItem('guests', JSON.stringify(getDefaultGuests()));
    localStorage.setItem('bookings', JSON.stringify(getDefaultBookings()));
    localStorage.setItem('services', JSON.stringify(getDefaultServices()));
    localStorage.setItem('staff', JSON.stringify(getDefaultStaff()));
}

// Fonctions utilitaires pour les données par défaut
function getDefaultRooms() {
    return [
        { id: 'room_101', number: '101', type: 'simple', price: 200, status: 'available', equipments: 'WiFi, TV, Climatisation' },
        { id: 'room_102', number: '102', type: 'simple', price: 200, status: 'available', equipments: 'WiFi, TV, Climatisation' },
        { id: 'room_103', number: '103', type: 'double', price: 350, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar' },
        { id: 'room_104', number: '104', type: 'double', price: 350, status: 'occupied', equipments: 'WiFi, TV, Climatisation, Mini-bar' },
        { id: 'room_201', number: '201', type: 'suite', price: 800, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar, Balcon' },
        { id: 'room_202', number: '202', type: 'suite', price: 800, status: 'maintenance', equipments: 'WiFi, TV, Climatisation, Mini-bar, Balcon' },
        { id: 'room_301', number: '301', type: 'deluxe', price: 1200, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar, Balcon, Jacuzzi' },
        { id: 'room_302', number: '302', type: 'deluxe', price: 1200, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar, Balcon, Jacuzzi' }
    ];
}

function getDefaultGuests() {
    return [
        { id: 'guest_1', firstName: 'Ahmed', lastName: 'Alaoui', email: 'ahmed.alaoui@email.com', phone: '+212600000001', address: 'Casablanca, Maroc', type: 'vip' },
        { id: 'guest_2', firstName: 'Fatima', lastName: 'Bennani', email: 'fatima.bennani@email.com', phone: '+212600000002', address: 'Rabat, Maroc', type: 'regular' },
        { id: 'guest_3', firstName: 'Samira', lastName: 'Idrissi', email: 'samira.idrissi@email.com', phone: '+212600000003', address: 'Marrakech, Maroc', type: 'regular' },
        { id: 'guest_4', firstName: 'Youssef', lastName: 'Alami', email: 'youssef.alami@email.com', phone: '+212600000004', address: 'Fès, Maroc', type: 'new' }
    ];
}

function getDefaultBookings() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    return [
        {
            id: 'booking_1',
            guestId: 'guest_1',
            guestName: 'Ahmed Alaoui',
            roomId: 'room_104',
            roomNumber: '104',
            checkIn: today.toISOString().split('T')[0],
            checkOut: new Date(today.getTime() + 3*24*60*60*1000).toISOString().split('T')[0],
            numberOfGuests: 2,
            totalPrice: 1050,
            status: 'confirmed'
        },
        {
            id: 'booking_2',
            guestId: 'guest_2',
            guestName: 'Fatima Bennani',
            roomId: 'room_201',
            roomNumber: '201',
            checkIn: tomorrow.toISOString().split('T')[0],
            checkOut: new Date(tomorrow.getTime() + 4*24*60*60*1000).toISOString().split('T')[0],
            numberOfGuests: 1,
            totalPrice: 3200,
            status: 'pending'
        },
        {
            id: 'booking_3',
            guestId: 'guest_3',
            guestName: 'Samira Idrissi',
            roomId: 'room_302',
            roomNumber: '302',
            checkIn: today.toISOString().split('T')[0],
            checkOut: new Date(today.getTime() + 2*24*60*60*1000).toISOString().split('T')[0],
            numberOfGuests: 2,
            totalPrice: 2400,
            status: 'confirmed'
        }
    ];
}

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

// Réinitialiser les données (charger à nouveau depuis APIs)
async function resetData() {
    localStorage.clear() 
    await loadInitialData();

    // Recharger la page pour appliquer les changements
    if (confirm('Données réinitialisées. Recharger la page ?')) {
        window.location.reload();
    }
}

// Vérifier si les données sont chargées
function isDataLoaded() {
    return localStorage.getItem('rooms') !== null &&
           localStorage.getItem('guests') !== null &&
           localStorage.getItem('services') !== null;
}

// Initialisation automatique au chargement
document.addEventListener('DOMContentLoaded', async function() {
    if (!isDataLoaded()) {
        await loadInitialData();
    }
});

// Exporter les fonctions globales
window.loadInitialData = loadInitialData;
window.resetData = resetData;
window.isDataLoaded = isDataLoaded;
