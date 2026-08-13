import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sampleListings = [
  // ELECTRONICS
  { 
    title: 'Casio FX-991EX ClassWiz Scientific Calculator', 
    description: 'Essential for CSE/ECE end-sem engineering exams. Perfect condition.', 
    price: 950, category: 'Electronics', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop', 
    sellerName: 'Rahul Verma', sellerPhone: '919876543210', sellerEmail: 'rahul@campus.edu' 
  },
  { 
    title: 'Pigeon 1.5L Electric Kettle for Hostel', 
    description: 'Ideal for making noodles, tea, and boiling water in hostel rooms.', 
    price: 600, category: 'Electronics', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f6?w=600&auto=format&fit=crop', 
    sellerName: 'Sneha Patel', sellerPhone: '919876543214', sellerEmail: 'sneha@campus.edu' 
  },
  { 
    title: 'Boat Rockerz 450 Bluetooth Headphones', 
    description: 'Matte black, crisp audio, 15hr battery life. Comes with charging cable.', 
    price: 800, category: 'Electronics', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop', 
    sellerName: 'Aman Gupta', sellerPhone: '919876543215', sellerEmail: 'aman@campus.edu' 
  },
  { 
    title: 'Mi 20000mAh Power Bank 3i (18W Fast Charging)', 
    description: 'Triple output port. Great for long lab hours and campus travel.', 
    price: 1100, category: 'Electronics', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1609592424109-dd9892f1b177?w=600&auto=format&fit=crop', 
    sellerName: 'Vikram Singh', sellerPhone: '919876543216', sellerEmail: 'vikram@campus.edu' 
  },
  { 
    title: 'Logitech B170 Wireless Mouse', 
    description: 'Smooth optical tracking, 2.4GHz wireless with USB mini receiver.', 
    price: 400, category: 'Electronics', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop', 
    sellerName: 'Neha Reddy', sellerPhone: '919876543217', sellerEmail: 'neha@campus.edu' 
  },
  { 
    title: 'Havells 4-Socket Extension Board with Surge Protector', 
    description: '2-meter heavy duty cord. Essential for hostel desk power setup.', 
    price: 300, category: 'Electronics', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&auto=format&fit=crop', 
    sellerName: 'Rohan Sharma', sellerPhone: '919876543218', sellerEmail: 'rohan@campus.edu' 
  },
  { 
    title: 'TP-Link N300 Wi-Fi Router for Hostel Room', 
    description: 'Single band 300Mbps router, pre-configured for campus Ethernet connection.', 
    price: 650, category: 'Electronics', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop', 
    sellerName: 'Karthik Raja', sellerPhone: '919876543219', sellerEmail: 'karthik@campus.edu' 
  },
  { 
    title: 'Rechargeable LED Desk Study Lamp', 
    description: '3 color touch dimming modes. Perfect for late night study sessions.', 
    price: 350, category: 'Electronics', condition: 'New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1534353436294-0dbd4bdac845?w=600&auto=format&fit=crop', 
    sellerName: 'Pooja Iyer', sellerPhone: '919876543220', sellerEmail: 'pooja@campus.edu' 
  },
  { 
    title: 'SanDisk Ultra 64GB USB 3.0 Pen Drive', 
    description: 'High speed transfers. Formatted and loaded with CSE lab software setups.', 
    price: 300, category: 'Electronics', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop', 
    sellerName: 'Arjun Das', sellerPhone: '919876543221', sellerEmail: 'arjun@campus.edu' 
  },
  { 
    title: 'JBL Go 3 Portable Bluetooth Speaker', 
    description: 'IP67 waterproof and dustproof. Bold style and rich JBL Pro Sound.', 
    price: 1500, category: 'Electronics', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop', 
    sellerName: 'Siddharth Rao', sellerPhone: '919876543222', sellerEmail: 'siddharth@campus.edu' 
  },

  // CYCLES & MOBILITY
  { 
    title: 'Hero Sprint 21-Speed Gear Bicycle', 
    description: 'Dual disc brakes, front suspension. Serviced last week, smooth ride.', 
    price: 3800, category: 'Cycles', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&auto=format&fit=crop', 
    sellerName: 'Ananya Sharma', sellerPhone: '919876543211', sellerEmail: 'ananya@campus.edu' 
  },
  { 
    title: 'Firefox Target 27.5T Mountain Bike', 
    description: 'Lightweight alloy frame, Shimano gears, micro-shift shifters. Excellent condition.', 
    price: 6500, category: 'Cycles', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&auto=format&fit=crop', 
    sellerName: 'Devansh Joshi', sellerPhone: '919876543223', sellerEmail: 'devansh@campus.edu' 
  },
  { 
    title: 'Hercules Roadeo Turn 26T Single Speed Cycle', 
    description: 'Sturdy steel frame, neon green accents. Great for daily campus commuting.', 
    price: 2900, category: 'Cycles', condition: 'Fair', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600&auto=format&fit=crop', 
    sellerName: 'Varun Nair', sellerPhone: '919876543224', sellerEmail: 'varun@campus.edu' 
  },
  { 
    title: 'Heavy Duty Cycle Combination Number Lock', 
    description: '4-digit resettable code lock with mounting bracket.', 
    price: 180, category: 'Cycles', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=600&auto=format&fit=crop', 
    sellerName: 'Kunal Kapoor', sellerPhone: '919876543225', sellerEmail: 'kunal@campus.edu' 
  },
  { 
    title: 'Portable Cycle Air Pump with Pressure Gauge', 
    description: 'Dual valve head for Presta and Schrader valves. Fits in backpack.', 
    price: 220, category: 'Cycles', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=600&auto=format&fit=crop', 
    sellerName: 'Sanjay Kumar', sellerPhone: '919876543226', sellerEmail: 'sanjay@campus.edu' 
  },
  { 
    title: 'BSA Ladybird Breeze 26T Pink Cycle', 
    description: 'Front basket included. Ideal for girls hostel to department commute.', 
    price: 3200, category: 'Cycles', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1505705694340-019e1e335916?w=600&auto=format&fit=crop', 
    sellerName: 'Riya Sen', sellerPhone: '919876543227', sellerEmail: 'riya@campus.edu' 
  },
  { 
    title: 'Studds Ninja Uniseal Helmet (Medium)', 
    description: 'Full face helmet, scratch resistant visor. Used for 2 months on campus scooter.', 
    price: 550, category: 'Cycles', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop', 
    sellerName: 'Aditya Roy', sellerPhone: '919876543228', sellerEmail: 'aditya@campus.edu' 
  },

  // BOOKS & TEXTBOOKS
  { 
    title: 'Higher Engineering Mathematics by B.S. Grewal (44th Ed)', 
    description: 'Must-have book for M1, M2, and M3. No highlighting inside.', 
    price: 480, category: 'Books', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop', 
    sellerName: 'Abhishek Pandey', sellerPhone: '919876543229', sellerEmail: 'abhishek@campus.edu' 
  },
  { 
    title: 'Data Structures & Algorithms in Java by Goodrich', 
    description: 'Comprehensive DSA textbook for 2nd year CSE students.', 
    price: 520, category: 'Books', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&auto=format&fit=crop', 
    sellerName: 'Karthik Reddy', sellerPhone: '919876543212', sellerEmail: 'karthik@campus.edu' 
  },
  { 
    title: 'Let Us C by Yashavant Kanetkar (18th Edition)', 
    description: 'Best book for learning C programming from scratch in 1st semester.', 
    price: 220, category: 'Books', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop', 
    sellerName: 'Deepak Mehta', sellerPhone: '919876543230', sellerEmail: 'deepak@campus.edu' 
  },
  { 
    title: 'Object Oriented Programming with C++ by E. Balagurusamy', 
    description: 'Standard college textbook for OOPs concept.', 
    price: 250, category: 'Books', condition: 'Fair', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop', 
    sellerName: 'Shweta Tiwari', sellerPhone: '919876543231', sellerEmail: 'shweta@campus.edu' 
  },
  { 
    title: 'Operating System Concepts by Silberschatz (Dinosaur Book)', 
    description: '10th international student edition. Mandatory for OS lab course.', 
    price: 450, category: 'Books', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&auto=format&fit=crop', 
    sellerName: 'Pranav Saxena', sellerPhone: '919876543232', sellerEmail: 'pranav@campus.edu' 
  },
  { 
    title: 'Introduction to Algorithms by Cormen (CLRS 3rd Ed)', 
    description: 'The holy grail of DSA and competitive programming.', 
    price: 850, category: 'Books', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&auto=format&fit=crop', 
    sellerName: 'Tanvi Agarwal', sellerPhone: '919876543233', sellerEmail: 'tanvi@campus.edu' 
  },
  { 
    title: 'GATE CSE 2026 Topic-wise Solved Papers (Made Easy)', 
    description: 'Contains 32 years of solved GATE questions with detailed explanations.', 
    price: 380, category: 'Books', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop', 
    sellerName: 'Gautam Menon', sellerPhone: '919876543234', sellerEmail: 'gautam@campus.edu' 
  },
  { 
    title: 'Digital Design by M. Morris Mano (5th Edition)', 
    description: 'Standard reference book for Digital Logic Design (DLD).', 
    price: 320, category: 'Books', condition: 'Fair', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop', 
    sellerName: 'Kavita Pillai', sellerPhone: '919876543235', sellerEmail: 'kavita@campus.edu' 
  },
  { 
    title: 'Signals and Systems by Oppenheim & Willsky', 
    description: 'ECE core course textbook. Clean pages, hardcover edition.', 
    price: 500, category: 'Books', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&auto=format&fit=crop', 
    sellerName: 'Harish Nambiar', sellerPhone: '919876543236', sellerEmail: 'harish@campus.edu' 
  },
  { 
    title: 'Python Programming Textbook (Reema Thareja)', 
    description: 'Oxford University Press textbook for Python and Problem Solving.', 
    price: 280, category: 'Books', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop', 
    sellerName: 'Simran Kaur', sellerPhone: '919876543237', sellerEmail: 'simran@campus.edu' 
  },

  // NOTES & GIVEAWAYS
  { 
    title: 'CSE 1st Year Complete Handwritten Notes Bundle', 
    description: 'Neatly organized spiral bound notes for M1, Physics, BEE, and C Programming.', 
    price: 0, category: 'Notes', condition: 'Good', type: 'Giveaway', 
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&auto=format&fit=crop', 
    sellerName: 'Aniketh Tippani', sellerPhone: '919876543238', sellerEmail: 'aniketh@campus.edu' 
  },
  { 
    title: 'End-Sem Mathematics M1 & M2 Solved Question Bank', 
    description: 'Includes 10 years of previous year university question papers solved step-by-step.', 
    price: 120, category: 'Notes', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop', 
    sellerName: 'Yash Vardhan', sellerPhone: '919876543239', sellerEmail: 'yash@campus.edu' 
  },
  { 
    title: 'Engineering Physics Lab Manual + Viva Voce Prep Guide', 
    description: 'Complete lab readings and 100+ answered viva questions.', 
    price: 0, category: 'Notes', condition: 'Good', type: 'Giveaway', 
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop', 
    sellerName: 'Bhavna Deshmukh', sellerPhone: '919876543240', sellerEmail: 'bhavna@campus.edu' 
  },
  { 
    title: 'Data Structures Quick Formula & Logic Cheat Sheets', 
    description: 'Laminated cheat sheets for Tree Traversals, Sorting Algorithms & Graph Traversals.', 
    price: 80, category: 'Notes', condition: 'New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1584697964409-3a3111f18105?w=600&auto=format&fit=crop', 
    sellerName: 'Rohan Verma', sellerPhone: '919876543241', sellerEmail: 'rohanv@campus.edu' 
  },
  { 
    title: 'Java OOPs Exam Revision Short Notes (Spiral Bound)', 
    description: 'Handmade notes covering Inheritance, Polymorphism, Exception Handling & Threads.', 
    price: 0, category: 'Notes', condition: 'Like New', type: 'Giveaway', 
    image: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&auto=format&fit=crop', 
    sellerName: 'Swati Jain', sellerPhone: '919876543242', sellerEmail: 'swati@campus.edu' 
  },
  { 
    title: 'GATE CSE Short Notes & Formula Booklets', 
    description: 'Handwritten key points covering OS, DBMS, Networks, and Compiler Design.', 
    price: 200, category: 'Notes', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop', 
    sellerName: 'Alok Mishra', sellerPhone: '919876543243', sellerEmail: 'alok@campus.edu' 
  },

  // FURNITURE
  { 
    title: 'Wooden Study Table & Ergonomic Mesh Chair Combo', 
    description: 'Fits easily in hostel rooms. Moving out of campus, urgent sale.', 
    price: 1600, category: 'Furniture', condition: 'Fair', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop', 
    sellerName: 'Priya Nair', sellerPhone: '919876543213', sellerEmail: 'priya@campus.edu' 
  },
  { 
    title: 'Foldable Bed Laptop Table with Cup Holder', 
    description: 'MDF wooden top with sturdy aluminum legs. Ideal for working from hostel bed.', 
    price: 350, category: 'Furniture', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop', 
    sellerName: 'Manish Pandey', sellerPhone: '919876543244', sellerEmail: 'manish@campus.edu' 
  },
  { 
    title: 'Single Bed Cotton Foam Mattress (6x3 ft)', 
    description: '4-inch thick density foam. Clean cover included.', 
    price: 1200, category: 'Furniture', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&auto=format&fit=crop', 
    sellerName: 'Divya Dutta', sellerPhone: '919876543245', sellerEmail: 'divya@campus.edu' 
  },
  { 
    title: '3-Tier Plastic Storage Rack for Hostel', 
    description: 'Modular lightweight shelf unit for organizing books, toiletries, and snacks.', 
    price: 300, category: 'Furniture', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop', 
    sellerName: 'Tarun Bajaj', sellerPhone: '919876543246', sellerEmail: 'tarun@campus.edu' 
  },
  { 
    title: 'Full-Length Standing Dressing Mirror (Wooden Frame)', 
    description: '4x1.5 feet free standing mirror for hostel room corner.', 
    price: 450, category: 'Furniture', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop', 
    sellerName: 'Megha Sen', sellerPhone: '919876543247', sellerEmail: 'megha@campus.edu' 
  },
  { 
    title: 'XXL Leatherette Bean Bag with Refill Beans', 
    description: 'Brown bean bag, pre-filled, super comfortable gaming/reading seat.', 
    price: 850, category: 'Furniture', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&auto=format&fit=crop', 
    sellerName: 'Karan Mehra', sellerPhone: '919876543248', sellerEmail: 'karan@campus.edu' 
  },

  // OTHER / ESSENTIALS
  { 
    title: 'Engineering Drawing Drafter & Carrying Tube', 
    description: 'Mini drafter set with scale and adjustable clamp + water-resistant drawing tube.', 
    price: 350, category: 'Other', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop', 
    sellerName: 'Siddharth V', sellerPhone: '919876543250', sellerEmail: 'siddharthv@campus.edu' 
  },
  { 
    title: 'White Chemistry Lab Coat (Size M) + Safety Goggles', 
    description: '100% cotton lab coat required for 1st year chemistry practicals.', 
    price: 250, category: 'Other', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&auto=format&fit=crop', 
    sellerName: 'Nisha Gupta', sellerPhone: '919876543251', sellerEmail: 'nisha@campus.edu' 
  },
  { 
    title: 'Yonex Muscle Power Badminton Racket Pair', 
    description: 'Aluminum frame with full cover + box of 3 nylon shuttlecocks.', 
    price: 750, category: 'Other', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop', 
    sellerName: 'Aakash Verma', sellerPhone: '919876543252', sellerEmail: 'aakash@campus.edu' 
  },
  { 
    title: 'Givson Blue Diamond Acoustic Guitar with Bag & Picks', 
    description: '41-inch acoustic guitar, low action setup, perfect for college band beginners.', 
    price: 2800, category: 'Other', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop', 
    sellerName: 'Chris Dsouza', sellerPhone: '919876543253', sellerEmail: 'chris@campus.edu' 
  },
  { 
    title: 'Pair of PVC Dumbbells (5kg x 2 = 10kg Total)', 
    description: 'Octagonal anti-roll design for hostel room workout setup.', 
    price: 500, category: 'Other', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop', 
    sellerName: 'Gurpreet Singh', sellerPhone: '919876543254', sellerEmail: 'gurpreet@campus.edu' 
  },
  { 
    title: 'Automatic USB Rechargeable Water Dispenser Pump', 
    description: 'Fits standard 20L hostel water cans. One-touch pumping.', 
    price: 200, category: 'Other', condition: 'Like New', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=600&auto=format&fit=crop', 
    sellerName: 'Anil Kumar', sellerPhone: '919876543255', sellerEmail: 'anil@campus.edu' 
  },
  { 
    title: 'SG English Willow Cricket Bat with Leather Ball', 
    description: 'Short handle size 6 bat, toe guard applied. Great for inter-hostel matches.', 
    price: 650, category: 'Other', condition: 'Fair', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop', 
    sellerName: 'Sachin Tendulkar', sellerPhone: '919876543256', sellerEmail: 'sachin@campus.edu' 
  },
  { 
    title: 'Wildcraft 45L College Backpack (Rain Cover Included)', 
    description: '3 main compartments + laptop sleeve. Water resistant fabric.', 
    price: 600, category: 'Other', condition: 'Good', type: 'Sell', 
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop', 
    sellerName: 'Suraj N', sellerPhone: '919876543258', sellerEmail: 'suraj@campus.edu' 
  }
];

async function main() {
  await prisma.listing.deleteMany();
  
  // Map and insert listings into database schema
  const formattedListings = sampleListings.map(item => ({
    title: item.title,
    description: item.description,
    price: item.price,
    category: item.category,
    condition: item.condition,
    type: item.type,
    image: item.image,
    sellerContact: `${item.sellerName} | ${item.sellerPhone}`
  }));

  for (const item of formattedListings) {
    await prisma.listing.create({ data: item });
  }
  
  console.log(`✅ Successfully re-seeded database with ${formattedListings.length} items with precise images!`);
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
