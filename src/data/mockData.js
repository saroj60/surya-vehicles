export const WHATSAPP_NUMBER = '9779869207233';

export function getWhatsAppInquiryUrl(vehicleName, extraMessage = '') {
  const baseText = `Hello Chandra Surya Vehicles, I would like to inquire about the rental price and availability for the ${vehicleName}.${
    extraMessage ? ` ${extraMessage}` : ''
  }`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseText)}`;
}

export const PICKUP_LOCATIONS = [
  'Kathmandu (TIA Airport)',
  'Thamel, Kathmandu',
  'Lakeside, Pokhara',
  'Chitwan (Sauraha)',
  'Lumbini',
];

export const DROPOFF_LOCATIONS = [
  'Same as Pickup',
  'Lakeside, Pokhara',
  'Kathmandu (TIA Airport)',
  'Chitwan (Sauraha)',
];

export const PICKUP_TIMES = ['09:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '05:00 PM'];
export const RETURN_TIMES = ['10:00 AM', '02:00 PM', '06:00 PM'];

export const CAR_CATEGORIES = [
  {
    id: 'ev-mg',
    name: 'Car - EV MG',
    filterValue: 'EV Car',
    subtitle: '5-Seater Electric SUV',
    image: '/vehicles/mg-zs-ev.jpg',
    alt: 'Nepali MG ZS EV Car in Kathmandu',
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    filterValue: '4WD SUV',
    subtitle: '7-Seater 4WD Mountain SUV',
    image: '/vehicles/mahindra-scorpio.jpg',
    alt: 'Mahindra Scorpio 4WD on Nepali highway',
  },
  {
    id: 'hiace',
    name: 'Hiace',
    filterValue: 'Hiace Van',
    subtitle: '14-Seater Tourist Micro Van',
    image: '/vehicles/toyota-hiace.jpg',
    alt: 'Toyota Hiace Tourist Van in Nepal',
  },
  {
    id: 'bus',
    name: 'Bus',
    filterValue: 'Bus',
    subtitle: '35-Seater Deluxe Tourist Coach',
    image: '/vehicles/tourist-bus.jpg',
    alt: 'Nepali Deluxe Tourist Coach Bus',
  },
];

export const FEATURED_CARS = [
  {
    id: 'mg-ev',
    name: 'MG ZS EV',
    alt: 'MG ZS EV Electric Car in Nepal',
    year: 2025,
    category: 'EV Car',
    badge: { label: 'EV · Available', variant: 'orange' },
    image: '/vehicles/mg-zs-ev.jpg',
    specs: [
      { icon: 'settings', label: 'Automatic' },
      { icon: 'bolt', label: 'Electric' },
      { icon: 'airline_seat_recline_normal', label: '5 Seats' },
      { icon: 'battery_charging_full', label: '440 km range' },
    ],
    locations: ['Kathmandu (TIA Airport)', 'Thamel, Kathmandu', 'Lakeside, Pokhara', 'Chitwan (Sauraha)', 'Lumbini'],
    modes: ['self-drive', 'with-driver'],
    description:
      'All-electric MG ZS EV suited for Nepal roads, offering smooth, quiet driving, zero emissions, and fast-charging support across Kathmandu, Pokhara, and major highway corridors.',
    features: ['440 km Range', 'DC Fast Charging', 'Panoramic Sunroof', 'Zero Fuel Cost'],
  },
  {
    id: 'mahindra-scorpio',
    name: 'Mahindra Scorpio',
    alt: 'Mahindra Scorpio 4WD in Nepal',
    year: 2024,
    category: '4WD SUV',
    badge: { label: 'Only 2 Left', variant: 'warning' },
    image: '/vehicles/mahindra-scorpio.jpg',
    specs: [
      { icon: 'settings', label: 'Manual 4x4' },
      { icon: 'local_gas_station', label: 'Diesel' },
      { icon: 'airline_seat_recline_normal', label: '7 Seats' },
      { icon: 'speed', label: '15 km/L' },
    ],
    locations: ['Kathmandu (TIA Airport)', 'Thamel, Kathmandu', 'Lakeside, Pokhara', 'Chitwan (Sauraha)', 'Lumbini'],
    modes: ['self-drive', 'with-driver'],
    description:
      'Nepal’s trusted mountain workhorse. Rugged 4x4 drivetrain and high ground clearance ready for Mustang, Manang, Pokhara, and rough highway stretches.',
    features: ['4WD Low-Range', 'High Ground Clearance', '7-Passenger Cabin', 'Hill Descent Control'],
  },
  {
    id: 'toyota-hiace',
    name: 'Toyota Hiace',
    alt: 'Toyota Hiace Tourist Van in Nepal',
    year: 2023,
    category: 'Hiace Van',
    badge: { label: 'Available', variant: 'success' },
    image: '/vehicles/toyota-hiace.jpg',
    specs: [
      { icon: 'settings', label: 'Manual' },
      { icon: 'local_gas_station', label: 'Diesel' },
      { icon: 'airline_seat_recline_normal', label: '14 Seats' },
      { icon: 'speed', label: '11 km/L' },
    ],
    locations: ['Kathmandu (TIA Airport)', 'Thamel, Kathmandu', 'Lakeside, Pokhara', 'Chitwan (Sauraha)', 'Lumbini'],
    modes: ['with-driver'],
    description:
      'Spacious Nepali tourist micro van ideal for group treks, family weddings, pilgrimages to Lumbini, and airport group transfers.',
    features: ['14 Reclining Seats', 'Dual Roof AC', 'Generous Luggage Bay', 'Experienced Driver Included'],
  },
  {
    id: 'tourist-bus',
    name: 'Tourist Bus',
    alt: 'Deluxe Nepali Tourist Coach Bus',
    year: 2024,
    category: 'Bus',
    badge: { label: 'Available', variant: 'success' },
    image: '/vehicles/tourist-bus.jpg',
    specs: [
      { icon: 'settings', label: 'Manual' },
      { icon: 'local_gas_station', label: 'Diesel' },
      { icon: 'airline_seat_recline_normal', label: '35 Seats' },
      { icon: 'ac_unit', label: 'Full AC' },
    ],
    locations: ['Kathmandu (TIA Airport)', 'Thamel, Kathmandu', 'Lakeside, Pokhara', 'Chitwan (Sauraha)', 'Lumbini'],
    modes: ['with-driver'],
    description:
      'Comfortable deluxe AC Nepali tourist coach for large groups, corporate retreats, wedding guests, school trips, and intercity tours across Nepal.',
    features: ['35 Push-Back Seats', 'Full Air Conditioning', 'Large Luggage Hold', 'Experienced Driver & Helper'],
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'payments',
    title: 'Flexible Custom Rates',
    description:
      'Message us on WhatsApp for tailored daily, weekly, and route-based quotes with zero hidden fees.',
  },
  {
    icon: 'verified_user',
    title: 'Verified Vehicles',
    description:
      'Every vehicle undergoes a 40-point mechanical, brake, and tire inspection before your trip begins.',
  },
  {
    icon: 'event_available',
    title: 'Flexible Booking',
    description:
      'Modify dates, extend your trip, or cancel free up to 24 hours prior to scheduled pickup.',
  },
  {
    icon: 'badge',
    title: 'Professional Drivers',
    description:
      'Experienced, route-certified Nepali drivers familiar with mountain highways and tourist circuits.',
  },
  {
    icon: 'support_agent',
    title: '24/7 Customer Support',
    description:
      'Round-the-clock roadside assistance and live WhatsApp concierge across Kathmandu, Pokhara, and beyond.',
  },
  {
    icon: 'bolt',
    title: 'Quick WhatsApp Inquiry',
    description:
      'Check live availability and get an instant price quote straight on WhatsApp in seconds.',
  },
];

export const HOW_IT_WORKS = [
  {
    icon: 'directions_car',
    title: '1. Choose Your Vehicle',
    description:
      'Browse our Nepali EV MG, Scorpio 4WD, Hiace Van, and Deluxe Tourist Bus.',
  },
  {
    icon: 'chat',
    title: '2. Inquire on WhatsApp',
    description:
      'Tap the WhatsApp button on any vehicle to get an instant custom quote for your route and dates.',
  },
  {
    icon: 'task_alt',
    title: '3. Confirm Your Trip',
    description:
      'Finalize your booking directly with our team and meet your vehicle or driver on time.',
  },
];

export const DESTINATIONS = [
  {
    id: 'kathmandu',
    name: 'Kathmandu',
    subtitle: 'TIA Airport & Valley',
    locationFilter: 'Kathmandu (TIA Airport)',
    image: '/destinations/kathmandu.jpg',
    alt: 'Kathmandu Valley',
  },
  {
    id: 'pokhara',
    name: 'Pokhara',
    subtitle: 'Lakeside & Annapurna',
    locationFilter: 'Lakeside, Pokhara',
    image: '/destinations/pokhara.jpg',
    alt: 'Pokhara Phewa Lake',
  },
  {
    id: 'chitwan',
    name: 'Chitwan',
    subtitle: 'Safari & Terai Plains',
    locationFilter: 'Chitwan (Sauraha)',
    image: '/destinations/chitwan.jpg',
    alt: 'Chitwan National Park',
  },
  {
    id: 'lumbini',
    name: 'Lumbini',
    subtitle: 'Heritage & Peace Park',
    locationFilter: 'Lumbini',
    image: '/destinations/lumbini.jpg',
    alt: 'Lumbini Maya Devi Temple',
  },
  {
    id: 'nagarkot',
    name: 'Nagarkot',
    subtitle: 'Hilltop Sunrise View',
    locationFilter: 'Kathmandu (TIA Airport)',
    image: '/destinations/nagarkot.jpg',
    alt: 'Nagarkot Himalayan Sunrise',
  },
  {
    id: 'mustang',
    name: 'Mustang',
    subtitle: '4WD Mountain Expedition',
    locationFilter: 'Lakeside, Pokhara',
    image: '/destinations/mustang.jpg',
    alt: 'Mustang Himalayan Canyon',
  },
];

export const TESTIMONIALS = [
  {
    id: 'elena',
    name: 'Elena Hoffman',
    trip: 'Self-Drive · Kathmandu to Pokhara',
    quote:
      '"Picked up an MG ZS EV in Kathmandu and drove to Pokhara effortlessly. Fast WhatsApp response and honest service made the trip stress-free."',
    initials: 'EH',
  },
  {
    id: 'rohan',
    name: 'Rohan Adhikari',
    trip: 'Chauffeur Drive · Upper Mustang',
    quote:
      '"Booked a Mahindra Scorpio 4WD with a driver for our Mustang family trip. The vehicle was spotless and our driver knew every mountain turn."',
    initials: 'RA',
  },
  {
    id: 'vikram',
    name: 'Vikram Gurung',
    trip: 'Group Tour · Hiace & Tourist Bus',
    quote:
      '"Our organization relies on Chandra Surya Vehicles for Hiace vans and tourist buses for team retreats. Punctual pickups and reliable 24/7 support."',
    initials: 'VG',
  },
];

export const FAQS = [
  {
    id: 'faq-book',
    question: 'How do I check the price and book a vehicle?',
    answer:
      'Click the WhatsApp button on any vehicle card (EV MG, Scorpio, Hiace, or Bus) and share your pickup location, route, and dates. Our team replies quickly with availability and the best rate.',
  },
  {
    id: 'faq-docs',
    question: 'What documents are required?',
    answer:
      'For Self Drive, bring a valid Nepali Driving License or International Driving Permit (IDP) plus your Citizenship ID or Passport. Chauffeur bookings require only a valid photo ID.',
  },
  {
    id: 'faq-self-drive',
    question: 'Can I rent a car without a driver?',
    answer:
      'Yes. The MG ZS EV and Mahindra Scorpio are available for Self Drive inside Kathmandu Valley, Pokhara, and approved intercity routes. Hiace and Bus rentals include a professional driver.',
  },
  {
    id: 'faq-deposit',
    question: 'Is a security deposit required?',
    answer:
      'Self Drive rentals require a refundable security deposit confirmed during your WhatsApp booking, returned upon vehicle inspection. Chauffeur rentals require zero deposit.',
  },
  {
    id: 'faq-cancel',
    question: 'Can I cancel my booking?',
    answer:
      'Yes, cancel or reschedule free of charge up to 24 hours before your scheduled pickup time.',
  },
  {
    id: 'faq-airport',
    question: 'Do you provide airport pickup?',
    answer:
      'Yes. We offer 24/7 meet-and-greet vehicle handover and chauffeur pickups at Tribhuvan International Airport (Kathmandu) and Pokhara International Airport.',
  },
];
