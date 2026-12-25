
const sampleListings = [
    {
        title: "Cozy Beachfront Villa",
        description: "Beautiful beachfront villa with ocean views, a private balcony and relaxing interiors.",
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 4500,
        location: "Goa",
        country: "India"
    },
    {
        title: "Luxury Mountain Retreat",
        description: "A peaceful mountain home surrounded by beautiful landscapes and fresh air.",
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3500,
        location: "Manali, Himachal Pradesh",
        country: "India"
    },
    {
        title: "Modern Luxury Villa",
        description: "Spacious luxury villa featuring a swimming pool, garden and modern interiors.",
        image: {
            url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 8500,
        location: "Udaipur, Rajasthan",
        country: "India"
    },
    {
        title: "Modern City Apartment",
        description: "Beautiful modern apartment with comfortable furniture and city views.",
        image: {
            url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 2800,
        location: "Mumbai, Maharashtra",
        country: "India"
    },
    {
        title: "Minimalist Studio Apartment",
        description: "A stylish studio apartment with minimalist interiors and all essential amenities.",
        image: {
            url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 2000,
        location: "Pune, Maharashtra",
        country: "India"
    },
    {
        title: "Traditional Heritage House",
        description: "Experience traditional architecture in this beautifully designed heritage property.",
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 4200,
        location: "Jaipur, Rajasthan",
        country: "India"
    },
    {
        title: "Elegant Luxury Home",
        description: "An elegant property with beautiful interiors and spacious living areas.",
        image: {
            url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 6000,
        location: "Delhi",
        country: "India"
    },
    {
        title: "Premium Sea View Apartment",
        description: "Enjoy beautiful ocean views from this comfortable and modern apartment.",
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 5500,
        location: "Kochi, Kerala",
        country: "India"
    },
    {
        title: "Tropical Beach Escape",
        description: "A relaxing tropical getaway close to beautiful sandy beaches.",
        image: {
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 4800,
        location: "Varkala, Kerala",
        country: "India"
    },
    {
        title: "Beautiful Wooden Cottage",
        description: "A cozy wooden cottage surrounded by greenery and peaceful natural surroundings.",
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3000,
        location: "Coorg, Karnataka",
        country: "India"
    },
    {
        title: "Snow Mountain Chalet",
        description: "A beautiful mountain chalet offering scenic views and a cozy atmosphere.",
        image: {
            url: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 5200,
        location: "Gulmarg, Kashmir",
        country: "India"
    },
    {
        title: "Luxury Forest Resort",
        description: "A relaxing stay surrounded by lush forests and beautiful natural scenery.",
        image: {
            url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 7000,
        location: "Wayanad, Kerala",
        country: "India"
    },
    {
        title: "Modern Family House",
        description: "A spacious family home with comfortable bedrooms and a beautiful garden.",
        image: {
            url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 4000,
        location: "Bangalore, Karnataka",
        country: "India"
    },
    {
        title: "Luxury Poolside Stay",
        description: "Enjoy a luxurious holiday in this beautiful property with a private pool.",
        image: {
            url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 9000,
        location: "Lonavala, Maharashtra",
        country: "India"
    },
    {
        title: "Peaceful Riverside Cottage",
        description: "A peaceful cottage near the river, ideal for nature lovers and weekend trips.",
        image: {
            url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 2500,
        location: "Rishikesh, Uttarakhand",
        country: "India"
    },
    {
        title: "Royal Heritage Haveli",
        description: "Experience royal hospitality in this traditional Indian haveli.",
        image: {
            url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 5000,
        location: "Jodhpur, Rajasthan",
        country: "India"
    },
    {
        title: "Scenic Lake House",
        description: "A beautiful lakeside property with stunning views and peaceful surroundings.",
        image: {
            url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3800,
        location: "Nainital, Uttarakhand",
        country: "India"
    },
    {
        title: "Luxury Penthouse Apartment",
        description: "A premium penthouse with elegant interiors and spectacular city views.",
        image: {
            url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 7500,
        location: "Hyderabad, Telangana",
        country: "India"
    },
    {
        title: "Cozy Couple Retreat",
        description: "A romantic and comfortable getaway with beautiful interiors.",
        image: {
            url: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3200,
        location: "Mussoorie, Uttarakhand",
        country: "India"
    },
    {
        title: "Luxury Garden Villa",
        description: "A beautiful villa with landscaped gardens and modern amenities.",
        image: {
            url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 6500,
        location: "Alibaug, Maharashtra",
        country: "India"
    },
    {
        title: "Tropical Island Stay",
        description: "A beautiful holiday home offering a relaxing tropical island experience.",
        image: {
            url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 8500,
        location: "Andaman Islands",
        country: "India"
    },
    {
        title: "Elegant Urban Residence",
        description: "A modern residence with stylish furniture and a comfortable living space.",
        image: {
            url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3500,
        location: "Kolkata, West Bengal",
        country: "India"
    },
    {
        title: "Mountain View Homestay",
        description: "Enjoy panoramic mountain views from this cozy and peaceful homestay.",
        image: {
            url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 2800,
        location: "Darjeeling, West Bengal",
        country: "India"
    },
    {
        title: "Contemporary Luxury Home",
        description: "A contemporary home with stylish architecture and premium interiors.",
        image: {
            url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 6200,
        location: "Chennai, Tamil Nadu",
        country: "India"
    },
    {
        title: "Beautiful Beach House",
        description: "A relaxing beach house perfect for family holidays and weekend escapes.",
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 4500,
        location: "Pondicherry",
        country: "India"
    },
    {
        title: "Luxury Wooden Retreat",
        description: "A peaceful wooden retreat with beautiful interiors and natural surroundings.",
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 4000,
        location: "Ooty, Tamil Nadu",
        country: "India"
    },
    {
        title: "Modern Vacation Apartment",
        description: "A fully furnished apartment with a spacious bedroom and modern kitchen.",
        image: {
            url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 2200,
        location: "Noida, Uttar Pradesh",
        country: "India"
    },
    {
        title: "Peaceful Countryside Home",
        description: "Escape the busy city and enjoy a peaceful countryside holiday.",
        image: {
            url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3000,
        location: "Ranchi, Jharkhand",
        country: "India"
    },
    {
        title: "Premium Villa with Garden",
        description: "A premium villa featuring beautiful gardens and luxurious living spaces.",
        image: {
            url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 8000,
        location: "Mysore, Karnataka",
        country: "India"
    },
    {
        title: "Cozy Hillside Apartment",
        description: "A charming hillside apartment with amazing views and a peaceful atmosphere.",
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3600,
        location: "Gangtok, Sikkim",
        country: "India"
    },

    // Additional Listings

    {
        title: "Luxury Riverside Resort",
        description: "A beautiful riverside resort with breathtaking views, peaceful surroundings and premium amenities.",
        image: {
            url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 7500,
        location: "Jim Corbett, Uttarakhand",
        country: "India"
    },
    {
        title: "Modern Glass House",
        description: "A stunning glass house surrounded by nature with contemporary interiors and panoramic views.",
        image: {
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 6500,
        location: "Shimla, Himachal Pradesh",
        country: "India"
    },
    {
        title: "Beautiful Countryside Villa",
        description: "A relaxing countryside villa with a spacious garden and peaceful natural surroundings.",
        image: {
            url: "https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 5500,
        location: "Mahabaleshwar, Maharashtra",
        country: "India"
    },
    {
        title: "Oceanfront Luxury Resort",
        description: "Enjoy a memorable holiday at this luxurious oceanfront property with spectacular sea views.",
        image: {
            url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 9500,
        location: "Lakshadweep",
        country: "India"
    },
    {
        title: "Peaceful Farmhouse Stay",
        description: "A charming farmhouse offering a relaxing escape with greenery and open outdoor spaces.",
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3200,
        location: "Alwar, Rajasthan",
        country: "India"
    },
    {
        title: "Premium City Penthouse",
        description: "A stylish penthouse with modern architecture, elegant furniture and stunning city views.",
        image: {
            url: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 8200,
        location: "Gurugram, Haryana",
        country: "India"
    },
    {
        title: "Mountain Forest Cabin",
        description: "A cozy wooden cabin surrounded by tall trees and beautiful mountain landscapes.",
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 3800,
        location: "Tawang, Arunachal Pradesh",
        country: "India"
    },
    {
        title: "Luxury Swimming Pool Villa",
        description: "A premium villa with a private swimming pool, spacious rooms and beautiful outdoor spaces.",
        image: {
            url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 10000,
        location: "Baga, Goa",
        country: "India"
    },
    {
        title: "Romantic Hilltop Cottage",
        description: "A peaceful hilltop cottage offering beautiful sunset views and a cozy atmosphere.",
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 4200,
        location: "Lansdowne, Uttarakhand",
        country: "India"
    },
    {
        title: "Elegant Heritage Resort",
        description: "Experience traditional Indian hospitality in this elegant heritage-style resort.",
        image: {
            url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&auto=format&fit=crop",
            filename: "listingimage"
        },
        price: 6800,
        location: "Jaisalmer, Rajasthan",
        country: "India"
    }
];

module.exports = { data: sampleListings };
