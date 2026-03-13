const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname)));

const properties = [
    { id: 1, name: 'Cozy Retreat PG', location: 'Koramangala, Bangalore', type: 'Modern 2-Sharing AC Room', price: 12500, rating: 4.8, image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80', badges: ['Featured'], amenities: ['WiFi', 'AC', 'Meals Included'], propertyType: 'pg' },
    { id: 2, name: 'Scholars Hub Hostel', location: 'North Campus, Delhi', type: 'Spacious 4-Sharing Room', price: 6500, rating: 4.5, image: 'https://images.unsplash.com/photo-1623625434462-e5e42318ae49?auto=format&fit=crop&w=600&q=80', badges: ['✓ Verified'], amenities: ['WiFi', 'Laundry', 'CCTV'], propertyType: 'hostel' },
    { id: 3, name: 'Urban Living Suites', location: 'Andheri West, Mumbai', type: 'Private Executive Room', price: 22000, rating: 4.9, image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80', badges: ['Premium'], amenities: ['AC', 'Gym Studio', 'Housekeeping'], propertyType: 'pg' },
    { id: 4, name: 'The Sapphire Stay', location: 'HSR Layout, Bangalore', type: '3-Sharing Standard Room', price: 8500, rating: 4.6, image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80', badges: ['✓ Verified'], amenities: ['WiFi', 'Power Backup', 'Meals'], propertyType: 'pg' },
    { id: 5, name: 'Zenith Hostels', location: 'Gachibowli, Hyderabad', type: 'Single Occupancy', price: 15000, rating: 4.7, image: '3.webp', badges: ['Featured'], amenities: ['AC', 'Gym', 'Laundry'], propertyType: 'hostel' },
    { id: 6, name: 'Harmony PG', location: 'Viman Nagar, Pune', type: 'Twin Sharing Room', price: 10500, rating: 4.4, image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80', badges: ['✓ Verified'], amenities: ['WiFi', 'Meals', 'Security'], propertyType: 'pg' }
];

app.get('/api/properties', (req, res) => {
    const { q, type } = req.query;
    let filteredProperties = properties;
    if (q) {
        const lowerQ = q.toLowerCase();
        filteredProperties = filteredProperties.filter(p => p.location.toLowerCase().includes(lowerQ) || p.name.toLowerCase().includes(lowerQ));
    }
    if (type && type !== 'both') {
        filteredProperties = filteredProperties.filter(p => p.propertyType === type);
    }
    res.json(filteredProperties);
});



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
