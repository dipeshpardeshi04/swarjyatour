/* ================================================================
   SWARAJYA TRAVELS — Main JS v5.0
   Full Feature Build: 3-lang, Calendar, Bookings, Tracking, etc.
   ================================================================ */
(function(){
'use strict';

/* ── STORAGE KEYS ── */
const K={
  CARS:'st_cars', PKGS:'st_packages', ENQ:'st_enquiries',
  BOOKINGS:'st_bookings', REVIEWS:'st_reviews', MAINT:'st_maint',
  POPUP_SEEN:'st_popup_seen', ABANDONED:'st_abandoned'
};

/* ── DEFAULT DATA ── */
const DEFAULT_CARS=[
  {id:'c1',name:'Maruti Swift Dzire',sub:'Sedan • AC • 4+1 Seater',emoji:'🚗',photos:[],gradient:'linear-gradient(135deg,#1a2a6c,#2e4482)',tags:['AC','4 Seater','Sedan','Fuel Efficient','GPS'],desc:'Ideal for families and couples. Comfortable sedan with AC, GPS and spacious boot.',pricing:[['Local (4 hrs/40 km)','₹700'],['Full Day (8 hrs/80 km)','₹1,200'],['Nashik → Mumbai','₹2,800'],['Nashik → Shirdi','₹1,500'],['Nashik → Pune','₹3,000'],['Per KM (extra)','₹12/km']]},
  {id:'c2',name:'Toyota Innova Crysta',sub:'MUV • AC • 6+1 Seater',emoji:'🚙',photos:[],gradient:'linear-gradient(135deg,#4a1942,#7b2d6e)',tags:['AC','6 Seater','MUV','Premium','Extra Luggage'],desc:'Best for groups. Premium MUV with extra legroom, luggage space and comfort.',pricing:[['Local (4 hrs/40 km)','₹1,200'],['Full Day (8 hrs/80 km)','₹2,000'],['Nashik → Mumbai','₹4,500'],['Nashik → Shirdi','₹2,500'],['Nashik → Pune','₹4,200'],['Per KM (extra)','₹18/km']]}
];
const DEFAULT_PKGS=[
  {id:'p1',cat:'kumbh',name:'Kumbh Mela Pilgrim Welcome Package',emoji:'🔱',badge:'Kumbh Special',duration:'Full Day (10–12 hrs)',capacity:'Up to 6 people',priceOptions: [{label: 'For 1 Day', price: '\n• Sedan: ₹3,500\n• SUV: ₹4,000\n• XUV: ₹5,500'}, {label: 'For 2 Days', price: '\n• Sedan: ₹8000-7500\n• SUV: ₹9500\n• XUV: ₹14000'}], price:'\n• Sedan: ₹3,500\n• SUV: ₹4,000\n• XUV: ₹5,500',gradient:'linear-gradient(135deg,#7b0d1e,#d62828)',desc:'Airport/railway pickup, ghat darshan, Trimbakeshwar temple, return drop.',includes:'AC car,Experienced driver,All major ghats,Trimbakeshwar darshan',photos:[]},
  {id:'p3',cat:'outdoor',name:'Nashik to Shirdi and Shani Shingnapur',emoji:'🕌',badge:'Pilgrimage',duration:'10–12 hrs',capacity:'Up to 6 people',price:'\n• Sedan: ₹4,500\n• SUV: ₹5500\n• XUV: ₹7,500',gradient:'linear-gradient(135deg,#1a5276,#2e86c1)',desc:'Full day Shirdi darshan — Sai Baba temple, Dwarkamai, Chavadi, Shani Shingnapur optional.',includes:'AC car,Driver,Return trip,Shani Shingnapur add-on',photos:[]},
  {id:'p4',cat:'outdoor',name:'Saputara Hill Station Day Trip',emoji:'⛰️',badge:'Nature',duration:'10–12 hrs',capacity:'Up to 6 people',price:'\n• Sedan: ₹3,800\n• SUV: ₹4,999\n• XUV: ₹6,500',gradient:'linear-gradient(135deg,#1e8449,#27ae60)',desc:'Saputara lake, sunrise point, garden, tribal museum.',includes:'AC car,Scenic mountain route,Flexible stops,Return',photos:[]},
  {id:'p5',cat:'outdoor',name:'Nashik Wine Country Tour',emoji:'🍷',badge:'Experience',duration:'Half or Full Day',capacity:'Up to 6 people',price:'\n• Sedan: ₹2,200\n• SUV: ₹2,800\n• XUV: ₹4,000',gradient:'linear-gradient(135deg,#6c3483,#9b59b6)',desc:"Visit Sula Vineyards, York Winery, Fratelli Wines.",includes:'AC car,Multiple winery visits,Custom timing',photos:[]},
  {id:'p6',cat:'outdoor',name:'Waterfalls & Trekking Day Trip',emoji:'💧',badge:'Trekking',duration:'8–10 hrs',capacity:'Up to 6 people',price:'\n• Sedan: ₹2,800\n• SUV: ₹3,800\n• XUV: ₹5,500',gradient:'linear-gradient(135deg,#0d7377,#14a085)',desc:'Dugarwadi waterfall, Anjaneri trek, Brahmagiri or Kalsubai.',includes:'AC car,Multiple spots,Local guide knowledge,Return',photos:[]},
  {id:'p2',cat:'kumbh',name:'Multi-Day Kumbh Mela Package',emoji:'🛕',badge:'Kumbh Special',duration:'2–3 Days',capacity:'Up to 6 people',price:'₹5,500',gradient:'linear-gradient(135deg,#922b21,#e74c3c)',desc:'Daily ghat visits, Trimbakeshwar puja, Nashik darshan, accommodation assistance.',includes:'Daily pickup/drop,All ghats,Accommodation help,Flexible timing',photos:[]},
  {id:'p7',cat:'indoor',name:'Nashik Heritage & Temple Tour',emoji:'🏛️',badge:'Local Tour',duration:'6–8 hrs',capacity:'Up to 6 people',price:'₹1,500',gradient:'linear-gradient(135deg,#7d6608,#d4ac0d)',desc:'Ramkund, Kalaram Temple, Coin Museum, Pandav Leni caves, Muktidham.',includes:'AC car,All key temples,Heritage sites,Flexible itinerary',photos:[]},
  {id:'p8',cat:'indoor',name:'Trimbakeshwar Darshan',emoji:'🛕',badge:'Pilgrimage',duration:'4–5 hrs',capacity:'Up to 6 people',price:'₹1,200',gradient:'linear-gradient(135deg,#784212,#ca6f1e)',desc:'Trimbakeshwar Jyotirlinga, Brahmagiri hill, Godavari source.',includes:'AC car,28 km from Nashik,Return included,Early morning available',photos:[]},
  {id:'p9',cat:'oneside',name:'Nashik → Mumbai Drop',emoji:'🚌',badge:'One-Way',duration:'~3 hrs',capacity:'',price:'₹2,800',gradient:'linear-gradient(135deg,#1a1a2e,#16213e)',desc:'AC cab Nashik to Mumbai (170 km). Door-to-door service.',includes:'AC car,Toll included,Luggage space,Any time pickup',photos:[]},
  {id:'p10',cat:'oneside',name:'Nashik → Pune Drop',emoji:'🚗',badge:'One-Way',duration:'~3.5 hrs',capacity:'',price:'₹3,000',gradient:'linear-gradient(135deg,#154360,#1a5276)',desc:'Direct cab Nashik to Pune (210 km).',includes:'AC car,Express highway,Luggage,Flexible pickup',photos:[]},
  {id:'p11',cat:'oneside',name:'Nashik → Shirdi Drop',emoji:'🕌',badge:'One-Way',duration:'~2 hrs',capacity:'',price:'₹1,500',gradient:'linear-gradient(135deg,#4a235a,#7d3c98)',desc:'Reliable cab Nashik to Shirdi (90 km).',includes:'AC car,On-time pickup,Any hour',photos:[]},
  {id:'p12',cat:'oneside',name:'Nashik → Aurangabad Drop',emoji:'🏯',badge:'One-Way',duration:'~4 hrs',capacity:'',price:'₹3,500',gradient:'linear-gradient(135deg,#0e3b29,#117a65)',desc:'Cab to Aurangabad — Ajanta/Ellora gateway. 240 km.',includes:'AC car,Toll included,Door-to-door',photos:[]}
];
const DEFAULT_MAINT=[
  {carId:'c1',name:'Maruti Swift Dzire',lastService:'2024-11-01',nextService:'2025-05-01',lastKm:45000,nextKm:50000,notes:'Engine oil, filter change'},
  {carId:'c2',name:'Toyota Innova Crysta',lastService:'2024-12-15',nextService:'2025-06-15',lastKm:62000,nextKm:67000,notes:'Tyre rotation, brake check'}
];

/* ── STORAGE HELPERS ── */
const get=k=>JSON.parse(localStorage.getItem(k)||'[]');
const set=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const getCars=()=>get(K.CARS);
const getPkgs=()=>get(K.PKGS);
const getEnqs=()=>get(K.ENQ);
const getBookings=()=>get(K.BOOKINGS);
const setEnqs=v=>set(K.ENQ,v);
const setBookings=v=>set(K.BOOKINGS,v);

function initStorage(){
  if(!localStorage.getItem(K.CARS)) set(K.CARS,DEFAULT_CARS);
  if(!localStorage.getItem(K.PKGS)) set(K.PKGS,DEFAULT_PKGS);
  if(!localStorage.getItem(K.ENQ))  set(K.ENQ,[]);
  if(!localStorage.getItem(K.BOOKINGS)) set(K.BOOKINGS,[]);
  if(!localStorage.getItem(K.MAINT)) set(K.MAINT,DEFAULT_MAINT);
}
initStorage();

/* ── MOBILE NAV ── */
const hamburger=document.getElementById('hamburger'),mainNav=document.getElementById('mainNav');
if(hamburger&&mainNav){
  hamburger.addEventListener('click',()=>{const o=mainNav.classList.toggle('open');hamburger.classList.toggle('open',o);hamburger.setAttribute('aria-expanded',String(o));});
  mainNav.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mainNav.classList.remove('open');hamburger.classList.remove('open');hamburger.setAttribute('aria-expanded','false');}));
}

/* ── STICKY HEADER ── */
const siteHeader=document.getElementById('siteHeader');
if(siteHeader) window.addEventListener('scroll',()=>siteHeader.classList.toggle('scrolled',window.scrollY>10),{passive:true});

/* ── 3-LANGUAGE TOGGLE (EN / मराठी / हिं) ── */
const LANG_KEYS=['en','mr','hi'];
let curLang=localStorage.getItem('st_lang')||'en';

const TRANSLATIONS = {
  en: {
    nav_home: "Home",
    nav_packages: "Packages",
    nav_car_rental: "Car Rental",
    nav_about: "About",
    nav_book: "Book Now",
    nav_contact: "Contact",
    btn_call_now: "📞 Call Now",
    topbar_available: "Available 24×7",
    topbar_loc: "📍 Nashik, Maharashtra",
    hero_2_badge: "🕌 Pilgrimage Capital of Maharashtra",
    hero_2_title: "Shirdi · Trimbakeshwar<br><span>Sacred Journeys</span>",
    hero_2_desc: "Comfortable AC cabs · Experienced local drivers · All major pilgrim sites covered from Nashik.",
    hero_2_btn1: "View Pilgrimage Tours",
    hero_2_btn2: "🚗 Book a Car",
    hero_2_loc: "🕌 Shirdi, Maharashtra",
    hero_3_badge: "🍷 India's Wine Capital",
    hero_3_title: "Vineyards · Hills ·<br><span>Weekend Getaways</span>",
    hero_3_desc: "Sula Vineyards · Saputara Hill Station · Waterfalls & Trekking — the best of Nashik's outdoors.",
    hero_3_btn1: "See Outdoor Tours",
    hero_3_btn2: "📋 Quick Enquiry",
    hero_3_loc: "🍷 Nashik Wine Country",
    hero_4_badge: "⛰️ Saputara · Western Ghats",
    hero_4_title: "Hill Stations &<br><span>Nature Escapes</span>",
    hero_4_desc: "Saputara · Waterfalls · Trekking trails — a refreshing break just 2–3 hours from Nashik.",
    hero_4_btn1: "Explore Nature Tours",
    hero_4_btn2: "💬 Book Now",
    hero_4_loc: "⛰️ Saputara, Gujarat Border",
    search_lbl_service: "Service Type",
    search_opt_all: "All Services",
    search_opt_kumbh: "Kumbh Mela Package",
    search_opt_outdoor: "Outdoor Tour",
    search_opt_local: "Local Sightseeing",
    search_opt_oneway: "One-Way Drop",
    search_opt_rental: "Car Rental",
    search_lbl_dest: "Destination",
    search_lbl_date: "Travel Date",
    btn_search: "🔍 Search",
    stat_happy_travellers: "Happy Travellers",
    stat_ac_cars: "AC Cars Available",
    stat_tour_packages: "Tour Packages",
    stat_experience: "Years Experience",
    services_label: "What We Offer",
    services_title: "Our <span>Travel Services</span>",
    services_sub: "Everything you need for a smooth, safe journey in and around Nashik",
    srv_kumbh_title: "Kumbh Mela Packages",
    srv_kumbh_desc: "Pilgrim pickup, ghat darshan, Trimbakeshwar — complete Kumbh experience",
    srv_outdoor_title: "Outdoor Tours",
    srv_outdoor_desc: "Shirdi, Saputara, wineries, waterfalls, trekking — nature & pilgrimage escapes",
    srv_local_title: "Local Sightseeing",
    srv_local_desc: "Nashik temples, heritage sites, Pandav Leni caves and more local gems",
    srv_oneway_title: "One-Way Drops",
    srv_oneway_desc: "Mumbai, Pune, Shirdi, Aurangabad — comfortable one-side trips at fair rates",
    srv_rental_title: "Car Rental",
    srv_rental_desc: "AC cars with driver. Hourly, daily or per-km packages to fit your budget",
    srv_custom_title: "Custom Enquiry",
    srv_custom_desc: "Need a custom route or group booking? We arrange anything you need",
    explore_more: "Explore <span>→</span>",
    get_in_touch: "Get in Touch <span>→</span>",
    pkg_label: "Popular Tours",
    pkg_title: "Our Top <span>Tour Packages</span>",
    pkg_sub: "Handpicked packages from Nashik — pilgrimages, adventures & day trips",
    pkg_tab_all: "✨ All Packages",
    pkg_tab_kumbh: "🔱 Kumbh Mela",
    pkg_tab_outdoor: "🏞️ Outdoor",
    pkg_tab_local: "🏛️ Local Tours",
    pkg_tab_oneway: "🛣️ One-Way Drops",
    btn_view_all_pkgs: "View All Packages →",
    kumbh_special_badge: "🔱 Kumbh Mela Special 2027",
    kumbh_h2: "Nashik Kumbh Mela 2027 — Book Your Pilgrim Package Early!",
    kumbh_desc: "Pickup · Ghat Visits · Trimbakeshwar Darshan · Accommodation Help",
    kumbh_start_lbl: "Kumbh Mela starts in:",
    kumbh_days: "Days",
    kumbh_hrs: "Hrs",
    kumbh_min: "Min",
    kumbh_sec: "Sec",
    kumbh_btn_see: "See Kumbh Packages →",
    kumbh_btn_wa: "💬 Book on WhatsApp",
    why_label: "Why Swarajya",
    why_title: "Why Travellers <span>Choose Us</span>",
    why_sub: "10+ years of serving Nashik's pilgrims and tourists with honesty and care",
    why_1_title: "Safe & Reliable",
    why_1_desc: "Well-maintained cars, experienced local driver, timely service every trip",
    why_2_title: "Transparent Pricing",
    why_2_desc: "No hidden charges. Clear, confirmed rates before you book",
    why_3_title: "Local Expert",
    why_3_desc: "Born in Nashik — we know every route, temple and shortcut",
    why_4_title: "Easy Booking",
    why_4_desc: "One WhatsApp message or phone call is all it takes",
    why_5_title: "Always On Time",
    why_5_desc: "We value your time — punctual pickup, every single time",
    why_6_title: "Pilgrim-Friendly",
    why_6_desc: "Respectful service, familiar with all major pilgrimage sites",
    enq_label: "Book Your Trip",
    enq_title: "Quick <span>Booking Enquiry</span>",
    enq_sub: "Fill in your details and we'll call you back within 30 minutes!",
    enq_tick1: "No advance payment needed",
    enq_tick2: "Local driver with 10+ years experience",
    enq_tick3: "AC cars, clean & well-maintained",
    enq_tick4: "24×7 available — call anytime",
    enq_tick5: "WhatsApp booking confirmation",
    enq_direct_call: "Call directly:",
    enq_urgency: "🔥 High demand season — Limited slots available. Book now!",
    enq_plan_title: "📋 Plan Your Trip",
    enq_lbl_name: "Your Name *",
    enq_lbl_phone: "Phone / WhatsApp *",
    enq_lbl_service: "Service Required *",
    enq_lbl_date: "Travel Date *",
    enq_lbl_pax: "Passengers",
    enq_lbl_pickup: "Pickup Location *",
    enq_lbl_dest: "Destination *",
    enq_lbl_msg: "Additional Message",
    enq_btn_submit: "Send Enquiry via WhatsApp →",
    enq_spam_note: "Your details are safe with us · No spam",
    reviews_label: "Reviews",
    reviews_title: "What Our <span>Travellers Say</span>",
    reviews_sub: "Real reviews from real passengers who travelled with Swarajya",
    blog_label: "Travel Tips",
    blog_title: "Guides & <span>Travel Tips</span>",
    blog_sub: "Plan your Nashik trip better with our expert guides",
    cta_ready: "📞 Ready to Travel?",
    cta_dont_wait: "Don't wait — <span>Book Your Trip Today!</span>",
    cta_p: "Call us or send a WhatsApp message with your travel details. We confirm in minutes — no advance payment needed.",
    cta_call_btn: "📞 Call +91-9270599596",
    cta_wa_btn: "💬 WhatsApp Now",
    cta_avail_note: "Available 24×7 · No advance · Free cancellation up to 2 hrs before",
    footer_desc: "Nashik's trusted travel partner for pilgrims, tourists and local travellers since over a decade.",
    footer_quick_links: "Quick Links",
    footer_categories: "Categories",
    footer_contact_title: "Contact Us",
    footer_loc_val: "📍 Nashik, Maharashtra 422001",
    footer_avail_val: "🕐 Available 24×7",
    footer_rights: "© 2025 Swarajya Tour & Travels, Nashik. All rights reserved.",
    sticky_call: "📞 Call Now",
    sticky_wa: "💬 WhatsApp",
    pkg_starting: "Starting",
    btn_enquire: "💬 Enquire",
    btn_call: "📞 Call",
    wa_pkg_prefix: "Hi, I want to book",
    cat_kumbh: "🔱 Kumbh Mela",
    cat_outdoor: "🏞️ Outdoor",
    cat_indoor: "🏛️ Local Sightseeing",
    cat_oneside: "🛣️ One-Way Drop",
    pkg_hero_label: "Explore Nashik",
    pkg_hero_title: "Our Tour Packages",
    pkg_hero_desc: "Pilgrimage · Adventure · Sightseeing · One-Way Drops — all starting from Nashik",
    pkg_search_ph: "Search packages… e.g. Shirdi, Kumbh, waterfall",
    pkg_custom_title: "Can't find your destination?",
    pkg_custom_desc: "We arrange custom trips too — just tell us where you want to go!",
    car_hero_label: "Car Rental with Driver - Live Availability",
    car_hero_title: "Car Rental in Nashik",
    car_hero_desc: "Clean AC cars · Experienced drivers · Live booking calendar · Transparent pricing",
    car_hero_btn_calc: "Check Availability",
    car_hiw_label: "Simple Process",
    car_hiw_title: "How to <span>Book</span>",
    car_step1_title: "Check Availability",
    car_step1_desc: "Pick your date - see which cars are free",
    car_step2_title: "Choose Your Car",
    car_step2_desc: "Dzire for small groups, Innova for large groups",
    car_step3_title: "Confirm Booking",
    car_step3_desc: "Car & driver auto-assigned, WhatsApp confirmation",
    car_step4_title: "Track Your Trip",
    car_step4_desc: "Live status from driver assignment to completion",
    car_avail_label: "Live Availability",
    car_avail_title: "Check Car <span>Availability</span>",
    car_avail_desc: "Click any date - prevents double bookings",
    car_legend_avail: "Available",
    car_legend_booked: "Fully Booked",
    car_legend_partial: "1 Car Free",
    car_legend_past: "Past",
    car_click_date_msg: "Click a date to check availability",
    car_qb_title: "Book This Date",
    car_qb_lbl_name: "Full Name *",
    car_qb_ph_name: "Your full name",
    car_qb_lbl_phone: "Phone Number *",
    car_qb_ph_phone: "10-digit mobile",
    car_qb_lbl_trip: "Destination",
    car_qb_ph_trip: "e.g. Nashik to Mumbai",
    car_qb_lbl_pax: "Passengers",
    car_qb_btn_confirm: "Confirm Booking",
    car_fleet_label: "Our Fleet",
    car_fleet_title: "Choose Your <span>Car</span>",
    car_fleet_desc: "All AC, clean & well-maintained - driven by experienced local drivers",
    car_dzire_name: "Maruti Swift Dzire",
    car_dzire_sub: "Sedan • AC • 4+1 Seater",
    car_dzire_desc: "Perfect for families & couples. Comfortable, fuel-efficient sedan with AC, GPS and spacious boot.",
    car_innova_name: "Toyota Innova Crysta",
    car_innova_sub: "MUV • AC • 6+1 Seater",
    car_innova_desc: "Ideal for groups & families. Premium MUV with extra legroom, massive luggage space and superior comfort.",
    car_tbl_th_trip: "Trip Type",
    car_tbl_th_rate: "Rate",
    car_tbl_row_local: "Local (4 hrs / 40 km)",
    car_tbl_row_full: "Full Day (8 hrs / 80 km)",
    car_tbl_row_mumbai: "Nashik to Mumbai",
    car_tbl_row_shirdi: "Nashik to Shirdi",
    car_tbl_row_pune: "Nashik to Pune",
    car_tbl_row_km: "Per KM (extra)",
    car_btn_wa: "Book on WhatsApp",
    car_btn_call: "Call Now",
    car_btn_check: "Check Date",
    car_track_label: "Live Tracking",
    car_track_title: "Track Your <span>Trip</span>",
    car_track_desc: "Enter your phone number to see your trip status",
    car_track_lbl_phone: "Your Phone Number",
    car_track_ph_phone: "10-digit mobile number",
    car_track_btn: "Track",
    car_track_stages_title: "Trip Status Stages",
    car_calc_label: "Instant Estimate",
    car_calc_title: "Fare <span>Calculator</span>",
    car_calc_desc: "Get estimated fare before booking",
    car_calc_lbl_route: "Select Route",
    car_calc_ph_route: "Choose Route",
    car_calc_lbl_dist: "Distance (km)",
    car_calc_lbl_car: "Select Car",
    car_calc_ph_car: "Choose Car",
    car_calc_lbl_pax: "Passengers",
    car_calc_ph_estimate: "Select route and car to see estimate",
    car_policy_label: "Good to Know",
    car_policy_title: "Rental <span>Policies</span>",
    car_policy_p1_title: "Minimum 4 Hours",
    car_policy_p1_desc: "Local: min 4 hrs / 40 km",
    car_policy_p2_title: "Fuel Included",
    car_policy_p2_desc: "All prices include fuel",
    car_policy_p3_title: "Toll Extra",
    car_policy_p3_desc: "Toll paid by customer",
    car_policy_p4_title: "Night Surcharge",
    car_policy_p4_desc: "11 PM - 5 AM surcharge",
    car_policy_p5_title: "Pay After Trip",
    car_policy_p5_desc: "No advance for local trips",
    car_policy_p6_title: "Free Cancel",
    car_policy_p6_desc: "Cancel 2hrs before - free",
    car_footer_desc: "Nashik trusted car rental and tour partner since over a decade.",
    car_footer_avail: "Availability",
    car_footer_track: "Track Trip",
    car_footer_services: "Services",
    car_btn_ready: "Ready to book your ride?",
    car_btn_wa_us: "WhatsApp Us",
    status_booked: "❌ Booked",
    status_available: "✅ Available",
    btn_book_this_date: "📋 Book This Date →",
    all_booked_msg: "😔 All cars booked on this date. <a href=\"tel:+919270599596\" style=\"font-weight:700;color:#c0392b;\">Call us</a> for alternatives.",
    track_current: "Current",
    track_trip_on: "Trip on",
    track_booking_id: "Booking ID",
    track_trip_details: "Trip Details",
    track_enjoyed: "🌟 <strong>Enjoyed your trip?</strong> <a href=\"https://g.page/r/swarajyatravels/review\" target=\"_blank\" style=\"color:#d62828;font-weight:700;\">Leave a Google Review →</a>",
    track_no_trips: "No trips found for this number.<br><a href=\"tel:+919270599596\" style=\"color:#d62828;font-weight:700;\">Call us: +91-9270599596</a>",
    calc_est_fare: "Estimated Fare",
    calc_note: "* Toll & parking extra. Final fare confirmed on booking.",
    btn_book_trip: "💬 Book This Trip",
    calc_select_route_car: "Select route and car to see estimate",
    "Nashik → Mumbai": "Nashik → Mumbai",
    "Nashik → Pune": "Nashik → Pune",
    "Nashik → Shirdi": "Nashik → Shirdi",
    "Nashik → Aurangabad": "Nashik → Aurangabad",
    "Nashik → Trimbakeshwar": "Nashik → Trimbakeshwar",
    "Nashik → Saputara": "Nashik → Saputara",
    "Custom": "Custom",
    pkg_p1_name: "Kumbh Mela Pilgrim Welcome Package",
    pkg_p1_desc: "Airport/railway pickup, ghat darshan, Trimbakeshwar temple, return drop.",
    pkg_p1_duration: "Full Day (10–12 hrs)",
    pkg_p1_capacity: "Up to 6 people",
    pkg_p1_badge: "Kumbh Special",
    pkg_p1_includes: "AC car,Experienced driver,All major ghats,Trimbakeshwar darshan",
    pkg_p2_name: "Multi-Day Kumbh Mela Package",
    pkg_p2_desc: "Daily ghat visits, Trimbakeshwar puja, Nashik darshan, accommodation assistance.",
    pkg_p2_duration: "2–3 Days",
    pkg_p2_capacity: "Up to 6 people",
    pkg_p2_badge: "Kumbh Special",
    pkg_p2_includes: "Daily pickup/drop,All ghats,Accommodation help,Flexible timing",
    pkg_p3_name: "Nashik to Shirdi and Shani Shingnapur",
    pkg_p3_desc: "Full day Shirdi darshan — Sai Baba temple, Dwarkamai, Chavadi, Shani Shingnapur optional.",
    pkg_p3_duration: "10–12 hrs",
    pkg_p3_capacity: "Up to 6 people",
    pkg_p3_badge: "Pilgrimage",
    pkg_p3_includes: "AC car,Driver,Return trip,Shani Shingnapur add-on",
    pkg_p4_name: "Saputara Hill Station Day Trip",
    pkg_p4_desc: "Saputara lake, sunrise point, garden, tribal museum.",
    pkg_p4_duration: "10–12 hrs",
    pkg_p4_capacity: "Up to 6 people",
    pkg_p4_badge: "Nature",
    pkg_p4_includes: "AC car,Scenic mountain route,Flexible stops,Return",
    pkg_p5_name: "Nashik Wine Country Tour",
    pkg_p5_desc: "Visit Sula Vineyards, York Winery, Fratelli Wines.",
    pkg_p5_duration: "Half or Full Day",
    pkg_p5_capacity: "Up to 6 people",
    pkg_p5_badge: "Experience",
    pkg_p5_includes: "AC car,Multiple winery visits,Custom timing",
    pkg_p6_name: "Waterfalls & Trekking Day Trip",
    pkg_p6_desc: "Dugarwadi waterfall, Anjaneri trek, Brahmagiri or Kalsubai.",
    pkg_p6_duration: "8–10 hrs",
    pkg_p6_capacity: "Up to 6 people",
    pkg_p6_badge: "Trekking",
    pkg_p6_includes: "AC car,Multiple spots,Local guide knowledge,Return",
    pkg_p7_name: "Nashik Heritage & Temple Tour",
    pkg_p7_desc: "Ramkund, Kalaram Temple, Coin Museum, Pandav Leni caves, Muktidham.",
    pkg_p7_duration: "6–8 hrs",
    pkg_p7_capacity: "Up to 6 people",
    pkg_p7_badge: "Local Tour",
    pkg_p7_includes: "AC car,All key temples,Heritage sites,Flexible itinerary",
    pkg_p8_name: "Trimbakeshwar Darshan",
    pkg_p8_desc: "Trimbakeshwar Jyotirlinga, Brahmagiri hill, Godavari source.",
    pkg_p8_duration: "4–5 hrs",
    pkg_p8_capacity: "Up to 6 people",
    pkg_p8_badge: "Pilgrimage",
    pkg_p8_includes: "AC car,28 km from Nashik,Return included,Early morning available",
    pkg_p9_name: "Nashik → Mumbai Drop",
    pkg_p9_desc: "AC cab Nashik to Mumbai (170 km). Door-to-door service.",
    pkg_p9_duration: "~3 hrs",
    pkg_p9_capacity: "",
    pkg_p9_badge: "One-Way",
    pkg_p9_includes: "AC car,Toll included,Luggage space,Any time pickup",
    pkg_p10_name: "Nashik → Pune Drop",
    pkg_p10_desc: "Direct cab Nashik to Pune (210 km).",
    pkg_p10_duration: "~3.5 hrs",
    pkg_p10_capacity: "",
    pkg_p10_badge: "One-Way",
    pkg_p10_includes: "AC car,Express highway,Luggage,Flexible pickup",
    pkg_p11_name: "Nashik → Shirdi Drop",
    pkg_p11_desc: "Reliable cab Nashik to Shirdi (90 km).",
    pkg_p11_duration: "~2 hrs",
    pkg_p11_capacity: "",
    pkg_p11_badge: "One-Way",
    pkg_p11_includes: "AC car,On-time pickup,Any hour",
    pkg_p12_name: "Nashik → Aurangabad Drop",
    pkg_p12_desc: "Cab to Aurangabad — Ajanta/Ellora gateway. 240 km.",
    pkg_p12_duration: "~4 hrs",
    pkg_p12_capacity: "",
    pkg_p12_badge: "One-Way",
    pkg_p12_includes: "AC car,Toll included,Door-to-door"
  },
  mr: {
    nav_home: "मुख्यपृष्ठ",
    nav_packages: "पॅकेजेस",
    nav_car_rental: "कार भाडे",
    nav_about: "आमच्याबद्दल",
    nav_book: "बुक करा",
    nav_contact: "संपर्क",
    btn_call_now: "📞 आत्ताच कॉल करा",
    topbar_available: "२४×७ उपलब्ध",
    topbar_loc: "📍 नाशिक, महाराष्ट्र",
    hero_2_badge: "🕌 महाराष्ट्राची तीर्थक्षेत्र राजधानी",
    hero_2_title: "शिर्डी · त्र्यंबकेश्वर<br><span>पावन यात्रा</span>",
    hero_2_desc: "आरामदायी एसी कॅब · अनुभवी स्थानिक चालक · नाशिकमधील सर्व प्रमुख तीर्थक्षेत्रे कव्हर.",
    hero_2_btn1: "तीर्थक्षेत्र टूर्स पहा",
    hero_2_btn2: "🚗 कार बुक करा",
    hero_2_loc: "🕌 शिर्डी, महाराष्ट्र",
    hero_3_badge: "🍷 भारताची वाईन कॅपिटल",
    hero_3_title: "द्राक्ष बागा · टेकड्या ·<br><span>वीकेंड ट्रिप्स</span>",
    hero_3_desc: "सुला वाईनयार्ड्स · सापुतारा हिल स्टेशन · धबधबे आणि ट्रेकिंग — नाशिकमधील सर्वोत्तम ठिकाणे.",
    hero_3_btn1: "आउटडोअर टूर्स पहा",
    hero_3_btn2: "📋 त्वरित चौकशी",
    hero_3_loc: "🍷 नाशिक वाईन कंट्री",
    hero_4_badge: "⛰️ सापुतारा · पश्चिम घाट",
    hero_4_title: "हिल स्टेशन्स आणि<br><span>निसर्ग सफर</span>",
    hero_4_desc: "सापुतारा · धबधबे · ट्रेकिंग ट्रेल — नाशिकपासून फक्त २-३ तासांवर एक फ्रेश ब्रेक.",
    hero_4_btn1: "निसर्ग टूर्स पहा",
    hero_4_btn2: "💬 आत्ताच बुक करा",
    hero_4_loc: "⛰️ सापुतारा, गुजरात सीमा",
    search_lbl_service: "सेवेचा प्रकार",
    search_opt_all: "सर्व सेवा",
    search_opt_kumbh: "कुंभमेळा पॅकेज",
    search_opt_outdoor: "आउटडोअर टूर",
    search_opt_local: "स्थानिक प्रेक्षणीय स्थळे",
    search_opt_oneway: "वन-वे ड्रॉप",
    search_opt_rental: "कार भाडे",
    search_lbl_dest: "गंतव्य स्थान",
    search_lbl_date: "प्रवासाची तारीख",
    btn_search: "🔍 शोधा",
    stat_happy_travellers: "आनंदी प्रवासी",
    stat_ac_cars: "एसी कार उपलब्ध",
    stat_tour_packages: "टूर पॅकेजेस",
    stat_experience: "वर्षांचा अनुभव",
    services_label: "आम्ही काय ऑफर करतो",
    services_title: "आमच्या <span>प्रवास सेवा</span>",
    services_sub: "नाशिक आणि आसपासच्या परिसरातील सुरळीत, सुरक्षित प्रवासासाठी सर्वकाही",
    srv_kumbh_title: "कुंभमेळा पॅकेजेस",
    srv_kumbh_desc: "भाविक पिकअप, घाट दर्शन, त्र्यंबकेश्वर — संपूर्ण कुंभमेळा अनुभव",
    srv_outdoor_title: "आउटडोअर टूर्स",
    srv_outdoor_desc: "शिर्डी, सापुतारा, वाईनयार्ड्स, धबधबे, ट्रेकिंग — निसर्ग आणि तीर्थयात्रा सफर",
    srv_local_title: "स्थानिक प्रेक्षणीय स्थळे",
    srv_local_desc: "नाशिकची मंदिरे, वारसा स्थळे, पांडवलेणी आणि इतर स्थानिक प्रेक्षणीय ठिकाणे",
    srv_oneway_title: "वन-वे ड्रॉप्स",
    srv_oneway_desc: "मुंबई, पुणे, शिर्डी, औरंगाबाद — वाजवी दरात आरामदायी वन-वे प्रवास",
    srv_rental_title: "कार भाडे",
    srv_rental_desc: "चालकासह एसी कार. तुमच्या बजेटनुसार तासांवर, दिवसांवर किंवा प्रति-किमी पॅकेजेस",
    srv_custom_title: "सानुकूल चौकशी",
    srv_custom_desc: "सानुकूल मार्ग किंवा ग्रुप बुकिंग हवी आहे? आम्ही तुमच्या गरजेनुसार व्यवस्था करू",
    explore_more: "पहा <span>→</span>",
    get_in_touch: "संपर्क साधा <span>→</span>",
    pkg_label: "लोकप्रिय टूर्स",
    pkg_title: "आमचे प्रमुख <span>टूर पॅकेजेस</span>",
    pkg_sub: "नाशिकमधील निवडक पॅकेजेस — तीर्थयात्रा, साहसी सफर आणि एकदिवसीय ट्रिप्स",
    pkg_tab_all: "✨ सर्व पॅकेजेस",
    pkg_tab_kumbh: "🔱 कुंभमेळा",
    pkg_tab_outdoor: "🏞️ आउटडोअर",
    pkg_tab_local: "🏛️ स्थानिक टूर्स",
    pkg_tab_oneway: "🛣️ वन-वे ड्रॉप्स",
    btn_view_all_pkgs: "सर्व पॅकेजेस पहा →",
    kumbh_special_badge: "🔱 कुंभमेळा विशेष २०२७",
    kumbh_h2: "नाशिक कुंभ मेळा २०२७ — आत्ताच आपले पॅकेज बुक करा!",
    kumbh_desc: "पिकअप · घाट भेटी · त्र्यंबकेश्वर दर्शन · राहण्याची मदत",
    kumbh_start_lbl: "कुंभमेळा सुरू होण्यास:",
    kumbh_days: "दिवस",
    kumbh_hrs: "तास",
    kumbh_min: "मिनिटे",
    kumbh_sec: "सेकंद",
    kumbh_btn_see: "कुंभमेळा पॅकेजेस पहा →",
    kumbh_btn_wa: "💬 WhatsApp वर बुक करा",
    why_label: "स्वराज्या का?",
    why_title: "प्रवासी <span>आम्हाला का निवडतात</span>",
    why_sub: "नाशिकमधील भाविक आणि पर्यटकांची १०+ वर्षांहून अधिक काळ प्रामाणिकपणे सेवा",
    why_1_title: "सुरक्षित आणि विश्वासू",
    why_1_desc: "व्यवस्थित कार, अनुभवी स्थानिक ड्रायव्हर, प्रत्येक प्रवासात वेळेवर सेवा",
    why_2_title: "पारदर्शक दर",
    why_2_desc: "कोणतेही छुपे शुल्क नाही. बुकिंग करण्यापूर्वी स्पष्ट आणि निश्चित दर",
    why_3_title: "स्थानिक तज्ज्ञ",
    why_3_desc: "नाशिकमध्ये जन्मलेले — आम्हाला प्रत्येक मार्ग, मंदिर आणि शॉर्टकट माहित आहे",
    why_4_title: "सुलभ बुकिंग",
    why_4_desc: "फक्त एक WhatsApp संदेश किंवा फोन कॉल पुरेसा आहे",
    why_5_title: "नेहमी वेळेवर",
    why_5_desc: "आम्ही तुमच्या वेळेची कदर करतो — प्रत्येक वेळी वेळेवर पिकअप",
    why_6_title: "भाविकांसाठी अनुकूल",
    why_6_desc: "आदरयुक्त सेवा, सर्व प्रमुख तीर्थक्षेत्रांची संपूर्ण माहिती",
    enq_label: "तुमचा प्रवास बुक करा",
    enq_title: "त्वरित <span>बुकिंग चौकशी</span>",
    enq_sub: "तुमची माहिती भरा आणि आम्ही ३० मिनिटांत तुम्हाला कॉल करू!",
    enq_tick1: "कोणत्याही आगाऊ पैशांची गरज नाही",
    enq_tick2: "१०+ वर्षे दांडगा अनुभव असलेला स्थानिक ड्रायव्हर",
    enq_tick3: "स्वच्छ आणि व्यवस्थित एसी कार",
    enq_tick4: "२४x७ उपलब्ध — कधीही कॉल करा",
    enq_tick5: "WhatsApp वर बुकिंगची खात्री",
    enq_direct_call: "थेट कॉल करा:",
    enq_urgency: "🔥 गर्दीचा हंगाम — मोजक्या जागा उपलब्ध. आत्ताच बुक करा!",
    enq_plan_title: "📋 प्रवासाचे नियोजन करा",
    enq_lbl_name: "तुमचे नाव *",
    enq_lbl_phone: "फोन / WhatsApp *",
    enq_lbl_service: "आवश्यक सेवा *",
    enq_lbl_date: "प्रवासाची तारीख *",
    enq_lbl_pax: "प्रवासी संख्या",
    enq_lbl_pickup: "पिकअप ठिकाण *",
    enq_lbl_dest: "गंतव्य स्थान *",
    enq_lbl_msg: "अतिरिक्त संदेश",
    enq_btn_submit: "WhatsApp द्वारे चौकशी पाठवा →",
    enq_spam_note: "तुमची माहिती आमच्याकडे सुरक्षित आहे · नो स्पॅम",
    reviews_label: "प्रतिक्रिया",
    reviews_title: "प्रवाशांचे <span>अभिप्राय</span>",
    reviews_sub: "स्वराज्यासोबत प्रवास केलेल्या प्रवाशांचे खरे अभिप्राय",
    blog_label: "प्रवास टिप्स",
    blog_title: "मार्गदर्शक आणि <span>प्रवास टिप्स</span>",
    blog_sub: "आमच्या तज्ज्ञ मार्गदर्शकांसह तुमच्या नाशिक प्रवासाचे उत्तम नियोजन करा",
    cta_ready: "📞 प्रवासासाठी तयार आहात?",
    cta_dont_wait: "वाट पाहू नका — <span>आजच बुक करा!</span>",
    cta_p: "तुमच्या प्रवासाच्या तपशिलांसह आम्हाला कॉल करा किंवा WhatsApp संदेश पाठवा. आम्ही काही मिनिटांत बुकिंग करू — आगाऊ पैसे देण्याची गरज नाही.",
    cta_call_btn: "📞 कॉल करा +91-9270599596",
    cta_wa_btn: "💬 आत्ताच WhatsApp करा",
    cta_avail_note: "२४x७ उपलब्ध · कोणतीही आगाऊ रक्कम नाही · २ तास आधीपर्यंत मोफत रद्द करा",
    footer_desc: "गेल्या दशकभराहून अधिक काळ भाविक, पर्यटक आणि स्थानिक प्रवाशांसाठी नाशिकचा सर्वात विश्वासू ट्रॅव्हल पार्टनर.",
    footer_quick_links: "जलद लिंक्स",
    footer_categories: "श्रेणी",
    footer_contact_title: "आमच्याशी संपर्क साधा",
    footer_loc_val: "📍 नाशिक, महाराष्ट्र ४२२००१",
    footer_avail_val: "🕐 २४x७ उपलब्ध",
    footer_rights: "© २०२५ स्वराज्या टूर अँड ट्रॅव्हल्स, नाशिक. सर्व हक्क राखीव.",
    sticky_call: "📞 कॉल करा",
    sticky_wa: "💬 WhatsApp",
    pkg_starting: "सुरवात",
    btn_enquire: "💬 चौकशी करा",
    btn_call: "📞 कॉल करा",
    wa_pkg_prefix: "नमस्कार, मला हे टूर पॅकेज बुक करायचे आहे:",
    cat_kumbh: "🔱 कुंभमेळा",
    cat_outdoor: "🏞️ आउटडोअर",
    cat_indoor: "🏛️ स्थानिक टूर्स",
    cat_oneside: "🛣️ वन-वे ड्रॉप",
    pkg_hero_label: "नाशिकचा शोध घ्या",
    pkg_hero_title: "आमचे टूर पॅकेजेस",
    pkg_hero_desc: "तीर्थयात्रा · साहसी सफर · प्रेक्षणीय स्थळे · वन-वे ड्रॉप्स — सर्व नाशिकमधून सुरू",
    pkg_search_ph: "पॅकेजेस शोधा… उदा. शिर्डी, कुंभमेळा, धबधबा",
    pkg_custom_title: "तुमचे गंतव्य स्थान सापडले नाही?",
    pkg_custom_desc: "आम्ही सानुकूल सहलींचीही व्यवस्था करतो — फक्त आम्हाला सांगा तुम्हाला कुठे जायचे आहे!",
    car_hero_label: "चालकासह कार भाडे - थेट उपलब्धता",
    car_hero_title: "नाशिकमध्ये कार भाडे सेवा",
    car_hero_desc: "स्वच्छ एसी कार · अनुभवी ड्रायव्हर्स · लाईव्ह बुकिंग कॅलेंडर · पारदर्शक दर",
    car_hero_btn_calc: "उपलब्धता तपासा",
    car_hiw_label: "सुलभ प्रक्रिया",
    car_hiw_title: "कसे <span>बुक करावे</span>",
    car_step1_title: "उपलब्धता तपासा",
    car_step1_desc: "तुमची प्रवासाची तारीख निवडा - कोणत्या कार मोकळ्या आहेत ते पहा",
    car_step2_title: "तुमची कार निवडा",
    car_step2_desc: "लहान ग्रूपसाठी डिझायर, मोठ्या ग्रूपसाठी इनोव्हा",
    car_step3_title: "बुकिंगची खात्री करा",
    car_step3_desc: "कार आणि ड्रायव्हर ऑटो-असाइन, WhatsApp वर निश्चिती",
    car_step4_title: "प्रवासाचा मागोवा घ्या",
    car_step4_desc: "ड्रायव्हर नेमणुकीपासून प्रवास पूर्ण होईपर्यंत थेट स्थिती",
    car_avail_label: "थेट उपलब्धता",
    car_avail_title: "कारची <span>उपलब्धता तपासा</span>",
    car_avail_desc: "कोणत्याही तारखेवर क्लिक करा - डबल बुकिंग टाळा",
    car_legend_avail: "उपलब्ध",
    car_legend_booked: "पूर्ण बुक",
    car_legend_partial: "१ कार शिल्लक",
    car_legend_past: "भूतकाळ",
    car_click_date_msg: "उपलब्धता तपासण्यासाठी तारखेवर क्लिक करा",
    car_qb_title: "ही तारीख बुक करा",
    car_qb_lbl_name: "पूर्ण नाव *",
    car_qb_ph_name: "तुमचे पूर्ण नाव",
    car_qb_lbl_phone: "फोन नंबर *",
    car_qb_ph_phone: "१०-अंकी मोबाईल नंबर",
    car_qb_lbl_trip: "गंतव्य स्थान",
    car_qb_ph_trip: "उदा. नाशिक ते मुंबई",
    car_qb_lbl_pax: "प्रवासी",
    car_qb_btn_confirm: "बुकिंग निश्चित करा",
    car_fleet_label: "आमचा ताफा",
    car_fleet_title: "तुमची <span>कार निवडा</span>",
    car_fleet_desc: "सर्व एसी, स्वच्छ आणि उत्तम देखभाल केलेल्या गाड्या - अनुभवी स्थानिक ड्रायव्हर्सद्वारे चालवल्या जातात",
    car_dzire_name: "मारुती स्विफ्ट डिझायर",
    car_dzire_sub: "सेडान • एसी • ४+१ सीटर",
    car_dzire_desc: "कुटुंब आणि जोडप्यांसाठी योग्य. एसी, जीपीएस आणि प्रशस्त बूट स्पेससह आरामदायी, इंधन-कार्यक्षम सेडान.",
    car_innova_name: "टोयोटा इनोव्हा क्रिस्टा",
    car_innova_sub: "एमयूव्ही • एसी • ६+१ सीटर",
    car_innova_desc: "मोठ्या ग्रूपसाठी सर्वोत्तम. जास्त लेगरूम, मोठी लगेज स्पेस आणि उत्कृष्ट आरामासह प्रीमियम एमयूव्ही.",
    car_tbl_th_trip: "प्रवासाचा प्रकार",
    car_tbl_th_rate: "दर",
    car_tbl_row_local: "स्थानिक (४ तास / ४० किमी)",
    car_tbl_row_full: "पूर्ण दिवस (८ तास / ८० किमी)",
    car_tbl_row_mumbai: "नाशिक ते मुंबई",
    car_tbl_row_shirdi: "नाशिक ते शिर्डी",
    car_tbl_row_pune: "नाशिक ते पुणे",
    car_tbl_row_km: "प्रति किमी (अतिरिक्त)",
    car_btn_wa: "WhatsApp वर बुक करा",
    car_btn_call: "कॉल करा",
    car_btn_check: "तारीख तपासा",
    car_track_label: "थेट ट्रॅकिंग",
    car_track_title: "प्रवासाचा <span>मागोवा घ्या</span>",
    car_track_desc: "तुमच्या ट्रिपची स्थिती पाहण्यासाठी तुमचा फोन नंबर प्रविष्ट करा",
    car_track_lbl_phone: "तुमचा फोन नंबर",
    car_track_ph_phone: "१०-अंकी मोबाईल नंबर",
    car_track_btn: "शोधा",
    car_track_stages_title: "प्रवासाचे टप्पे",
    car_calc_label: "झटपट अंदाज",
    car_calc_title: "भाडे <span>कॅल्क्युलेटर</span>",
    car_calc_desc: "बुकिंग करण्यापूर्वी अंदाजे भाडे मिळवा",
    car_calc_lbl_route: "मार्ग निवडा",
    car_calc_ph_route: "मार्ग निवडा",
    car_calc_lbl_dist: "अंतर (किमी)",
    car_calc_lbl_car: "कार निवडा",
    car_calc_ph_car: "कार निवडा",
    car_calc_lbl_pax: "प्रवासी संख्या",
    car_calc_ph_estimate: "अंदाजे भाडे पाहण्यासाठी मार्ग आणि कार निवडा",
    car_policy_label: "माहिती असावे",
    car_policy_title: "भाडे <span>नियम व अटी</span>",
    car_policy_p1_title: "किमान ४ तास",
    car_policy_p1_desc: "स्थानिक: किमान ४ तास / ४० किमी",
    car_policy_p2_title: "इंधन समाविष्ट",
    car_policy_p2_desc: "सर्व दरांमध्ये इंधन समाविष्ट आहे",
    car_policy_p3_title: "टोल अतिरिक्त",
    car_policy_p3_desc: "टोल ग्राहकाद्वारे दिला जाईल",
    car_policy_p4_title: "नाईट चार्ज",
    car_policy_p4_desc: "रात्री ११ ते पहाटे ५ दरम्यान अतिरिक्त शुल्क",
    car_policy_p5_title: "प्रवासांनंतर पेमेंट",
    car_policy_p5_desc: "स्थानिक सहलींसाठी आगाऊ रक्कम नाही",
    car_policy_p6_title: "मोफत रद्द करणे",
    car_policy_p6_desc: "२ तास आधी रद्द केल्यास शुल्क नाही",
    car_footer_desc: "गेल्या दशकाहून अधिक काळापासून नाशिकची विश्वासू कार भाडे आणि टूर पार्टनर.",
    car_footer_avail: "उपलब्धता",
    car_footer_track: "प्रवास मागोवा",
    car_footer_services: "सेवा",
    car_btn_ready: "प्रवासासाठी तयार आहात?",
    car_btn_wa_us: "आम्हाला WhatsApp करा",
    status_booked: "❌ बुक आहे",
    status_available: "✅ उपलब्ध",
    btn_book_this_date: "📋 ही तारीख बुक करा →",
    all_booked_msg: "😔 या तारखेला सर्व गाड्या बुक आहेत. पर्यायांसाठी आम्हाला <a href=\"tel:+919270599596\" style=\"font-weight:700;color:#c0392b;\">कॉल करा</a>.",
    track_current: "सध्याची स्थिती",
    track_trip_on: "प्रवास तारीख",
    track_booking_id: "बुकिंग आयडी",
    track_trip_details: "प्रवास तपशील",
    track_enjoyed: "🌟 <strong>प्रवास आवडला का?</strong> <a href=\"https://g.page/r/swarajyatravels/review\" target=\"_blank\" style=\"color:#d62828;font-weight:700;\">गुगलवर रिव्ह्यू द्या →</a>",
    track_no_trips: "या नंबरसाठी कोणतीही ट्रिप आढळली नाही.<br><a href=\"tel:+919270599596\" style=\"color:#d62828;font-weight:700;\">आम्हाला कॉल करा: +91-9270599596</a>",
    calc_est_fare: "अंदाजे भाडे",
    calc_note: "* टोल आणि पार्किंग अतिरिक्त. बुकिंगच्या वेळी अंतिम भाडे निश्चित केले जाईल.",
    btn_book_trip: "💬 ही ट्रिप बुक करा",
    calc_select_route_car: "अंदाजे भाडे पाहण्यासाठी मार्ग आणि कार निवडा",
    "Nashik → Mumbai": "नाशिक → मुंबई",
    "Nashik → Pune": "नाशिक → पुणे",
    "Nashik → Shirdi": "नाशिक → शिर्डी",
    "Nashik → Aurangabad": "नाशिक → औरंगाबाद",
    "Nashik → Trimbakeshwar": "नाशिक → त्र्यंबकेश्वर",
    "Nashik → Saputara": "नाशिक → सापुतारा",
    "Custom": "सानुकूल (इतर)",
    pkg_p1_name: "कुंभमेळा भाविक स्वागत पॅकेज",
    pkg_p1_desc: "विमानतळ/रेल्वे स्थानक पिकअप, घाट दर्शन, त्र्यंबकेश्वर मंदिर आणि रिटर्न ड्रॉप.",
    pkg_p1_duration: "पूर्ण दिवस (१०-१२ तास)",
    pkg_p1_capacity: "६ लोकांपर्यंत",
    pkg_p1_badge: "कुंभ विशेष",
    pkg_p1_includes: "एसी कार,अनुभवी ड्रायव्हर,सर्व प्रमुख घाट,त्र्यंबकेश्वर दर्शन",
    pkg_p2_name: "बहु-दिवसीय कुंभमेळा पॅकेज",
    pkg_p2_desc: "दररोज घाटांना भेट, त्र्यंबकेश्वर पूजा, नाशिक दर्शन आणि राहण्यासाठी मदत.",
    pkg_p2_duration: "२–३ दिवस",
    pkg_p2_capacity: "६ लोकांपर्यंत",
    pkg_p2_badge: "कुंभ विशेष",
    pkg_p2_includes: "दररोज पिकअप/ड्रॉप,सर्व घाट,राहण्यास मदत,लवचिक वेळ",
    pkg_p3_name: "नाशिक ते शिर्डी एक दिवसीय टूर",
    pkg_p3_desc: "संपूर्ण दिवस शिर्डी दर्शन — साईबाबा मंदिर, द्वारकामाई, चावडी, शनी शिंगणापूर ऐच्छिक.",
    pkg_p3_duration: "१०–१२ तास",
    pkg_p3_capacity: "६ लोकांपर्यंत",
    pkg_p3_badge: "तीर्थयात्रा",
    pkg_p3_includes: "एसी कार,ड्रायव्हर,रिटर्न ट्रिप,शनी शिंगणापूर पर्याय",
    pkg_p4_name: "सापुतारा हिल स्टेशन डे ट्रिप",
    pkg_p4_desc: "सापुतारा तलाव, सनराईज पॉईंट, गार्डन, ट्रायबल म्युझियम.",
    pkg_p4_duration: "१०–१२ तास",
    pkg_p4_capacity: "६ लोकांपर्यंत",
    pkg_p4_badge: "निसर्ग",
    pkg_p4_includes: "एसी कार,सुंदर डोंगरी रस्ता,लवचिक थांबे,रिटर्न ट्रिप",
    pkg_p5_name: "नाशिक वाईन कंट्री टूर",
    pkg_p5_desc: "सुला वाईनयार्ड्स, यॉर्क वायनरी, फ्रेटेली वाईन्सला भेट.",
    pkg_p5_duration: "अर्धा किंवा पूर्ण दिवस",
    pkg_p5_capacity: "६ लोकांपर्यंत",
    pkg_p5_badge: "अनुभव",
    pkg_p5_includes: "एसी कार,अनेक वाईनरींना भेटी,लवचिक वेळ",
    pkg_p6_name: "धबधबे आणि ट्रेकिंग डे ट्रिप",
    pkg_p6_desc: "दुगरवाडी धबधबा, अंजनेरी ट्रेक, ब्रह्मगिरी किंवा कळसूबाई.",
    pkg_p6_duration: "८–१० तास",
    pkg_p6_capacity: "६ लोकांपर्यंत",
    pkg_p6_badge: "ट्रेकिंग",
    pkg_p6_includes: "एसी कार,अनेक प्रेक्षणीय ठिकाणे,स्थानिक ड्रायव्हर माहिती,रिटर्न",
    pkg_p7_name: "नाशिक हेरिटेज आणि मंदिर टूर",
    pkg_p7_desc: "रामकुंड, काळाराम मंदिर, कॉइन म्युझियम, पांडवलेणी, मुक्तीधाम.",
    pkg_p7_duration: "६–८ तास",
    pkg_p7_capacity: "६ लोकांपर्यंत",
    pkg_p7_badge: "स्थानिक टूर",
    pkg_p7_includes: "एसी कार,सर्व महत्त्वाचे मंदिरे,वारसा स्थळे,लवचिक मार्ग",
    pkg_p8_name: "त्र्यंबकेश्वर दर्शन",
    pkg_p8_desc: "त्र्यंबकेश्वर ज्योतिर्लिंग, ब्रह्मगिरी टेकडी, गोदावरी उगमस्थान.",
    pkg_p8_duration: "४–५ तास",
    pkg_p8_capacity: "६ लोकांपर्यंत",
    pkg_p8_badge: "तीर्थयात्रा",
    pkg_p8_includes: "एसी कार,नाशिकपासून २८ किमी,रिटर्न समाविष्ट,पहाटे उपलब्ध",
    pkg_p9_name: "नाशिक → मुंबई ड्रॉप",
    pkg_p9_desc: "नाशिक ते मुंबई एसी कॅब (१७० किमी). डोअर-टू-डोअर सेवा.",
    pkg_p9_duration: "~३ तास",
    pkg_p9_capacity: "",
    pkg_p9_badge: "वन-वे",
    pkg_p9_includes: "एसी कार,टोल समाविष्ट,सामान ठेवण्यास जागा,कधीही पिकअप",
    pkg_p10_name: "नाशिक → पुणे ड्रॉप",
    pkg_p10_desc: "थेट एसी कॅब नाशिक ते पुणे (२१० किमी).",
    pkg_p10_duration: "~३.५ तास",
    pkg_p10_capacity: "",
    pkg_p10_badge: "वन-वे",
    pkg_p10_includes: "एसी कार,एक्सप्रेस हायवे,सामान जागा,लवचिक पिकअप",
    pkg_p11_name: "नाशिक → शिर्डी ड्रॉप",
    pkg_p11_desc: "विश्वासू एसी कॅब नाशिक ते शिर्डी (९० किमी).",
    pkg_p11_duration: "~२ तास",
    pkg_p11_capacity: "",
    pkg_p11_badge: "वन-वे",
    pkg_p11_includes: "एसी कार,वेळेवर पिकअप,२४ तास सेवा",
    pkg_p12_name: "नाशिक → औरंगाबाद ड्रॉप",
    pkg_p12_desc: "औरंगाबादसाठी कॅब — अजिंठा/वेरूळ प्रवेशद्वार. २४० किमी.",
    pkg_p12_duration: "~४ तास",
    pkg_p12_capacity: "",
    pkg_p12_badge: "वन-वे",
    pkg_p12_includes: "एसी कार,टोल समाविष्ट,डोअर-टू-डोअर"
  },
  hi: {
    nav_home: "मुख्यपृष्ठ",
    nav_packages: "पैकेज",
    nav_car_rental: "कार रेंटल",
    nav_about: "हमारे बारे में",
    nav_book: "बुक करें",
    nav_contact: "संपर्क",
    btn_call_now: "📞 अभी कॉल करें",
    topbar_available: "24×7 उपलब्ध",
    topbar_loc: "📍 नाशिक, महाराष्ट्र",
    hero_2_badge: "🕌 महाराष्ट्र की तीर्थ राजधानी",
    hero_2_title: "शिरडी · त्र्यंबकेश्वर<br><span>पावन यात्रा</span>",
    hero_2_desc: "आरामदायक एसी कैब · अनुभवी स्थानीय ड्राइवर · नाशिक से सभी प्रमुख तीर्थ स्थल कवर।",
    hero_2_btn1: "तीर्थयात्रा टूर्स देखें",
    hero_2_btn2: "🚗 कार बुक करें",
    hero_2_loc: "🕌 शिरडी, महाराष्ट्र",
    hero_3_badge: "🍷 भारत की वाइन कैपिटल",
    hero_3_title: "वाइनयार्ड्स · पहाड़ियाँ ·<br><span>वीकेंड गेटवे</span>",
    hero_3_desc: "सुला वाइनयार्ड्स · सापुतारा हिल स्टेशन · झरने और ट्रेकिंग — नाशिक की बेहतरीन जगहें।",
    hero_3_btn1: "आउटडोर टूर्स देखें",
    hero_3_btn2: "📋 त्वरित पूछताछ",
    hero_3_loc: "🍷 नाशिक वाइन कंट्री",
    hero_4_badge: "⛰️ सापुतारा · पश्चिमी घाट",
    hero_4_title: "हिल स्टेशन और<br><span>प्रकृति की सैर</span>",
    hero_4_desc: "सापुतारा · झरने · ट्रेकिंग ट्रेल्स — नाशिक से मात्र 2-3 घंटे की दूरी पर एक ताज़ा ब्रेक।",
    hero_4_btn1: "प्रकृति टूर्स देखें",
    hero_4_btn2: "💬 अभी बुक करें",
    hero_4_loc: "⛰️ सापुतारा, गुजरात सीमा",
    search_lbl_service: "सेवा का प्रकार",
    search_opt_all: "सभी सेवाएं",
    search_opt_kumbh: "कुंभ मेला पैकेज",
    search_opt_outdoor: "आउटडोर टूर",
    search_opt_local: "स्थानीय दर्शनीय स्थल",
    search_opt_oneway: "वन-वे ड्रॉप",
    search_opt_rental: "कार रेंटल",
    search_lbl_dest: "गंतव्य स्थान",
    search_lbl_date: "यात्रा की तारीख",
    btn_search: "🔍 खोजें",
    stat_happy_travellers: "खुशहाल यात्री",
    stat_ac_cars: "एसी कारें उपलब्ध",
    stat_tour_packages: "टूर पैकेज",
    stat_experience: "वर्षों का अनुभव",
    services_label: "हम क्या प्रदान करते हैं",
    services_title: "हमारी <span>यात्रा सेवाएं</span>",
    services_sub: "नाशिक और उसके आसपास सहज, सुरक्षित यात्रा के लिए सब कुछ",
    srv_kumbh_title: "कुंभ मेला पैकेज",
    srv_kumbh_desc: "तीर्थयात्री पिकअप, घाट दर्शन, त्र्यंबकेश्वर — पूर्ण कुंभ मेला अनुभव",
    srv_outdoor_title: "आउटडोर टूर्स",
    srv_outdoor_desc: "शिरडी, सापुतारा, वाइनयार्ड्स, झरने, ट्रेकिंग — प्रकृति और तीर्थयात्रा",
    srv_local_title: "स्थानीय दर्शनीय स्थल",
    srv_local_desc: "नाशिक के मंदिर, विरासत स्थल, पांडव लेनी गुफाएं और अन्य स्थानीय स्थल",
    srv_oneway_title: "वन-वे ड्रॉप्स",
    srv_oneway_desc: "मुंबई, पुणे, शिरडी, औरंगाबाद — उचित दरों पर आरामदायक वन-वे यात्रा",
    srv_rental_title: "कार रेंटल",
    srv_rental_desc: "चालक के साथ एसी कार। आपके बजट के अनुसार प्रति घंटे, दैनिक या प्रति किमी पैकेज",
    srv_custom_title: "कस्टम पूछताछ",
    srv_custom_desc: "कस्टम रूट या group बुकिंग चाहिए? हम आपकी आवश्यकता अनुसार व्यवस्था करेंगे",
    explore_more: "देखें <span>→</span>",
    get_in_touch: "संपर्क करें <span>→</span>",
    pkg_label: "लोकप्रिय टूर्स",
    pkg_title: "हमारे शीर्ष <span>टूर पैकेज</span>",
    pkg_sub: "नाशिक से चुनिंदा पैकेज — तीर्थयात्रा, रोमांचक यात्राएं और एक दिवसीय ट्रिप्स",
    pkg_tab_all: "✨ सभी पैकेज",
    pkg_tab_kumbh: "🔱 कुंभ मेला",
    pkg_tab_outdoor: "🏞️ आउटडोर",
    pkg_tab_local: "🏛️ स्थानीय टूर्स",
    pkg_tab_oneway: "🛣️ वन-वे ड्रॉप्स",
    btn_view_all_pkgs: "सभी पैकेज देखें →",
    kumbh_special_badge: "🔱 कुंभ मेला विशेष 2027",
    kumbh_h2: "नाशिक कुंभ मेला 2027 — अभी अपना पैकेज बुक करें!",
    kumbh_desc: "पिकअप · घाट भ्रमण · त्र्यंबकेश्वर दर्शन · आवास सहायता",
    kumbh_start_lbl: "कुंभ मेला शुरू होने में:",
    kumbh_days: "दिन",
    kumbh_hrs: "घंटे",
    kumbh_min: "min",
    kumbh_sec: "sec",
    kumbh_btn_see: "कुंभ मेला पैकेज देखें →",
    kumbh_btn_wa: "💬 WhatsApp पर बुक करें",
    why_label: "स्वराज्या क्यों?",
    why_title: "यात्री <span>हमें क्यों चुनते हैं</span>",
    why_sub: "नाशिक के तीर्थयात्रियों और पर्यटकों की 10+ वर्षों से ईमानदारी से सेवा",
    why_1_title: "सुरक्षित और विश्वसनीय",
    why_1_desc: "अच्छी तरह से रखरखाव वाली कारें, अनुभवी स्थानीय ड्राइवर, हर यात्रा में समय पर सेवा",
    why_2_title: "पारदर्शी दर",
    why_2_desc: "कोई छुपा शुल्क नहीं। बुकिंग से पहले स्पष्ट और निश्चित दरें",
    why_3_title: "स्थानीय विशेषज्ञ",
    why_3_desc: "नाशिक में जन्मे — हम हर रास्ते, मंदिर और शॉर्टकट को जानते हैं",
    why_4_title: "आसान बुकिंग",
    why_4_desc: "बस एक WhatsApp संदेश या फोन कॉल ही काफी है",
    why_5_title: "हमेशा समय पर",
    why_5_desc: "हम आपके समय की कद्र करते हैं — हर बार समय पर पिकअप",
    why_6_title: "तीर्थयात्रियों के अनुकूल",
    why_6_desc: "आदरपूर्ण सेवा, सभी प्रमुख तीर्थ स्थलों की पूरी जानकारी",
    enq_label: "अपनी यात्रा बुक करें",
    enq_title: "त्वरित <span>बुकिंग पूछताछ</span>",
    enq_sub: "अपनी जानकारी भरें और हम 30 मिनट में आपको कॉल करेंगे!",
    enq_tick1: "कोई अग्रिम भुगतान की आवश्यकता नहीं",
    enq_tick2: "10+ वर्ष से अधिक अनुभव वाला स्थानीय ड्राइवर",
    enq_tick3: "साफ और अच्छी तरह से रखरखाव वाली एसी कारें",
    enq_tick4: "24x7 उपलब्ध — कभी भी कॉल करें",
    enq_tick5: "WhatsApp पर बुकिंग की पुष्टि",
    enq_direct_call: "सीधे कॉल करें:",
    enq_urgency: "🔥 भीड़ का सीजन — सीमित स्लॉट उपलब्ध। अभी बुक करें!",
    enq_plan_title: "📋 यात्रा की योजना बनाएं",
    enq_lbl_name: "आपका नाम *",
    enq_lbl_phone: "फोन / WhatsApp *",
    enq_lbl_service: "आवश्यक सेवा *",
    enq_lbl_date: "यात्रा की तारीख *",
    enq_lbl_pax: "यात्री संख्या",
    enq_lbl_pickup: "पिकअप स्थान *",
    enq_lbl_dest: "गंतव्य स्थान *",
    enq_lbl_msg: "अतिरिक्त संदेश",
    enq_btn_submit: "WhatsApp द्वारा पूछताछ भेजें →",
    enq_spam_note: "आपकी जानकारी हमारे पास सुरक्षित है · नो स्पैम",
    reviews_label: "समीक्षाएं",
    reviews_title: "यात्रियों के <span>अभिप्राय</span>",
    reviews_sub: "स्वराज्या के साथ यात्रा करने वाले यात्रियों की वास्तविक समीक्षाएं",
    blog_label: "यात्रा टिप्स",
    blog_title: "गाइड और <span>यात्रा टिप्स</span>",
    blog_sub: "हमारे विशेषज्ञ गाइडों के साथ अपनी नाशिक यात्रा की बेहतर योजना बनाएं",
    cta_ready: "📞 यात्रा के लिए तैयार हैं?",
    cta_dont_wait: "इंतजार न करें — <span>आज ही बुक करें!</span>",
    cta_p: "अपनी यात्रा के विवरण के साथ हमें कॉल करें या WhatsApp संदेश भेजें। हम कुछ ही मिनटों में बुकिंग करेंगे — कोई अग्रिम भुगतान की आवश्यकता नहीं है।",
    cta_call_btn: "📞 कॉल करें +91-9270599596",
    cta_wa_btn: "💬 अभी WhatsApp करें",
    cta_avail_note: "24x7 उपलब्ध · कोई अग्रिम नहीं · 2 घंटे पहले तक मुफ्त रद्दीकरण",
    footer_desc: "पिछले एक दशक से अधिक समय से तीर्थयात्रियों, पर्यटकों और स्थानीय यात्रियों के लिए नाशिक का सबसे भरोसेमंद ट्रैवल पार्टनर।",
    footer_quick_links: "त्वरित लिंक्स",
    footer_categories: "श्रेणियां",
    footer_contact_title: "हमसे संपर्क करें",
    footer_loc_val: "📍 नाशिक, महाराष्ट्र 422001",
    footer_avail_val: "🕐 24x7 उपलब्ध",
    footer_rights: "© 2025 स्वराज्या टूर एंड ट्रैवल्स, नाशिक। सर्वाधिकार सुरक्षित।",
    sticky_call: "📞 कॉल करें",
    sticky_wa: "💬 WhatsApp",
    pkg_starting: "शुरुआती",
    btn_enquire: "💬 पूछताछ करें",
    btn_call: "📞 कॉल करें",
    wa_pkg_prefix: "नमस्कार, मुझे यह टूर पैकेज बुक करना है:",
    cat_kumbh: "🔱 कुंभ मेला",
    cat_outdoor: "🏞️ आउटडोर",
    cat_indoor: "🏛️ स्थानीय टूर्स",
    cat_oneside: "🛣️ वन-वे ड्रॉप",
    pkg_hero_label: "नाशिक की खोज करें",
    pkg_hero_title: "हमारे टूर पैकेज",
    pkg_hero_desc: "तीर्थयात्रा · साहसिक यात्रा · दर्शनीय स्थल · वन-वे ड्रॉप्स — सभी नाशिक से शुरू",
    pkg_search_ph: "पैकेज खोजें… जैसे शिरडी, कुंभ, झरना",
    pkg_custom_title: "अपना गंतव्य नहीं मिला?",
    pkg_custom_desc: "हम कस्टम यात्राओं की भी व्यवस्था करते हैं — बस हमें बताएं कि आप कहाँ जाना चाहते हैं!",
    car_hero_label: "कार किराया - लाइव उपलब्धता",
    car_hero_title: "नाशिक में कार किराया सेवा",
    car_hero_desc: "साफ एसी कार · अनुभवी ड्राइवर · लाइव बुकिंग कैलेंडर · पारदर्शी दरें",
    car_hero_btn_calc: "उपलब्धता जांचें",
    car_hiw_label: "आसान प्रक्रिया",
    car_hiw_title: "कैसे <span>बुक करें</span>",
    car_step1_title: "उपलब्धता जांचें",
    car_step1_desc: "अपनी यात्रा की तारीख चुनें - देखें कौन सी कारें खाली हैं",
    car_step2_title: "अपनी कार चुनें",
    car_step2_desc: "छोटे समूहों के लिए डिजायर, बड़े समूहों के लिए इनोवा",
    car_step3_title: "बुकिंग की पुष्टि करें",
    car_step3_desc: "कार और ड्राइवर ऑटो-असाइन, WhatsApp पर पुष्टि",
    car_step4_title: "यात्रा को ट्रैक करें",
    car_step4_desc: "ड्राइवर असाइनमेंट से यात्रा पूरी होने तक लाइव स्थिति देखें",
    car_avail_label: "लाइव उपलब्धता",
    car_avail_title: "कार की <span>उपलब्धता जांचें</span>",
    car_avail_desc: "किसी भी तारीख पर क्लिक करें - डबल बुकिंग से बचें",
    car_legend_avail: "उपलब्ध",
    car_legend_booked: "पूर्ण बुक",
    car_legend_partial: "1 कार उपलब्ध",
    car_legend_past: "बीता हुआ",
    car_click_date_msg: "उपलब्धता जांचने के लिए तारीख पर क्लिक करें",
    car_qb_title: "यह तारीख बुक करें",
    car_qb_lbl_name: "पूरा नाम *",
    car_qb_ph_name: "आपका पूरा नाम",
    car_qb_lbl_phone: "फोन नंबर *",
    car_qb_ph_phone: "10-अंकीय मोबाइल नंबर",
    car_qb_lbl_trip: "गंतव्य स्थान",
    car_qb_ph_trip: "जैसे नाशिक से मुंबई",
    car_qb_lbl_pax: "यात्री संख्या",
    car_qb_btn_confirm: "बुकिंग की पुष्टि करें",
    car_fleet_label: "हमारा बेड़ा",
    car_fleet_title: "अपनी <span>कार चुनें</span>",
    car_fleet_desc: "सभी एसी, स्वच्छ और अच्छी तरह से रखरखाव वाली कारें - अनुभवी स्थानीय ड्राइवरों द्वारा संचालित",
    car_dzire_name: "मारुती स्विफ्ट डिजायर",
    car_dzire_sub: "सेडान • एसी • 4+1 सीटर",
    car_dzire_desc: "परिवारों और जोड़ों के लिए उपयुक्त। एसी, जीपीएस और बड़े बूट स्पेस के साथ आरामदायक, ईंधन-कुशल सेडान।",
    car_innova_name: "टोयोटा इनोवा क्रिस्टा",
    car_innova_sub: "एमयूव्ही • एसी • 6+1 सीटर",
    car_innova_desc: "बड़े समूहों के लिए सर्वोत्तम। अधिक लेगरूम, बड़े लगेज स्पेस और बेजोड़ आराम के साथ प्रीमियम एमयूव्ही।",
    car_tbl_th_trip: "यात्रा का प्रकार",
    car_tbl_th_rate: "दर",
    car_tbl_row_local: "स्थानीय (4 घंटे / 40 किमी)",
    car_tbl_row_full: "पूरा दिन (8 घंटे / 80 किमी)",
    car_tbl_row_mumbai: "नाशिक से मुंबई",
    car_tbl_row_shirdi: "नाशिक से शिरडी",
    car_tbl_row_pune: "नाशिक से पुणे",
    car_tbl_row_km: "प्रति किमी (अतिरिक्त)",
    car_btn_wa: "WhatsApp पर बुक करें",
    car_btn_call: "कॉल करें",
    car_btn_check: "तारीख जांचें",
    car_track_label: "लाइव ट्रैकिंग",
    car_track_title: "यात्रा को <span>ट्रैक करें</span>",
    car_track_desc: "अपनी यात्रा की स्थिति देखने के लिए अपना फोन नंबर दर्ज करें",
    car_track_lbl_phone: "आपका फोन नंबर",
    car_track_ph_phone: "10-अंकीय मोबाइल नंबर",
    car_track_btn: "खोजें",
    car_track_stages_title: "यात्रा के चरण",
    car_calc_label: "त्वरित अनुमान",
    car_calc_title: "किराया <span>कैलकुलेटर</span>",
    car_calc_desc: "बुकिंग से पहले अनुमानित किराया जानें",
    car_calc_lbl_route: "मार्ग चुनें",
    car_calc_ph_route: "मार्ग चुनें",
    car_calc_lbl_dist: "दूरी (किमी)",
    car_calc_lbl_car: "कार चुनें",
    car_calc_ph_car: "कार चुनें",
    car_calc_lbl_pax: "यात्री संख्या",
    car_calc_ph_estimate: "अनुमानित किराया देखने के लिए मार्ग और कार चुनें",
    car_policy_label: "जानना जरूरी",
    car_policy_title: "किराया <span>नीति</span>",
    car_policy_p1_title: "न्यूनतम 4 घंटे",
    car_policy_p1_desc: "स्थानीय: न्यूनतम 4 घंटे / 40 किमी",
    car_policy_p2_title: "ईंधन शामिल",
    car_policy_p2_desc: "सभी दरों में ईंधन शामिल है",
    car_policy_p3_title: "टोल अतिरिक्त",
    car_policy_p3_desc: "टोल का भुगतान ग्राहक द्वारा किया जाएगा",
    car_policy_p4_title: "नाईट चार्ज",
    car_policy_p4_desc: "रात 11 से सुबह 5 बजे के बीच अतिरिक्त शुल्क",
    car_policy_p5_title: "यात्रा के बाद भुगतान",
    car_policy_p5_desc: "स्थानीय यात्राओं के लिए कोई अग्रिम राशि नहीं",
    car_policy_p6_title: "निःशुल्क रद्दीकरण",
    car_policy_p6_desc: "2 घंटे पहले रद्द करने पर कोई शुल्क नहीं",
    car_footer_desc: "पिछले एक दशक से अधिक समय से नाशिक की भरोसेमंद कार रेंटल और टूर पार्टनर।",
    car_footer_avail: "उपलब्धता",
    car_footer_track: "यात्रा ट्रैकिंग",
    car_footer_services: "सेवाएं",
    car_btn_ready: "यात्रा के लिए तैयार हैं?",
    car_btn_wa_us: "हमें WhatsApp करें",
    status_booked: "❌ बुक है",
    status_available: "✅ उपलब्ध",
    btn_book_this_date: "📋 यह तारीख बुक करें →",
    all_booked_msg: "😔 इस तारीख को सभी कारें बुक हैं। विकल्पों के लिए हमें <a href=\"tel:+919270599596\" style=\"font-weight:700;color:#c0392b;\">कॉल करें</a>.",
    track_current: "वर्तमान स्थिति",
    track_trip_on: "यात्रा की तारीख",
    track_booking_id: "बुकिंग आईडी",
    track_trip_details: "यात्रा का विवरण",
    track_enjoyed: "🌟 <strong>यात्रा पसंद आई?</strong> <a href=\"https://g.page/r/swarajyatravels/review\" target=\"_blank\" style=\"color:#d62828;font-weight:700;\">गूगल पर रिव्यू दें →</a>",
    track_no_trips: "इस नंबर के लिए कोई यात्रा नहीं मिली।<br><a href=\"tel:+919270599596\" style=\"color:#d62828;font-weight:700;\">हमें कॉल करें: +91-9270599596</a>",
    calc_est_fare: "अंदाजे किराया",
    calc_note: "* टोल और पार्किंग अतिरिक्त। बुकिंग के समय अंतिम किराया तय किया जाएगा।",
    btn_book_trip: "💬 यह ट्रिप बुक करें",
    calc_select_route_car: "अनुमानित किराया देखने के लिए मार्ग और कार चुनें",
    "Nashik → Mumbai": "नाशिक → मुंबई",
    "Nashik → Pune": "नाशिक → पुणे",
    "Nashik → Shirdi": "नाशिक → शिरडी",
    "Nashik → Aurangabad": "नाशिक → औरंगाबाद",
    "Nashik → Trimbakeshwar": "नाशिक → त्र्यंबकेश्वर",
    "Nashik → Saputara": "नाशिक → सापुतारा",
    "Custom": "कस्टम",
    pkg_p1_name: "कुंभ मेला तीर्थयात्री स्वागत पैकेज",
    pkg_p1_desc: "हवाई अड्डे/रेलवे स्टेशन से पिकअप, घाट दर्शन, त्र्यंबकेश्वर मंदिर और वापसी ड्रॉप।",
    pkg_p1_duration: "पूरा दिन (10-12 घंटे)",
    pkg_p1_capacity: "6 लोगों तक",
    pkg_p1_badge: "कुंभ विशेष",
    pkg_p1_includes: "एसी कार,अनुभवी ड्राइवर,सभी प्रमुख घाट,त्र्यंबकेश्वर दर्शन",
    pkg_p2_name: "बहु-दिवसीय कुंभ मेला पैकेज",
    pkg_p2_desc: "दैनिक घाट दर्शन, त्र्यंबकेश्वर पूजा, नाशिक दर्शन और ठहरने में सहायता।",
    pkg_p2_duration: "2–3 दिन",
    pkg_p2_capacity: "6 लोगों तक",
    pkg_p2_badge: "कुंभ विशेष",
    pkg_p2_includes: "दैनिक पिकअप/ड्रॉप,सभी घाट,आवास सहायता,लचीला समय",
    pkg_p3_name: "नाशिक से शिरडी एक दिवसीय यात्रा",
    pkg_p3_desc: "पूरा दिन शिरडी दर्शन — साईं बाबा मंदिर, द्वारका माई, चावड़ी, शनि शिंगणापुर वैकल्पिक।",
    pkg_p3_duration: "10–12 घंटे",
    pkg_p3_capacity: "6 लोगों तक",
    pkg_p3_badge: "तीर्थयात्रा",
    pkg_p3_includes: "एसी कार,ड्राइवर,वापसी यात्रा,शनि शिंगणापुर विकल्प",
    pkg_p4_name: "सापुतारा हिल स्टेशन डे ट्रिप",
    pkg_p4_desc: "सापुतारा झील, सनराइज पॉइंट, गार्डन, ट्राइबल म्यूजियम।",
    pkg_p4_duration: "10–12 घंटे",
    pkg_p4_capacity: "6 लोगों तक",
    pkg_p4_badge: "प्रकृति",
    pkg_p4_includes: "एसी कार,सुंदर पहाड़ी मार्ग,लचीले स्टॉप,वापसी यात्रा",
    pkg_p5_name: "नाशिक वाइन कंट्री टूर",
    pkg_p5_desc: "सुला वाइनयार्ड्स, यॉर्क वाइनरी, फ्रेटेली वाइन्स का भ्रमण।",
    pkg_p5_duration: "आधा या पूरा दिन",
    pkg_p5_capacity: "6 लोगों तक",
    pkg_p5_badge: "अनुभव",
    pkg_p5_includes: "एसी कार,कई वाइनरी का दौरा,लचीला समय",
    pkg_p6_name: "झरने और ट्रेकिंग डे ट्रिप",
    pkg_p6_desc: "दुगरवाडी झरना, अंजनेरी ट्रेक, ब्रह्मगिरी या कलसूबाई।",
    pkg_p6_duration: "8–10 घंटे",
    pkg_p6_capacity: "6 लोगों तक",
    pkg_p6_badge: "ट्रेकिंग",
    pkg_p6_includes: "एसी कार,कई दर्शनीय स्थल,स्थानीय ड्राइवर जानकारी,वापसी",
    pkg_p7_name: "नाशिक हेरिटेज और मंदिर टूर",
    pkg_p7_desc: "रामकुंड, कालाराम मंदिर, कॉइन म्यूजियम, पांडव लेनी गुफाएं, मुक्तिधाम।",
    pkg_p7_duration: "6–8 घंटे",
    pkg_p7_capacity: "6 लोगों तक",
    pkg_p7_badge: "स्थानीय टूर",
    pkg_p7_includes: "एसी कार,सभी प्रमुख मंदिर,विरासत स्थल,लचीला मार्ग",
    pkg_p8_name: "त्र्यंबकेश्वर दर्शन",
    pkg_p8_desc: "त्र्यंबकेश्वर ज्योतिर्लिंग, ब्रह्मगिरी पहाड़ी, गोदावरी उद्गम।",
    pkg_p8_duration: "4–5 घंटे",
    pkg_p8_capacity: "6 लोगों तक",
    pkg_p8_badge: "तीर्थयात्रा",
    pkg_p8_includes: "एसी कार,नाशिक से 28 किमी,वापसी शामिल,सुबह जल्दी उपलब्ध",
    pkg_p9_name: "नाशिक → मुंबई ड्रॉप",
    pkg_p9_desc: "नाशिक से मुंबई एसी कैब (170 किमी)। डोर-टू-डोर सेवा।",
    pkg_p9_duration: "~3 घंटे",
    pkg_p9_capacity: "",
    pkg_p9_badge: "वन-वे",
    pkg_p9_includes: "एसी कार,टोल शामिल,सामान के लिए जगह,कभी भी पिकअप",
    pkg_p10_name: "नाशिक → पुणे ड्रॉप",
    pkg_p10_desc: "सीधी एसी कैब नाशिक से पुणे (210 किमी)।",
    pkg_p10_duration: "~3.5 घंटे",
    pkg_p10_capacity: "",
    pkg_p10_badge: "वन-वे",
    pkg_p10_includes: "एसी कार,एक्सप्रेस हाईवे,सामान की जगह,लचीला पिकअप",
    pkg_p11_name: "नाशिक → शिरडी ड्रॉप",
    pkg_p11_desc: "विश्वसनीय एसी कैब नाशिक से शिरडी (90 किमी)।",
    pkg_p11_duration: "~2 घंटे",
    pkg_p11_capacity: "",
    pkg_p11_badge: "वन-वे",
    pkg_p11_includes: "एसी कार,समय पर पिकअप,24 घंटे सेवा",
    pkg_p12_name: "नाशिक → Aurangabad ड्रॉप",
    pkg_p12_desc: "औरंगाबाद के लिए कैब — अजंता/एलोरा गेटवे। 240 किमी।",
    pkg_p12_duration: "~4 घंटे",
    pkg_p12_capacity: "",
    pkg_p12_badge: "वन-वे",
    pkg_p12_includes: "एसी कार,टोल शामिल,डोर-टू-डोर"
  }
};

function getTranslation(key, lang) {
  if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key] !== undefined) {
    return TRANSLATIONS[lang][key];
  }
  if (TRANSLATIONS['en'] && TRANSLATIONS['en'][key] !== undefined) {
    return TRANSLATIONS['en'][key];
  }
  return undefined;
}

function translateDOM(lang) {
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    const trans = getTranslation(key, lang);
    if (trans !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = trans;
      } else {
        el.innerHTML = trans;
      }
    }
  });
}

window.switchLang=function(l){
  curLang=l;
  localStorage.setItem('st_lang',l);

  // Show/hide .lang-en / .lang-mr / .lang-hi blocks
  document.querySelectorAll('.lang-en,.lang-mr,.lang-hi').forEach(el=>{
    const isEN=el.classList.contains('lang-en');
    const isMR=el.classList.contains('lang-mr');
    const isHI=el.classList.contains('lang-hi');
    const show=(l==='en'&&isEN)||(l==='mr'&&isMR)||(l==='hi'&&isHI);
    el.style.display=show?'':'none';
  });

  // Translate static data-t elements
  translateDOM(l);

  // Update ALL lang pill/opt buttons on this page
  document.querySelectorAll('.lang-opt,.lang-pill').forEach(btn=>{
    const btnLang=btn.id==='langEN'?'en':btn.id==='langMR'?'mr':btn.id==='langHI'?'hi':null;
    if(btnLang) btn.classList.toggle('active',btnLang===l);
  });

  // Legacy single cycle button
  const lb=document.getElementById('langToggle');
  if(lb) lb.textContent=l==='en'?'EN / मराठी / हिं':l==='mr'?'मराठी / हिं / EN':'हिं / EN / मराठी';

  // Update <html lang> attribute
  document.documentElement.lang=l==='en'?'en':l==='mr'?'mr':'hi';

  // Re-run dynamic rendering if they are active on current page
  if (typeof renderPkgs === 'function') renderPkgs();
  if (typeof renderCalendar === 'function') renderCalendar();
  if (typeof calcFare === 'function') calcFare();
  if (typeof trackTrip === 'function') {
    const pEl = document.getElementById('trackPhone');
    if (pEl && pEl.value) trackTrip();
  }
};

// Single legacy toggle button (if it exists)
const legacyBtn=document.getElementById('langToggle');
if(legacyBtn&&!legacyBtn.dataset.bound){
  legacyBtn.dataset.bound='1';
  legacyBtn.addEventListener('click',()=>{
    const idx=LANG_KEYS.indexOf(curLang);
    window.switchLang(LANG_KEYS[(idx+1)%3]);
  });
}

// Apply saved language on page load
window.switchLang(curLang);

/* ── HERO SLIDER ── */
const heroSlides=document.querySelectorAll('.hero-slide');
const heroDotsEl=document.getElementById('heroDots');
const heroCurrentNum=document.getElementById('heroCurrentNum');
const heroTotalNum=document.getElementById('heroTotalNum');
let hIdx=0,hTimer;
window.heroGo=function(n){
  heroSlides[hIdx].classList.remove('active');
  hIdx=(n+heroSlides.length)%heroSlides.length;
  heroSlides[hIdx].classList.add('active');
  if(heroDotsEl) heroDotsEl.querySelectorAll('.hero-dot').forEach((d,i)=>d.classList.toggle('active',i===hIdx));
  if(heroCurrentNum) heroCurrentNum.textContent=hIdx+1;
};
if(heroSlides.length){
  if(heroTotalNum) heroTotalNum.textContent=heroSlides.length;
  if(heroDotsEl) heroDotsEl.innerHTML=[...heroSlides].map((_,i)=>`<button class="hero-dot${i===0?' active':''}" onclick="heroGo(${i})" aria-label="Slide ${i+1}"></button>`).join('');
  hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);
  const prev=document.getElementById('heroPrev'),next=document.getElementById('heroNext');
  if(prev) prev.addEventListener('click',()=>{clearInterval(hTimer);window.heroGo(hIdx-1);hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);});
  if(next) next.addEventListener('click',()=>{clearInterval(hTimer);window.heroGo(hIdx+1);hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);});
  let tx=0;
  const heroEl=document.querySelector('.hero');
  if(heroEl){
    heroEl.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
    heroEl.addEventListener('touchend',e=>{const d=tx-e.changedTouches[0].clientX;if(Math.abs(d)>40){clearInterval(hTimer);window.heroGo(d>0?hIdx+1:hIdx-1);hTimer=setInterval(()=>window.heroGo(hIdx+1),5500);}},{passive:true});
  }
}

/* ── LIGHTBOX ── */
let lbPhotos=[],lbIdx=0;
window.openLightbox=function(photos,idx){lbPhotos=photos;lbIdx=idx||0;const lb=document.getElementById('lightbox');if(!lb)return;renderLb();lb.classList.remove('hidden');document.body.style.overflow='hidden';};
window.closeLightbox=function(){const lb=document.getElementById('lightbox');if(lb)lb.classList.add('hidden');document.body.style.overflow='';};
window.lightboxPrev=function(){lbIdx=(lbIdx-1+lbPhotos.length)%lbPhotos.length;renderLb();};
window.lightboxNext=function(){lbIdx=(lbIdx+1)%lbPhotos.length;renderLb();};
function renderLb(){
  const img=document.getElementById('lbImg'),dots=document.getElementById('lbDots'),cnt=document.getElementById('lbCount');
  if(img)img.src=lbPhotos[lbIdx];if(cnt)cnt.textContent=(lbIdx+1)+' / '+lbPhotos.length;
  if(dots)dots.innerHTML=lbPhotos.map((_,i)=>`<button class="lb-dot${i===lbIdx?' active':''}" onclick="lbIdx=${i};renderLb()" aria-label="Photo ${i+1}"></button>`).join('');
}
window.renderLb=renderLb;
document.addEventListener('keydown',e=>{if(!document.getElementById('lightbox')||document.getElementById('lightbox').classList.contains('hidden'))return;if(e.key==='ArrowLeft')window.lightboxPrev();if(e.key==='ArrowRight')window.lightboxNext();if(e.key==='Escape')window.closeLightbox();});

/* ── QUICK SEARCH ── */
window.quickSearch=function(){
  const svc=document.getElementById('qsService'),dest=document.getElementById('qsDest');
  const s=svc?svc.value:'',d=dest?dest.value:'';
  let filter='all';
  if(s.toLowerCase().includes('kumbh'))filter='kumbh';
  else if(s.toLowerCase().includes('outdoor')||s.toLowerCase().includes('tour'))filter='outdoor';
  else if(s.toLowerCase().includes('local')||s.toLowerCase().includes('sightseeing'))filter='indoor';
  else if(s.toLowerCase().includes('one-way')||s.toLowerCase().includes('drop'))filter='oneside';
  if(d) window.location.href='packages.html?search='+encodeURIComponent(d)+'#'+filter;
  else window.location.href='packages.html#'+filter;
};

/* ── RENDER CARS ── */
const carFleet=document.getElementById('carFleet');
if(carFleet){
  const cars=getCars();
  if(!cars.length){carFleet.innerHTML='<p style="text-align:center;color:#aaa;padding:60px;grid-column:1/-1;">No cars listed. Please call us.</p>';}
  else{
    carFleet.innerHTML=cars.map(car=>{
      const pj=JSON.stringify(car.photos||[]);
      const hasP=car.photos&&car.photos.length>0;
      const thumb=hasP
        ?`<div class="car-thumb"><img src="${car.photos[0]}" alt="${car.name}" onclick='window.openLightbox(${pj},0)' loading="lazy"/>${car.photos.length>1?`<div class="car-thumb-strip">${car.photos.slice(1,4).map((p,i)=>`<img src="${p}" onclick='window.openLightbox(${pj},${i+1})' alt=""/>`).join('')}${car.photos.length>4?`<div class="car-more" onclick='window.openLightbox(${pj},4)'>+${car.photos.length-4}</div>`:''}</div>`:''}</div>`
        :`<div class="car-thumb"><div class="car-thumb-fallback" style="background:${car.gradient||'linear-gradient(135deg,#1a2a6c,#2e4482)'};">${car.emoji||'🚗'}</div></div>`;
      const tags=(car.tags||[]).map(t=>`<span class="car-tag">${t}</span>`).join('');
      const rows=(car.pricing||[]).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
      const wa=`Hi%2C+I+want+to+book+${encodeURIComponent(car.name)}+in+Nashik`;
      return `<div class="car-card reveal" data-carid="${car.id}">
        ${thumb}
        <div class="car-info">
          <h3>${car.name}</h3>
          <p class="car-sub">${car.sub||''}</p>
          ${car.desc?`<p class="car-desc">${car.desc}</p>`:''}
          <div class="car-tags">${tags}</div>
          <table class="pricing-table"><thead><tr><th>Trip Type</th><th>Rate</th></tr></thead><tbody>${rows}</tbody></table>
          <div class="car-btns">
            <a href="https://wa.me/919270599596?text=${wa}" class="btn btn-wa btn-sm" target="_blank">💬 Book on WhatsApp</a>
            <a href="tel:+919270599596" class="btn btn-orange btn-sm">📞 Call Now</a>
            <a href="car-rental.html#availability" class="btn btn-outline btn-sm">📅 Check Availability</a>
          </div>
        </div>
      </div>`;
    }).join('');
    revealAll(carFleet.querySelectorAll('.car-card'));
  }
}

/* ── RENDER PACKAGES ── */
const packagesGrid=document.getElementById('packagesGrid');
if(packagesGrid){
  let currentFilter='all',srchVal='';
  // Read URL search param
  const urlSrch=new URLSearchParams(window.location.search).get('search');
  if(urlSrch) srchVal=urlSrch.toLowerCase();

  function renderPkgs(){
    let pkgs=getPkgs();
    if(currentFilter!=='all') pkgs=pkgs.filter(p=>p.cat===currentFilter);
    if(srchVal) pkgs=pkgs.filter(p=>p.name.toLowerCase().includes(srchVal)||(p.desc||'').toLowerCase().includes(srchVal));
    if(!pkgs.length){packagesGrid.innerHTML='<p style="text-align:center;color:#aaa;padding:60px;grid-column:1/-1;">No packages found.</p>';return;}
    packagesGrid.innerHTML=pkgs.map(p=>{
      const pj=JSON.stringify(p.photos||[]);
      const hasPhoto=p.photos&&p.photos.length>0;
      const thumb=hasPhoto
        ?`<div class="pkg-thumb" onclick='window.openLightbox(${pj},0)'><img src="${p.photos[0]}" alt="${p.name}" loading="lazy"/>${p.badge?`<span class="pkg-badge">${p.badge}</span>`:''} ${p.photos.length>1?`<span class="pkg-photo-count">📷 ${p.photos.length}</span>`:''}</div>`
        :`<div class="pkg-thumb"><div class="pkg-thumb-fallback" style="background:${p.gradient||'#d62828'}">${p.emoji||'📦'}</div>${p.badge?`<span class="pkg-badge">${p.badge}</span>`:''}</div>`;
      const inc=(p.includes||'').split(',').filter(Boolean).map(s=>`<span class="pkg-inc-chip">✅ ${s.trim()}</span>`).join('');
      const wa=`Hi%2C+I+want+to+book+${encodeURIComponent(p.name)}`;
      const catLabelKey = 'cat_' + p.cat;
      const catLabel = getTranslation(catLabelKey, curLang) || (p.cat==='kumbh'?'🔱 Kumbh Mela':p.cat==='outdoor'?'🏞️ Outdoor':p.cat==='indoor'?'🏛️ Local Sightseeing':'🛣️ One-Way Drop');
      const name = getTranslation(`pkg_${p.id}_name`, curLang) || p.name;
      const desc = getTranslation(`pkg_${p.id}_desc`, curLang) || p.desc;
      const duration = getTranslation(`pkg_${p.id}_duration`, curLang) || p.duration;
      const capacity = getTranslation(`pkg_${p.id}_capacity`, curLang) || p.capacity;
      const startingText = getTranslation('pkg_starting', curLang) || 'Starting';
      
      const translatedIncludesStr = getTranslation(`pkg_${p.id}_includes`, curLang);
      const includesArray = translatedIncludesStr 
        ? translatedIncludesStr.split(',').filter(Boolean)
        : (p.includes || '').split(',').filter(Boolean);
      const incTrans = includesArray.map(s => `<span class="pkg-inc-chip">✅ ${s.trim()}</span>`).join('');
      
      const waPrefix = getTranslation('wa_pkg_prefix', curLang) || 'Hi, I want to book';
      const waText = `${waPrefix} ${encodeURIComponent(name)}`;
      
      const enquireText = getTranslation('btn_enquire', curLang) || '💬 Enquire';
      const callText = getTranslation('btn_call', curLang) || '📞 Call';
      
      let priceDropdown = '';
      if (p.priceOptions && p.priceOptions.length > 0) {
        const optionsData = encodeURIComponent(JSON.stringify(p.priceOptions));
        const optionsHtml = p.priceOptions.map((opt, i) => `<option value="${i}">${opt.label}</option>`).join('');
        priceDropdown = `<select class="pkg-price-select" style="margin-bottom:8px; padding:4px; border-radius:4px; border:1px solid #ccc; font-size:13px;" onchange="const opts = JSON.parse(decodeURIComponent('${optionsData}')); this.nextElementSibling.innerText = '${startingText}\\n' + opts[this.value].price;">${optionsHtml}</select>`;
      }

      return `<div class="pkg-card reveal" data-pkgid="${p.id}">
        ${thumb}
        <div class="pkg-body">
          <div class="pkg-cat">${catLabel}</div>
          <h3>${name}</h3>
          <p>${desc}</p>
          <div class="pkg-meta">${duration?`<span>⏱ ${duration}</span>`:''}${capacity?`<span>👥 ${capacity}</span>`:''}</div>
          <div class="pkg-price-row" style="flex-direction:column; align-items:flex-start;">
            ${priceDropdown}
            <span class="pkg-price">${startingText} ${p.price}</span>
            <span style="font-size: 0.75rem; color: var(--text3); font-style: italic; margin-top: 4px;">*Excludes tolls &amp; parking - Extra Charges</span>
          </div>
          ${incTrans?`<div class="pkg-includes">${incTrans}</div>`:''}
          <div class="pkg-card-btns">
            <a href="https://wa.me/919270599596?text=${waText}" class="btn btn-red btn-sm" target="_blank">${enquireText}</a>
            <a href="tel:+919270599596" class="btn btn-orange btn-sm">${callText}</a>
          </div>
        </div>
      </div>`;
    }).join('');
    revealAll(packagesGrid.querySelectorAll('.pkg-card'));
  }

  document.querySelectorAll('.pkg-tab,.filter-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.pkg-tab,.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active'); currentFilter=btn.dataset.filter||'all'; renderPkgs();
    });
  });
  const srchEl=document.getElementById('pkgSearch');
  if(srchEl){srchEl.value=urlSrch||'';srchEl.addEventListener('input',e=>{srchVal=e.target.value.toLowerCase().trim();renderPkgs();});}

  const hash=window.location.hash.replace('#','');
  if(hash){const m=document.querySelector(`[data-filter="${hash}"]`);if(m)m.click();else renderPkgs();}
  else renderPkgs();
}

/* ── LIVE AVAILABILITY CALENDAR ── */
const availCalEl=document.getElementById('availCalendar');
const availMonthEl=document.getElementById('calMonthYear');
if(availCalEl){
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let calDate=new Date(); calDate.setDate(1);
  let selectedDate=null;

  function getBookedDates(){
    const bookings=getBookings();
    const booked={};// date-string -> [{carId,name}]
    bookings.forEach(b=>{
      if(!b.date) return;
      if(!booked[b.date]) booked[b.date]=[];
      booked[b.date].push({carId:b.carId,name:b.customerName});
    });
    return booked;
  }

  function renderCalendar(){
    const booked=getBookedDates();
    const year=calDate.getFullYear(), month=calDate.getMonth();
    const localeStr = curLang === 'mr' ? 'mr-IN' : curLang === 'hi' ? 'hi-IN' : 'en-IN';
    const monthName = calDate.toLocaleDateString(localeStr, {month: 'long'});
    if(availMonthEl) availMonthEl.textContent=monthName+' '+year;
    const firstDay=new Date(year,month,1).getDay();
    const daysInMonth=new Date(year,month+1,0).getDate();
    const today=new Date(); today.setHours(0,0,0,0);
    
    const DAYS_EN = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const DAYS_MR = ['रवि','सोम','मं','बुध','गुरु','शुक्र','शनि'];
    const DAYS_HI = ['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'];
    const activeDays = curLang === 'mr' ? DAYS_MR : curLang === 'hi' ? DAYS_HI : DAYS_EN;
    
    let html=activeDays.map(d=>`<div class="cal-day-name">${d}</div>`).join('');
    for(let i=0;i<firstDay;i++) html+=`<div class="cal-day empty"></div>`;
    for(let d=1;d<=daysInMonth;d++){
      const dateStr=`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const dayDate=new Date(year,month,d); dayDate.setHours(0,0,0,0);
      const isPast=dayDate<today;
      const isToday=dayDate.getTime()===today.getTime();
      const isSelected=dateStr===selectedDate;
      const bookedList=booked[dateStr]||[];
      const totalCars=getCars().length||2;
      let cls='cal-day';
      if(isPast) cls+=' past';
      else if(isToday) cls+=' today';
      if(isSelected) cls+=' selected';
      if(!isPast){
        if(bookedList.length===0) cls+=' available';
        else if(bookedList.length>=totalCars) cls+=' booked';
        else cls+=' partial';
      }
      const clickFn=(!isPast)?`onclick="selectDate('${dateStr}')"`: '';
      html+=`<div class="${cls}" ${clickFn} title="${dateStr}">${d}</div>`;
    }
    availCalEl.innerHTML=html;
  }

  window.selectDate=function(dateStr){
    selectedDate=dateStr;
    renderCalendar();
    showAvailResult(dateStr);
  };

  function showAvailResult(dateStr){
    const resultEl=document.getElementById('availResult');
    const bookFormEl=document.getElementById('quickBookForm');
    if(!resultEl) return;
    const booked=getBookedDates();
    const bookedList=booked[dateStr]||[];
    const cars=getCars();
    const d=new Date(dateStr);
    const localeStr = curLang === 'mr' ? 'mr-IN' : curLang === 'hi' ? 'hi-IN' : 'en-IN';
    const dateLabel=d.toLocaleDateString(localeStr,{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    let html=`<h4 style="font-size:.92rem;font-weight:700;margin-bottom:14px;">📅 ${dateLabel}</h4>`;
    
    const carDzireName = getTranslation('car_dzire_name', curLang) || 'Maruti Swift Dzire';
    const carDzireSub = getTranslation('car_dzire_sub', curLang) || 'Sedan • AC • 4+1 Seater';
    const carInnovaName = getTranslation('car_innova_name', curLang) || 'Toyota Innova Crysta';
    const carInnovaSub = getTranslation('car_innova_sub', curLang) || 'MUV • AC • 6+1 Seater';
    const statusBooked = getTranslation('status_booked', curLang) || '❌ Booked';
    const statusAvailable = getTranslation('status_available', curLang) || '✅ Available';
    const btnBookThisDate = getTranslation('btn_book_this_date', curLang) || '📋 Book This Date →';
    
    cars.forEach(car=>{
      const isBooked=bookedList.some(b=>b.carId===car.id);
      const name = car.id === 'c1' ? carDzireName : (car.id === 'c2' ? carInnovaName : car.name);
      const sub = car.id === 'c1' ? carDzireSub : (car.id === 'c2' ? carInnovaSub : car.sub);
      
      html+=`<div class="avail-car-row ${isBooked?'busy':'free'}">
        <div class="avail-car-emoji">${car.emoji||'🚗'}</div>
        <div class="avail-car-info">
          <strong>${name}</strong>
          <small>${sub||''}</small>
        </div>
        <span class="avail-status-badge ${isBooked?'busy':'free'}">${isBooked ? statusBooked : statusAvailable}</span>
      </div>`;
    });
    const anyFree=cars.some(car=>!bookedList.some(b=>b.carId===car.id));
    if(anyFree){
      html+=`<button class="btn btn-red btn-full" style="margin-top:12px;" onclick="document.getElementById('quickBookForm').style.display='block';document.getElementById('qbDate').value='${dateStr}'">${btnBookThisDate}</button>`;
    } else {
      const allBookedMsg = getTranslation('all_booked_msg', curLang) || '😔 All cars booked on this date. <a href="tel:+919270599596" style="font-weight:700;color:#c0392b;">Call us</a> for alternatives.';
      html+=`<div style="background:rgba(231,76,60,.08);border:1px solid rgba(231,76,60,.2);border-radius:8px;padding:12px;margin-top:12px;font-size:.84rem;color:#c0392b;text-align:center;">${allBookedMsg}</div>`;
    }
    resultEl.innerHTML=html;
    if(bookFormEl&&anyFree) bookFormEl.style.display='block';
    else if(bookFormEl) bookFormEl.style.display='none';
  }

  document.getElementById('calPrev')&&document.getElementById('calPrev').addEventListener('click',()=>{calDate.setMonth(calDate.getMonth()-1);renderCalendar();});
  document.getElementById('calNext')&&document.getElementById('calNext').addEventListener('click',()=>{calDate.setMonth(calDate.getMonth()+1);renderCalendar();});
  renderCalendar();
}

/* ── QUICK BOOKING (from calendar) ── */
const qbDateInput=document.getElementById('qbDate');
window.confirmQuickBooking=function(){
  const name=(document.getElementById('qbName')||{value:''}).value.trim();
  const phone=(document.getElementById('qbPhone')||{value:''}).value.trim();
  const trip=(document.getElementById('qbTrip')||{value:''}).value.trim();
  const pax=(document.getElementById('qbPax')||{value:''}).value;
  const date=selectedDate||(qbDateInput?qbDateInput.value:'');
  if(!name||!phone||!date){alert('Please fill name, phone and select a date.');return;}
  if(!/^[6-9]\d{9}$/.test(phone.replace(/\D/g,''))){alert('Please enter a valid 10-digit mobile number.');return;}

  // Auto-assign free car
  const booked=getBookedDates?getBookedDates():{};
  const bookedOnDate=(booked[date]||[]).map(b=>b.carId);
  const cars=getCars();
  const freeCar=cars.find(c=>!bookedOnDate.includes(c.id));
  if(!freeCar){alert('No cars available on this date. Please choose another date.');return;}

  const bookingId='BK'+Date.now();
  const booking={
    id:bookingId, customerName:name, phone, date, trip, pax,
    carId:freeCar.id, carName:freeCar.name,
    status:'confirmed', ts:new Date().toLocaleString('en-IN'),
    statusHistory:[{status:'confirmed',ts:new Date().toLocaleString('en-IN')}]
  };
  const bookings=getBookings();
  bookings.push(booking);
  setBookings(bookings);

  // Save as enquiry too
  const enqs=getEnqs();
  enqs.push({name,phone,service:'Car Rental',date,people:pax,message:trip+' | Car: '+freeCar.name,ts:new Date().toLocaleString('en-IN')});
  setEnqs(enqs);

  // WhatsApp confirmation
  const waText=`*Booking Confirmed!*%0AID: ${bookingId}%0AName: ${encodeURIComponent(name)}%0ADate: ${date}%0ACar Assigned: ${encodeURIComponent(freeCar.name)}%0ATrip: ${encodeURIComponent(trip||'To be confirmed')}%0A%0ATrack your trip at: ${encodeURIComponent(window.location.origin+'/car-rental.html#trackTrip')}`;
  showSiteToast('✅ Booked! '+freeCar.emoji+' '+freeCar.name+' assigned. Opening WhatsApp…','green');
  setTimeout(()=>window.open(`https://wa.me/919270599596?text=${waText}`,'_blank'),1200);
  document.getElementById('quickBookForm').style.display='none';
  renderCalendar();
  showAvailResult(date);
};
// expose for car-rental page
window.selectDate=window.selectDate||function(){};
window.getBookedDates=window.getBookedDates||function(){return {};};

/* ── TRIP STATUS TRACKER ── */
const TRIP_STATUSES=['confirmed','assigned','onway','started','completed'];
const TRIP_LABELS={
  en: { confirmed:'✅ Booking Confirmed',assigned:'🚗 Driver Assigned',onway:'🏎️ Driver On the Way',started:'🟢 Trip Started',completed:'🏁 Trip Completed' },
  mr: { confirmed:'✅ बुकिंगची खात्री झाली',assigned:'🚗 ड्रायव्हर नियुक्त केला',onway:'🏎️ ड्रायव्हर येत आहे',started:'🟢 प्रवास सुरू झाला',completed:'🏁 प्रवास पूर्ण झाला' },
  hi: { confirmed:'✅ बुकिंग की पुष्टि हो गई',assigned:'🚗 ड्राइवर नियुक्त किया गया',onway:'🏎️ ड्राइवर रास्ते में है',started:'🟢 यात्रा शुरू हो गई',completed:'🏁 यात्रा पूरी हो गई' }
};

window.trackTrip=function(){
  const phone=(document.getElementById('trackPhone')||{value:''}).value.trim();
  const resultEl=document.getElementById('trackResult');
  if(!resultEl) return;
  if(!phone){resultEl.innerHTML='<p style="color:#c0392b;font-size:.85rem;">Enter your phone number.</p>';return;}
  const digits=phone.replace(/\D/g,'');
  const bookings=getBookings();
  const myTrips=bookings.filter(b=>b.phone&&b.phone.replace(/\D/g,'').includes(digits.slice(-8)));
  if(!myTrips.length){
    resultEl.innerHTML=`<div class="trip-status-card"><p style="color:#aaa;text-align:center;font-size:.88rem;">No trips found for this number.<br><a href="tel:+919270599596" style="color:#d62828;font-weight:700;">Call us: +91-9270599596</a></p></div>`;
    return;
  }
  const labelObj = TRIP_LABELS[curLang] || TRIP_LABELS['en'];
  const currentBadgeText = getTranslation('track_current', curLang) || 'Current';
  const tripOnText = getTranslation('track_trip_on', curLang) || 'Trip on';
  const bookingIdText = getTranslation('track_booking_id', curLang) || 'Booking ID';
  const tripDetailsText = getTranslation('track_trip_details', curLang) || 'Trip Details';
  const enjoyedText = getTranslation('track_enjoyed', curLang) || '🌟 <strong>Enjoyed your trip?</strong> <a href="https://g.page/r/swarajyatravels/review" target="_blank" style="color:#d62828;font-weight:700;">Leave a Google Review →</a>';
  
  resultEl.innerHTML=myTrips.slice().reverse().map(t=>{
    const statusIdx=TRIP_STATUSES.indexOf(t.status)||0;
    const steps=TRIP_STATUSES.map((s,i)=>`
      <div class="trip-step ${i<statusIdx?'done-step':i===statusIdx?'current-step':''}">
        <span class="step-ico">${i<=statusIdx?'✅':'⬜'}</span>
        <span>${labelObj[s] || s}</span>
        ${i===statusIdx?`<span style="margin-left:auto;font-size:.72rem;background:#d62828;color:#fff;padding:2px 8px;border-radius:99px;">${currentBadgeText}</span>`:''}
      </div>`).join('');
      
    const carNameLocal = t.carId === 'c1' ? (getTranslation('car_dzire_name', curLang) || t.carName) : (t.carId === 'c2' ? (getTranslation('car_innova_name', curLang) || t.carName) : t.carName);
    
    return `<div class="trip-status-card">
      <h4>${tripOnText} ${t.date} — ${carNameLocal}</h4>
      <div style="font-size:.8rem;color:#888;margin-bottom:12px;">${bookingIdText}: ${t.id} · ${t.trip||tripDetailsText}</div>
      ${steps}
      ${t.status==='completed'?`<div style="margin-top:12px;padding:12px;background:rgba(39,174,96,.07);border-radius:8px;font-size:.84rem;text-align:center;">${enjoyedText}</div>`:''}
    </div>`;
  }).join('');
};

/* ── FARE CALCULATOR ── */
const calcSection=document.getElementById('fareCalc');
if(calcSection){
  const routes={'Nashik → Mumbai':{base:2800,km:170},'Nashik → Pune':{base:3000,km:210},'Nashik → Shirdi':{base:1500,km:90},'Nashik → Aurangabad':{base:3500,km:240},'Nashik → Trimbakeshwar':{base:1200,km:28},'Nashik → Saputara':{base:3500,km:160},'Custom':{base:0,km:0}};
  const fcRoute=document.getElementById('fcRoute'),fcCar=document.getElementById('fcCar'),fcCustom=document.getElementById('fcCustomKm'),fcKm=document.getElementById('fcKm'),fcResult=document.getElementById('fcResult');
  function fillFareCars(){const cars=getCars();if(fcCar)fcCar.innerHTML='<option value="">-- Choose Car --</option>'+cars.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');}
  fillFareCars();
  function calcFare(){
    const rk=fcRoute?fcRoute.value:'',cid=fcCar?fcCar.value:'';
    if(!rk||!cid){if(fcResult)fcResult.innerHTML='<div class="calc-placeholder"><span>🧮</span><p>Select route &amp; car to see estimate</p></div>';return;}
    const car=getCars().find(c=>c.id===cid);if(!car)return;
    const route=routes[rk];let km=route?route.km:0;
    if(rk==='Custom')km=parseInt((fcKm?fcKm.value:0)||0);
    const pRow=(car.pricing||[]).find(r=>{const l=r[0].toLowerCase();return(l.includes('mumbai')&&rk.includes('Mumbai'))||(l.includes('pune')&&rk.includes('Pune'))||(l.includes('shirdi')&&rk.includes('Shirdi'))||(l.includes('aurangabad')&&rk.includes('Aurangabad'));});
    let est=pRow?parseInt(pRow[1].replace(/[^0-9]/g,'')):(route?route.base:0);
    if(rk==='Custom'&&km>0){const pkRow=(car.pricing||[]).find(r=>r[0].toLowerCase().includes('per km')||r[0].toLowerCase().includes('extra'));const pk=pkRow?parseFloat(pkRow[1].replace(/[^0-9.]/g,'')):14;est=Math.round(km*pk);}
    if(!est)est='Contact Us';
    const fmt=typeof est==='number'?'₹'+est.toLocaleString('en-IN'):est;
    const estFareText = getTranslation('calc_est_fare', curLang) || 'Estimated Fare';
    const tollExtraText = getTranslation('calc_note', curLang) || '* Toll &amp; parking extra. Final fare confirmed on booking.';
    const bookTripText = getTranslation('btn_book_trip', curLang) || '💬 Book This Trip';
    const routeText = getTranslation(rk, curLang) || rk;
    const carNameLocal = car.id === 'c1' ? (getTranslation('car_dzire_name', curLang) || car.name) : (car.id === 'c2' ? (getTranslation('car_innova_name', curLang) || car.name) : car.name);
    
    if(fcResult)fcResult.innerHTML=`<div class="calc-output"><p class="calc-lbl">${estFareText}</p><div class="calc-amount">${fmt}</div><div class="calc-chips"><span class="calc-chip">🚗 ${carNameLocal}</span><span class="calc-chip">📍 ${routeText}</span>${km?`<span class="calc-chip">📏 ~${km} km</span>`:''}</div><p class="calc-note">${tollExtraText}</p><a href="https://wa.me/919270599596?text=Hi+I+want+to+book+${encodeURIComponent(car.name)}+for+${encodeURIComponent(rk)}+estimate+${fmt}" class="btn btn-wa btn-sm" target="_blank">${bookTripText}</a></div>`;
  }
  if(fcRoute)fcRoute.addEventListener('change',()=>{if(fcCustom)fcCustom.classList.toggle('hidden',fcRoute.value!=='Custom');calcFare();});
  [fcCar,fcKm,document.getElementById('fcPax')].forEach(el=>el&&el.addEventListener('input',calcFare));
}

/* ── ENQUIRY FORM ── */
const enquiryForm=document.getElementById('enquiryForm');
if(enquiryForm){
  enquiryForm.addEventListener('submit',function(e){
    e.preventDefault();
    const name=(document.getElementById('eName')||{value:''}).value.trim();
    const phone=(document.getElementById('ePhone')||{value:''}).value.trim();
    const service=(document.getElementById('eService')||{value:''}).value;
    const date=(document.getElementById('eDate')||{value:''}).value;
    const people=(document.getElementById('ePeople')||{value:''}).value;
    const msg=(document.getElementById('eMsg')||{value:''}).value.trim();
    const pickup=(document.getElementById('ePickup')||{value:''}).value.trim();
    const dest=(document.getElementById('eDest')||{value:''}).value.trim();
    if(!name||!phone||!service||!date){showMsg('❌ Please fill all required fields.','err');return;}
    if(!/^[6-9]\d{9}$/.test(phone.replace(/\D/g,''))){showMsg('❌ Please enter a valid 10-digit mobile number.','err');return;}
    const enqs=getEnqs();
    enqs.push({name,phone,service,date,people,pickup,destination:dest,message:msg,ts:new Date().toLocaleString('en-IN'),followedUp:false});
    setEnqs(enqs);
    localStorage.setItem(K.ABANDONED,JSON.stringify({name,phone,service,date,ts:Date.now()}));
    const text=`*Swarajya Travels Enquiry*%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0ADate: ${encodeURIComponent(date)}%0APassengers: ${encodeURIComponent(people||'N/A')}%0APickup: ${encodeURIComponent(pickup||'N/A')}%0ADestination: ${encodeURIComponent(dest||'N/A')}%0AMessage: ${encodeURIComponent(msg||'N/A')}`;
    showMsg('✅ Redirecting to WhatsApp…','ok');
    setTimeout(()=>window.open(`https://wa.me/919270599596?text=${text}`,'_blank'),900);
    enquiryForm.reset();
    localStorage.removeItem(K.ABANDONED);
  });
}
function showMsg(msg,type){
  let el=document.getElementById('formFeedback');
  if(!el){el=document.createElement('p');el.id='formFeedback';enquiryForm&&enquiryForm.appendChild(el);}
  el.className='form-msg '+type;el.textContent=msg;
  if(type==='err')setTimeout(()=>{el.textContent='';},4000);
}

/* ── ABANDONED ENQUIRY FOLLOW-UP ── */
(function checkAbandoned(){
  const data=localStorage.getItem(K.ABANDONED);
  if(!data)return;
  try{
    const ab=JSON.parse(data);
    const age=(Date.now()-ab.ts)/1000/60; // minutes
    if(age>30&&age<120){// between 30min and 2hrs
      const banner=document.createElement('div');
      banner.style.cssText='position:fixed;bottom:72px;left:16px;right:16px;max-width:420px;background:linear-gradient(135deg,#0d1b2a,#1b2d4a);color:#fff;border-radius:14px;padding:16px 20px;z-index:980;box-shadow:0 8px 32px rgba(0,0,0,.35);display:flex;align-items:center;gap:14px;animation:slideUp .4s ease;';
      banner.innerHTML=`<span style="font-size:1.8rem;flex-shrink:0;">🎯</span><div style="flex:1;"><p style="font-size:.85rem;font-weight:700;margin-bottom:4px;">Still planning your trip, ${ab.name}?</p><p style="font-size:.76rem;opacity:.7;">Complete your booking — limited slots available!</p></div><a href="https://wa.me/919270599596?text=Hi+${encodeURIComponent(ab.name)}+I+want+to+complete+my+${encodeURIComponent(ab.service)}+booking+for+${encodeURIComponent(ab.date)}" target="_blank" style="flex-shrink:0;background:#d62828;color:#fff;padding:7px 14px;border-radius:8px;font-size:.8rem;font-weight:700;">Book Now</a><button onclick="this.parentElement.remove()" style="background:none;border:none;color:rgba(255,255,255,.4);font-size:1.2rem;cursor:pointer;flex-shrink:0;padding:2px;">✕</button>`;
      document.body.appendChild(banner);
      setTimeout(()=>banner.remove(),15000);
    }
  }catch(e){}
})();

/* ── TESTIMONIAL CAROUSEL ── */
const testiTrack=document.getElementById('testiTrack'),testiDotsEl=document.getElementById('testiDots');
if(testiTrack){
  const slides=testiTrack.querySelectorAll('.testi-slide');
  let tIdx=0,tTimer;
  window.goTesti=function(n){tIdx=(n+slides.length)%slides.length;testiTrack.style.transform=`translateX(-${tIdx*100}%)`;if(testiDotsEl)testiDotsEl.querySelectorAll('.testi-dot').forEach((d,i)=>d.classList.toggle('on',i===tIdx));};
  if(testiDotsEl)testiDotsEl.innerHTML=[...slides].map((_,i)=>`<button class="testi-dot${i===0?' on':''}" onclick="goTesti(${i})" aria-label="Review ${i+1}"></button>`).join('');
  tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);
  const tp=document.getElementById('testiPrev'),tn=document.getElementById('testiNext');
  if(tp)tp.addEventListener('click',()=>{clearInterval(tTimer);window.goTesti(tIdx-1);tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);});
  if(tn)tn.addEventListener('click',()=>{clearInterval(tTimer);window.goTesti(tIdx+1);tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);});
  let sx=0;
  testiTrack.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});
  testiTrack.addEventListener('touchend',e=>{const d=sx-e.changedTouches[0].clientX;if(Math.abs(d)>40){clearInterval(tTimer);window.goTesti(d>0?tIdx+1:tIdx-1);tTimer=setInterval(()=>window.goTesti(tIdx+1),5500);}},{passive:true});
}

/* ── KUMBH MELA SEASONAL POPUP ── */
(function kumbhPopup(){
  const now=new Date();
  const kumbhStart=new Date('2027-07-01');
  const kumbhEnd=new Date('2027-09-30');
  const isKumbhSeason=now>=kumbhStart&&now<=kumbhEnd;
  // Also show promo if within 60 days before
  const preKumbh=new Date('2027-05-01');
  const showPopup=(now>=preKumbh&&now<=kumbhEnd)||isKumbhSeason;
  if(!showPopup) return;
  if(sessionStorage.getItem('kumbh_popup_seen')) return;
  setTimeout(()=>{
    const popup=document.createElement('div');
    popup.className='seasonal-popup';
    popup.id='kumbhPopup';
    popup.innerHTML=`<div class="seasonal-popup-box">
      <button class="popup-close" onclick="document.getElementById('kumbhPopup').remove();sessionStorage.setItem('kumbh_popup_seen','1')">✕</button>
      <div style="font-size:3rem;margin-bottom:12px;">🔱</div>
      <h2>Nashik Kumbh Mela 2027</h2>
      <p>India's largest pilgrimage is coming! Book your Nashik pilgrim package now — limited seats available. Special group discounts for early booking.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="packages.html#kumbh" class="btn btn-white btn-lg" onclick="document.getElementById('kumbhPopup').remove()">🔱 See Kumbh Packages</a>
        <a href="https://wa.me/919270599596?text=Hi+I+want+to+book+Kumbh+Mela+2027+package" target="_blank" class="btn btn-ghost btn-lg">💬 WhatsApp</a>
      </div>
    </div>`;
    document.body.appendChild(popup);
    sessionStorage.setItem('kumbh_popup_seen','1');
  },3000);
})();

/* ── SCROLL REVEAL ── */
function revealAll(els){
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('up'));return;}
  const obs=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('up');obs.unobserve(en.target);}});},{threshold:.07,rootMargin:'0px 0px -30px 0px'});
  els.forEach(el=>obs.observe(el));
}
revealAll(document.querySelectorAll('.reveal,.reveal-left,.reveal-right'));

/* ── ANIMATED COUNTERS ── */
function animateCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target=parseInt(el.dataset.count,10),suffix=el.dataset.suffix||'';
    if(!target)return;
    let cur=0;const step=Math.ceil(target/50);
    const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=cur+suffix;if(cur>=target)clearInterval(t);},28);
  });
}
const statsEl=document.querySelector('.stats-strip');
if(statsEl){let done=false;new IntersectionObserver(e=>{if(e[0].isIntersecting&&!done){done=true;animateCounters();}}).observe(statsEl);}

/* ── BACK TO TOP ── */
const btt=document.getElementById('backToTop');
if(btt){window.addEventListener('scroll',()=>btt.classList.toggle('show',window.scrollY>400),{passive:true});btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}

/* ── SMOOTH ANCHORS ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const id=a.getAttribute('href').slice(1);const t=document.getElementById(id);if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});});

/* ── KUMBH COUNTDOWN ── */
const kumbhDate=new Date('2027-08-01T00:00:00');
function updateCountdown(){
  const diff=kumbhDate-new Date();if(diff<=0)return;
  const set=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=String(v).padStart(2,'0');};
  set('cdDays',Math.floor(diff/86400000));
  set('cdHours',Math.floor((diff%86400000)/3600000));
  set('cdMins',Math.floor((diff%3600000)/60000));
  set('cdSecs',Math.floor((diff%60000)/1000));
}
if(document.getElementById('cdDays')){updateCountdown();setInterval(updateCountdown,1000);}

/* ── SITE TOAST ── */
function showSiteToast(msg,type){
  let t=document.getElementById('siteToast');
  if(!t){t=document.createElement('div');t.id='siteToast';t.style.cssText='position:fixed;bottom:100px;right:22px;z-index:9999;color:#fff;padding:12px 22px;border-radius:10px;font-size:.87rem;font-weight:600;box-shadow:0 6px 24px rgba(0,0,0,.3);transition:opacity .3s;max-width:320px;';document.body.appendChild(t);}
  t.style.background=type==='green'?'#1a7a32':'#1a1a2e';
  t.textContent=msg;t.style.opacity='1';
  clearTimeout(t._t);t._t=setTimeout(()=>{t.style.opacity='0';},3000);
}

/* ── ADMIN INLINE (site-side) ── */
const ADMIN_PASS='swarajya2025';
window.toggleAdminPanel=function(){
  const panel=document.getElementById('adminSlidePanel'),overlay=document.getElementById('adminOverlay');
  if(!panel)return;
  const open=panel.classList.toggle('open');
  if(overlay)overlay.classList.toggle('open',open);
};
window.siteAdminLogin=function(){
  const pass=document.getElementById('siteAdminPass'),err=document.getElementById('siteLoginErr');
  if(!pass)return;
  if(pass.value===ADMIN_PASS){
    sessionStorage.setItem('st_site_admin','1');
    document.body.classList.add('admin-mode');
    const fab=document.getElementById('adminFab');if(fab){fab.textContent='🛡️';fab.classList.add('logged-in');}
    const ls=document.getElementById('panelLoginSection'),as=document.getElementById('panelAdminSection');
    if(ls)ls.style.display='none';if(as)as.style.display='block';
    document.getElementById('panelTitle').textContent='🛡️ Admin Panel';
  } else {
    if(err)err.classList.add('show');
    if(pass){pass.classList.add('shake');setTimeout(()=>pass.classList.remove('shake'),600);}
  }
};
window.siteAdminLogout=function(){
  sessionStorage.removeItem('st_site_admin');
  document.body.classList.remove('admin-mode');
  const fab=document.getElementById('adminFab');if(fab){fab.textContent='⚙️';fab.classList.remove('logged-in');}
  const ls=document.getElementById('panelLoginSection'),as=document.getElementById('panelAdminSection');
  if(ls)ls.style.display='block';if(as)as.style.display='none';
  const pt=document.getElementById('panelTitle');if(pt)pt.textContent='🔐 Admin Login';
  window.toggleAdminPanel();
};
if(sessionStorage.getItem('st_site_admin')==='1')window.siteAdminLogin&&(()=>{document.getElementById('siteAdminPass')&&(document.getElementById('siteAdminPass').value=ADMIN_PASS);window.siteAdminLogin();})();
const fab=document.getElementById('adminFab');if(fab)fab.addEventListener('click',window.toggleAdminPanel);

/* ⭐ REVIEWS LOGIC ⭐ */
const reviewForm = document.getElementById('reviewForm');
if(reviewForm){
  reviewForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = reviewForm.querySelector('button[type="submit"]');
    const ogText = btn.textContent;
    btn.textContent = 'Submitting...';
    btn.disabled = true;

    try {
      // NOTE: Should use same base URL strategy as other API calls, assuming /api or localhost
      const res = await fetch('https://swarjyatour.vercel.app/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: document.getElementById('revName').value,
          tour: document.getElementById('revTour').value,
          rating: document.getElementById('revRating').value,
          text: document.getElementById('revText').value
        })
      });
      const data = await res.json();
      if(data.success) {
        showSiteToast('Review submitted successfully!', 'green');
        document.getElementById('reviewModal').classList.remove('active');
        reviewForm.reset();
        fetchAndRenderReviews(); // Reload reviews
      }
    } catch(err) {
      showSiteToast('Error submitting review', 'red');
    } finally {
      btn.textContent = ogText;
      btn.disabled = false;
    }
  });
}

window.fetchAndRenderReviews = async function() {
  const tTrack = document.getElementById('testiTrack');
  if(!tTrack) return;
  try {
    const res = await fetch('https://swarjyatour.vercel.app/api/reviews');
    const reviews = await res.json();
    
    // Only show approved reviews
    const approvedReviews = reviews.filter(r => r.approved);
    
    if(approvedReviews.length > 0) {
      // Keep first 2 static reviews, then add dynamic ones
      const staticReviews = `
        <div class="testi-slide"><div class="testi-inner"><div class="stars">⭐⭐⭐⭐⭐</div><blockquote data-t="review_1_text">"Excellent service for our Shirdi and Trimbakeshwar trip. Driver was very polite and punctual. Will definitely book again for Kumbh Mela 2027!"</blockquote><div class="testi-author"><div class="testi-av">R</div><div class="testi-av-info"><strong>Ramesh Sharma</strong><span data-t="review_1_author">Delhi → Shirdi Day Tour</span></div></div></div></div>
        <div class="testi-slide"><div class="testi-inner"><div class="stars">⭐⭐⭐⭐⭐</div><blockquote data-t="review_2_text">"Took the one-way drop to Mumbai. Very comfortable car, AC was perfect. Reasonable price and the driver was very professional. Highly recommended!"</blockquote><div class="testi-author"><div class="testi-av">P</div><div class="testi-av-info"><strong>Priya Kulkarni</strong><span data-t="review_2_author">Nashik → Mumbai Drop</span></div></div></div></div>
      `;
      
      const dynamicReviews = approvedReviews.map(r => `
        <div class="testi-slide"><div class="testi-inner">
          <div class="stars">${'⭐'.repeat(r.rating)}</div>
          <blockquote>"${r.text}"</blockquote>
          <div class="testi-author">
            <div class="testi-av">${r.author.charAt(0).toUpperCase()}</div>
            <div class="testi-av-info"><strong>${r.author}</strong><span>${r.tour}</span></div>
          </div>
        </div></div>
      `).join('');
      
      tTrack.innerHTML = staticReviews + dynamicReviews;
      
      // Re-init slider dots
      const slides = tTrack.querySelectorAll('.testi-slide');
      const testiDotsEl = document.getElementById('testiDots');
      if(testiDotsEl) {
        testiDotsEl.innerHTML = [...slides].map((_,i) => `<button class="testi-dot${i===0?' on':''}" onclick="goTesti(${i})" aria-label="Review ${i+1}"></button>`).join('');
      }
    }
  } catch(err) {
    console.error('Error fetching reviews:', err);
  }
};
if(document.getElementById('testiTrack')) fetchAndRenderReviews();

})();
