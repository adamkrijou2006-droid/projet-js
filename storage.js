/**
 * ============================================
 * GESTION DES DONNÉES - LocalStorage
 * Module de gestion du stockage local des données
 * ============================================
 */

// ============================================
// INITIALISATION DES DONNÉES
// ============================================

/**
 * Initialise les données par défaut si elles n'existent pas ou sont vides
 */
function initializeData() {
    initializeRoomsData();
    initializeGuestsData();
    initializeBookingsData();
    initializeServicesData();
    initializeStaffData();
}

// Fonction globale pour initialiser les données
window.initializeData = initializeData;

/**
 * Initialise les données des chambres
 */
function initializeRoomsData() {
    if (!localStorage.getItem('rooms') || JSON.parse(localStorage.getItem('rooms') || '[]').length === 0) {
        localStorage.setItem('rooms', JSON.stringify(getDefaultRooms()));
    }
}

/**
 * Initialise les données des clients
 */
function initializeGuestsData() {
    if (!localStorage.getItem('guests') || JSON.parse(localStorage.getItem('guests') || '[]').length === 0) {
        localStorage.setItem('guests', JSON.stringify(getDefaultGuests()));
    }
}

/**
 * Initialise les données des réservations
 */
function initializeBookingsData() {
    if (!localStorage.getItem('bookings') || JSON.parse(localStorage.getItem('bookings') || '[]').length === 0) {
        localStorage.setItem('bookings', JSON.stringify(getDefaultBookings()));
    }
}

/**
 * Initialise les données des services
 */
function initializeServicesData() {
    if (!localStorage.getItem('services') || JSON.parse(localStorage.getItem('services') || '[]').length === 0) {
        localStorage.setItem('services', JSON.stringify(getDefaultServices()));
    }
}

/**
 * Initialise les données du personnel
 */
function initializeStaffData() {
    if (!localStorage.getItem('staff') || JSON.parse(localStorage.getItem('staff') || '[]').length === 0) {
        localStorage.setItem('staff', JSON.stringify(getDefaultStaff()));
    }
}

// ========== CHAMBRES ==========

function getRooms() {
    const rooms = localStorage.getItem('rooms');
    return rooms ? JSON.parse(rooms) : [];
}

function saveRooms(rooms) {
    localStorage.setItem('rooms', JSON.stringify(rooms));
}

function addRoom(room) {
    const rooms = getRooms();
    room.id = generateId();
    rooms.push(room);
    saveRooms(rooms);
    return room;
}

function updateRoom(id, updatedRoom) {
    const rooms = getRooms();
    const index = rooms.findIndex(r => r.id === id);
    if (index !== -1) {
        rooms[index] = { ...rooms[index], ...updatedRoom };
        saveRooms(rooms);
        return rooms[index];
    }
    return null;
}

function deleteRoom(id) {
    const rooms = getRooms();
    const filtered = rooms.filter(r => r.id !== id);
    saveRooms(filtered);
}

function getRoomById(id) {
    const rooms = getRooms();
    return rooms.find(r => r.id === id);
}

// ========== CLIENTS ==========

function getGuests() {
    const guests = localStorage.getItem('guests');
    return guests ? JSON.parse(guests) : [];
}

function saveGuests(guests) {
    localStorage.setItem('guests', JSON.stringify(guests));
}

function addGuest(guest) {
    const guests = getGuests();
    guest.id = generateId();
    guests.push(guest);
    saveGuests(guests);
    return guest;
}

function updateGuest(id, updatedGuest) {
    const guests = getGuests();
    const index = guests.findIndex(g => g.id === id);
    if (index !== -1) {
        guests[index] = { ...guests[index], ...updatedGuest };
        saveGuests(guests);
        return guests[index];
    }
    return null;
}

function deleteGuest(id) {
    const guests = getGuests();
    const filtered = guests.filter(g => g.id !== id);
    saveGuests(filtered);
}

function getGuestById(id) {
    const guests = getGuests();
    return guests.find(g => g.id === id);
}

// ========== RÉSERVATIONS ==========

function getBookings() {
    const bookings = localStorage.getItem('bookings');
    return bookings ? JSON.parse(bookings) : [];
}

function saveBookings(bookings) {
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

function addBooking(booking) {
    const bookings = getBookings();
    booking.id = generateId();
    bookings.push(booking);
    saveBookings(bookings);
    return booking;
}

function updateBooking(id, updatedBooking) {
    const bookings = getBookings();
    const index = bookings.findIndex(b => b.id === id);
    if (index !== -1) {
        bookings[index] = { ...bookings[index], ...updatedBooking };
        saveBookings(bookings);
        return bookings[index];
    }
    return null;
}

function deleteBooking(id) {
    const bookings = getBookings();
    const filtered = bookings.filter(b => b.id !== id);
    saveBookings(filtered);
}

function getBookingById(id) {
    const bookings = getBookings();
    return bookings.find(b => b.id === id);
}

// ========== SERVICES ==========

function getServices() {
    const services = localStorage.getItem('services');
    return services ? JSON.parse(services) : [];
}

function saveServices(services) {
    localStorage.setItem('services', JSON.stringify(services));
}

function addService(service) {
    const services = getServices();
    service.id = generateId();
    services.push(service);
    saveServices(services);
    return service;
}

function updateService(id, updatedService) {
    const services = getServices();
    const index = services.findIndex(s => s.id === id);
    if (index !== -1) {
        services[index] = { ...services[index], ...updatedService };
        saveServices(services);
        return services[index];
    }
    return null;
}

function deleteService(id) {
    const services = getServices();
    const filtered = services.filter(s => s.id !== id);
    saveServices(filtered);
}

function getServiceById(id) {
    const services = getServices();
    return services.find(s => s.id === id);
}

// ========== PERSONNEL ==========

function getStaff() {
    const staff = localStorage.getItem('staff');
    return staff ? JSON.parse(staff) : [];
}

function saveStaff(staff) {
    localStorage.setItem('staff', JSON.stringify(staff));
}

function addStaffMember(member) {
    const staff = getStaff();
    member.id = generateId();
    staff.push(member);
    saveStaff(staff);
    return member;
}

function updateStaffMember(id, updatedMember) {
    const staff = getStaff();
    const index = staff.findIndex(s => s.id === id);
    if (index !== -1) {
        staff[index] = { ...staff[index], ...updatedMember };
        saveStaff(staff);
        return staff[index];
    }
    return null;
}

function deleteStaffMember(id) {
    const staff = getStaff();
    const filtered = staff.filter(s => s.id !== id);
    saveStaff(filtered);
}

function getStaffMemberById(id) {
    const staff = getStaff();
    return staff.find(s => s.id === id);
}

// ========== UTILITAIRES ==========

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function clearAllData() {
    localStorage.removeItem('rooms');
    localStorage.removeItem('guests');
    localStorage.removeItem('bookings');
    localStorage.removeItem('services');
    localStorage.removeItem('staff');
    initializeData();
}

// ========== DONNÉES PAR DÉFAUT ==========

function getDefaultRooms() {
    return [
        { id: '1', number: '101', type: 'simple', price: 500, status: 'available', equipments: 'WiFi, TV, Climatisation' },
        { id: '2', number: '102', type: 'simple', price: 500, status: 'occupied', equipments: 'WiFi, TV, Climatisation' },
        { id: '3', number: '201', type: 'double', price: 800, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar' },
        { id: '4', number: '202', type: 'double', price: 800, status: 'maintenance', equipments: 'WiFi, TV, Climatisation, Mini-bar' },
        { id: '5', number: '301', type: 'suite', price: 1500, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar, Jacuzzi' },
        { id: '6', number: '302', type: 'suite', price: 1500, status: 'occupied', equipments: 'WiFi, TV, Climatisation, Mini-bar, Jacuzzi' },
        { id: '7', number: '401', type: 'deluxe', price: 2500, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar, Jacuzzi, Vue mer' },
        { id: '8', number: '402', type: 'deluxe', price: 2500, status: 'available', equipments: 'WiFi, TV, Climatisation, Mini-bar, Jacuzzi, Vue mer' },
        { id: '9', number: '105', type: 'simple', price: 500, status: 'available', equipments: 'WiFi, TV, Climatisation' },
        { id: '10', number: '106', type: 'simple', price: 500, status: 'occupied', equipments: 'WiFi, TV, Climatisation' }
    ];
}

function getDefaultGuests() {
    return [
        { id: '1', firstName: 'Ahmed', lastName: 'Benali', email: 'ahmed.benali@email.com', phone: '0612345678', address: 'Casablanca', type: 'vip' },
        { id: '2', firstName: 'Fatima', lastName: 'Zahra', email: 'fatima.zahra@email.com', phone: '0623456789', address: 'Rabat', type: 'regular' },
        { id: '3', firstName: 'Youssef', lastName: 'Alami', email: 'youssef.alami@email.com', phone: '0634567890', address: 'Marrakech', type: 'new' },
        { id: '4', firstName: 'Samira', lastName: 'Idrissi', email: 'samira.idrissi@email.com', phone: '0645678901', address: 'Fès', type: 'vip' },
        { id: '5', firstName: 'Karim', lastName: 'Tazi', email: 'karim.tazi@email.com', phone: '0656789012', address: 'Tanger', type: 'regular' },
        { id: '6', firstName: 'Nadia', lastName: 'Benjelloun', email: 'nadia.benjelloun@email.com', phone: '0667890123', address: 'Agadir', type: 'new' }
    ];
}

function getDefaultBookings() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    return [
        { 
            id: '1', 
            guestId: '1',
            guestName: 'Ahmed Benali',
            roomId: '2',
            roomNumber: '102',
            checkIn: today.toISOString().split('T')[0], 
            checkOut: nextWeek.toISOString().split('T')[0], 
            numberOfGuests: 2, 
            totalPrice: 3500, 
            status: 'confirmed' 
        },
        { 
            id: '2', 
            guestId: '4',
            guestName: 'Samira Idrissi',
            roomId: '6',
            roomNumber: '302',
            checkIn: today.toISOString().split('T')[0], 
            checkOut: new Date(today.getTime() + 3*24*60*60*1000).toISOString().split('T')[0], 
            numberOfGuests: 2, 
            totalPrice: 4500, 
            status: 'confirmed' 
        },
        { 
            id: '3', 
            guestId: '3',
            guestName: 'Youssef Alami',
            roomId: '1',
            roomNumber: '101',
            checkIn: tomorrow.toISOString().split('T')[0], 
            checkOut: new Date(tomorrow.getTime() + 2*24*60*60*1000).toISOString().split('T')[0], 
            numberOfGuests: 1, 
            totalPrice: 1000, 
            status: 'pending' 
        }
    ];
}

function getDefaultServices() {
    return [
        { id: '1', name: 'Restaurant', price: 150, description: 'Petit-déjeuner buffet', availability: 'Disponible' },
        { id: '2', name: 'Spa', price: 300, description: 'Massage relaxant 1h', availability: 'Disponible' },
        { id: '3', name: 'Blanchisserie', price: 50, description: 'Service de nettoyage', availability: 'Disponible' },
        { id: '4', name: 'Room Service', price: 100, description: 'Service en chambre 24h/24', availability: 'Disponible' },
        { id: '5', name: 'Salle de Sport', price: 0, description: 'Accès gratuit pour les clients', availability: 'Disponible' },
        { id: '6', name: 'Piscine', price: 0, description: 'Piscine chauffée', availability: 'Disponible' }
    ];
}

function getDefaultStaff() {
    return [
        { id: '1', name: 'Hassan Alaoui', role: 'manager', schedule: '08:00-17:00', contact: '0661234567', status: 'active' },
        { id: '2', name: 'Nadia Benjelloun', role: 'receptionist', schedule: '08:00-16:00', contact: '0662345678', status: 'active' },
        { id: '3', name: 'Omar Fassi', role: 'receptionist', schedule: '16:00-00:00', contact: '0663456789', status: 'active' },
        { id: '4', name: 'Zineb Amrani', role: 'housekeeper', schedule: '09:00-17:00', contact: '0664567890', status: 'active' },
        { id: '5', name: 'Rachid Berrada', role: 'chef', schedule: '06:00-14:00', contact: '0665678901', status: 'active' },
        { id: '6', name: 'Laila Fassi', role: 'housekeeper', schedule: '09:00-17:00', contact: '0666789012', status: 'active' }
    ];
}

// Initialiser les données au chargement du script
initializeData();
