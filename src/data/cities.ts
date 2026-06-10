// cities.ts
// Starter dataset for "Deshle" — Indian city/town guessing game.
//
// One combined pool: used for BOTH autocomplete (guessable) and the daily
// mystery answer. Difficulty therefore varies naturally day to day — some days
// land on a metro (easy), some on an obscure district HQ (tough). That's intended.
//
// Coordinates are approximate city/town centers (good enough for great-circle
// distance). The metros and tier-1/2 cities are reliable; SPOT-CHECK the more
// obscure district towns near the bottom before shipping, and feel free to
// expand this list — aim for 350+ entries across all states/UTs.
//
// `aliases` holds common alternate/old spellings accepted on input.

export interface City {
  name: string;
  state: string;
  lat: number;
  lng: number;
  aliases?: string[];
}

export const CITIES: City[] = [
  // ---------- Metros & major cities ----------
  { name: "Mumbai", state: "Maharashtra", lat: 19.0760, lng: 72.8777, aliases: ["Bombay"] },
  { name: "Delhi", state: "Delhi", lat: 28.6139, lng: 77.2090, aliases: ["New Delhi"] },
  { name: "Bengaluru", state: "Karnataka", lat: 12.9716, lng: 77.5946, aliases: ["Bangalore"] },
  { name: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639, aliases: ["Calcutta"] },
  { name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, aliases: ["Madras"] },
  { name: "Hyderabad", state: "Telangana", lat: 17.3850, lng: 78.4867 },
  { name: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567, aliases: ["Poona"] },
  { name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714 },
  { name: "Jaipur", state: "Rajasthan", lat: 26.9124, lng: 75.7873 },
  { name: "Surat", state: "Gujarat", lat: 21.1702, lng: 72.8311 },
  { name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462 },
  { name: "Kanpur", state: "Uttar Pradesh", lat: 26.4499, lng: 80.3319 },
  { name: "Nagpur", state: "Maharashtra", lat: 21.1458, lng: 79.0882 },
  { name: "Indore", state: "Madhya Pradesh", lat: 22.7196, lng: 75.8577 },
  { name: "Bhopal", state: "Madhya Pradesh", lat: 23.2599, lng: 77.4126 },
  { name: "Patna", state: "Bihar", lat: 25.5941, lng: 85.1376 },
  { name: "Visakhapatnam", state: "Andhra Pradesh", lat: 17.6868, lng: 83.2185, aliases: ["Vizag"] },
  { name: "Vadodara", state: "Gujarat", lat: 22.3072, lng: 73.1812, aliases: ["Baroda"] },
  { name: "Ludhiana", state: "Punjab", lat: 30.9010, lng: 75.8573 },
  { name: "Agra", state: "Uttar Pradesh", lat: 27.1767, lng: 78.0081 },
  { name: "Nashik", state: "Maharashtra", lat: 19.9975, lng: 73.7898 },
  { name: "Ranchi", state: "Jharkhand", lat: 23.3441, lng: 85.3096 },
  { name: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lng: 76.9558 },
  { name: "Kochi", state: "Kerala", lat: 9.9312, lng: 76.2673, aliases: ["Cochin"] },
  { name: "Guwahati", state: "Assam", lat: 26.1445, lng: 91.7362 },
  { name: "Chandigarh", state: "Chandigarh", lat: 30.7333, lng: 76.7794 },
  { name: "Thiruvananthapuram", state: "Kerala", lat: 8.5241, lng: 76.9366, aliases: ["Trivandrum"] },
  { name: "Bhubaneswar", state: "Odisha", lat: 20.2961, lng: 85.8245 },
  { name: "Raipur", state: "Chhattisgarh", lat: 21.2514, lng: 81.6296 },
  { name: "Dehradun", state: "Uttarakhand", lat: 30.3165, lng: 78.0322 },
  { name: "Amritsar", state: "Punjab", lat: 31.6340, lng: 74.8723 },
  { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lng: 82.9739, aliases: ["Banaras", "Kashi"] },
  { name: "Jodhpur", state: "Rajasthan", lat: 26.2389, lng: 73.0243 },
  { name: "Madurai", state: "Tamil Nadu", lat: 9.9252, lng: 78.1198 },
  { name: "Gwalior", state: "Madhya Pradesh", lat: 26.2183, lng: 78.1828 },
  { name: "Jabalpur", state: "Madhya Pradesh", lat: 23.1815, lng: 79.9864 },
  { name: "Rajkot", state: "Gujarat", lat: 22.3039, lng: 70.8022 },
  { name: "Prayagraj", state: "Uttar Pradesh", lat: 25.4358, lng: 81.8463, aliases: ["Allahabad"] },
  { name: "Srinagar", state: "Jammu and Kashmir", lat: 34.0837, lng: 74.7973 },
  { name: "Jammu", state: "Jammu and Kashmir", lat: 32.7266, lng: 74.8570 },

  // ---------- State capitals / UT HQs (smaller) ----------
  { name: "Shimla", state: "Himachal Pradesh", lat: 31.1048, lng: 77.1734 },
  { name: "Panaji", state: "Goa", lat: 15.4909, lng: 73.8278, aliases: ["Panjim"] },
  { name: "Gangtok", state: "Sikkim", lat: 27.3389, lng: 88.6065 },
  { name: "Shillong", state: "Meghalaya", lat: 25.5788, lng: 91.8933 },
  { name: "Aizawl", state: "Mizoram", lat: 23.7271, lng: 92.7176 },
  { name: "Imphal", state: "Manipur", lat: 24.8170, lng: 93.9368 },
  { name: "Kohima", state: "Nagaland", lat: 25.6751, lng: 94.1086 },
  { name: "Itanagar", state: "Arunachal Pradesh", lat: 27.0844, lng: 93.6053 },
  { name: "Agartala", state: "Tripura", lat: 23.8315, lng: 91.2868 },
  { name: "Puducherry", state: "Puducherry", lat: 11.9416, lng: 79.8083, aliases: ["Pondicherry"] },
  { name: "Port Blair", state: "Andaman and Nicobar Islands", lat: 11.6234, lng: 92.7265 },
  { name: "Leh", state: "Ladakh", lat: 34.1526, lng: 77.5771 },

  // ---------- Tier-2 ----------
  { name: "Mysuru", state: "Karnataka", lat: 12.2958, lng: 76.6394, aliases: ["Mysore"] },
  { name: "Mangaluru", state: "Karnataka", lat: 12.9141, lng: 74.8560, aliases: ["Mangalore"] },
  { name: "Hubballi", state: "Karnataka", lat: 15.3647, lng: 75.1240, aliases: ["Hubli"] },
  { name: "Belagavi", state: "Karnataka", lat: 15.8497, lng: 74.4977, aliases: ["Belgaum"] },
  { name: "Vijayawada", state: "Andhra Pradesh", lat: 16.5062, lng: 80.6480 },
  { name: "Guntur", state: "Andhra Pradesh", lat: 16.3067, lng: 80.4365 },
  { name: "Tirupati", state: "Andhra Pradesh", lat: 13.6288, lng: 79.4192 },
  { name: "Warangal", state: "Telangana", lat: 17.9689, lng: 79.5941 },
  { name: "Tiruchirappalli", state: "Tamil Nadu", lat: 10.7905, lng: 78.7047, aliases: ["Trichy"] },
  { name: "Salem", state: "Tamil Nadu", lat: 11.6643, lng: 78.1460 },
  { name: "Tirunelveli", state: "Tamil Nadu", lat: 8.7139, lng: 77.7567 },
  { name: "Vellore", state: "Tamil Nadu", lat: 12.9165, lng: 79.1325 },
  { name: "Thrissur", state: "Kerala", lat: 10.5276, lng: 76.2144, aliases: ["Trichur"] },
  { name: "Kozhikode", state: "Kerala", lat: 11.2588, lng: 75.7804, aliases: ["Calicut"] },
  { name: "Kollam", state: "Kerala", lat: 8.8932, lng: 76.6141, aliases: ["Quilon"] },
  { name: "Kannur", state: "Kerala", lat: 11.8745, lng: 75.3704, aliases: ["Cannanore"] },
  { name: "Solapur", state: "Maharashtra", lat: 17.6599, lng: 75.9064 },
  { name: "Chhatrapati Sambhajinagar", state: "Maharashtra", lat: 19.8762, lng: 75.3433, aliases: ["Aurangabad"] },
  { name: "Kolhapur", state: "Maharashtra", lat: 16.7050, lng: 74.2433 },
  { name: "Amravati", state: "Maharashtra", lat: 20.9374, lng: 77.7796 },
  { name: "Nanded", state: "Maharashtra", lat: 19.1383, lng: 77.3210 },
  { name: "Bhavnagar", state: "Gujarat", lat: 21.7645, lng: 72.1519 },
  { name: "Jamnagar", state: "Gujarat", lat: 22.4707, lng: 70.0577 },
  { name: "Junagadh", state: "Gujarat", lat: 21.5222, lng: 70.4579 },
  { name: "Gandhinagar", state: "Gujarat", lat: 23.2156, lng: 72.6369 },
  { name: "Udaipur", state: "Rajasthan", lat: 24.5854, lng: 73.7125 },
  { name: "Kota", state: "Rajasthan", lat: 25.2138, lng: 75.8648 },
  { name: "Ajmer", state: "Rajasthan", lat: 26.4499, lng: 74.6399 },
  { name: "Bikaner", state: "Rajasthan", lat: 28.0229, lng: 73.3119 },
  { name: "Meerut", state: "Uttar Pradesh", lat: 28.9845, lng: 77.7064 },
  { name: "Ghaziabad", state: "Uttar Pradesh", lat: 28.6692, lng: 77.4538 },
  { name: "Noida", state: "Uttar Pradesh", lat: 28.5355, lng: 77.3910 },
  { name: "Bareilly", state: "Uttar Pradesh", lat: 28.3670, lng: 79.4304 },
  { name: "Aligarh", state: "Uttar Pradesh", lat: 27.8974, lng: 78.0880 },
  { name: "Moradabad", state: "Uttar Pradesh", lat: 28.8386, lng: 78.7733 },
  { name: "Gorakhpur", state: "Uttar Pradesh", lat: 26.7606, lng: 83.3732 },
  { name: "Jhansi", state: "Uttar Pradesh", lat: 25.4484, lng: 78.5685 },
  { name: "Faridabad", state: "Haryana", lat: 28.4089, lng: 77.3178 },
  { name: "Gurugram", state: "Haryana", lat: 28.4595, lng: 77.0266, aliases: ["Gurgaon"] },
  { name: "Hisar", state: "Haryana", lat: 29.1492, lng: 75.7217 },
  { name: "Karnal", state: "Haryana", lat: 29.6857, lng: 76.9905 },
  { name: "Rohtak", state: "Haryana", lat: 28.8955, lng: 76.6066 },
  { name: "Ambala", state: "Haryana", lat: 30.3782, lng: 76.7767 },
  { name: "Jalandhar", state: "Punjab", lat: 31.3260, lng: 75.5762 },
  { name: "Patiala", state: "Punjab", lat: 30.3398, lng: 76.3869 },
  { name: "Bathinda", state: "Punjab", lat: 30.2110, lng: 74.9455 },
  { name: "Dhanbad", state: "Jharkhand", lat: 23.7957, lng: 86.4304 },
  { name: "Jamshedpur", state: "Jharkhand", lat: 22.8046, lng: 86.2029 },
  { name: "Bokaro", state: "Jharkhand", lat: 23.6693, lng: 86.1511 },
  { name: "Gaya", state: "Bihar", lat: 24.7914, lng: 84.9994 },
  { name: "Bhagalpur", state: "Bihar", lat: 25.2425, lng: 86.9842 },
  { name: "Muzaffarpur", state: "Bihar", lat: 26.1209, lng: 85.3647 },
  { name: "Darbhanga", state: "Bihar", lat: 26.1542, lng: 85.8918 },
  { name: "Cuttack", state: "Odisha", lat: 20.4625, lng: 85.8830 },
  { name: "Rourkela", state: "Odisha", lat: 22.2604, lng: 84.8536 },
  { name: "Sambalpur", state: "Odisha", lat: 21.4669, lng: 83.9812 },
  { name: "Brahmapur", state: "Odisha", lat: 19.3150, lng: 84.7941, aliases: ["Berhampur"] },
  { name: "Durgapur", state: "West Bengal", lat: 23.5204, lng: 87.3119 },
  { name: "Asansol", state: "West Bengal", lat: 23.6739, lng: 86.9524 },
  { name: "Siliguri", state: "West Bengal", lat: 26.7271, lng: 88.3953 },
  { name: "Bilaspur", state: "Chhattisgarh", lat: 22.0797, lng: 82.1409 },
  { name: "Bhilai", state: "Chhattisgarh", lat: 21.1938, lng: 81.3509 },
  { name: "Korba", state: "Chhattisgarh", lat: 22.3595, lng: 82.7501 },
  { name: "Ujjain", state: "Madhya Pradesh", lat: 23.1765, lng: 75.7885 },
  { name: "Sagar", state: "Madhya Pradesh", lat: 23.8388, lng: 78.7378 },
  { name: "Rewa", state: "Madhya Pradesh", lat: 24.5362, lng: 81.3037 },
  { name: "Satna", state: "Madhya Pradesh", lat: 24.6005, lng: 80.8322 },
  { name: "Haridwar", state: "Uttarakhand", lat: 29.9457, lng: 78.1642 },
  { name: "Haldwani", state: "Uttarakhand", lat: 29.2183, lng: 79.5130 },
  { name: "Rishikesh", state: "Uttarakhand", lat: 30.0869, lng: 78.2676 },
  { name: "Nizamabad", state: "Telangana", lat: 18.6725, lng: 78.0941 },
  { name: "Kurnool", state: "Andhra Pradesh", lat: 15.8281, lng: 78.0373 },
  { name: "Howrah", state: "West Bengal", lat: 22.5958, lng: 88.2636 },

  // ---------- The obscure end (district HQs & small towns) ----------
  // Northeast
  { name: "Champhai", state: "Mizoram", lat: 23.4730, lng: 93.3290 },
  { name: "Lunglei", state: "Mizoram", lat: 22.8800, lng: 92.7330 },
  { name: "Siaha", state: "Mizoram", lat: 22.4900, lng: 92.9800, aliases: ["Saiha"] },
  { name: "Kolasib", state: "Mizoram", lat: 24.2240, lng: 92.6790 },
  { name: "Phek", state: "Nagaland", lat: 25.6660, lng: 94.4720 },
  { name: "Mokokchung", state: "Nagaland", lat: 26.3220, lng: 94.5150 },
  { name: "Tuensang", state: "Nagaland", lat: 26.2680, lng: 94.8270 },
  { name: "Mon", state: "Nagaland", lat: 26.7460, lng: 95.0980 },
  { name: "Tawang", state: "Arunachal Pradesh", lat: 27.5860, lng: 91.8590 },
  { name: "Ziro", state: "Arunachal Pradesh", lat: 27.5450, lng: 93.8290 },
  { name: "Pasighat", state: "Arunachal Pradesh", lat: 28.0660, lng: 95.3260 },
  { name: "Tezu", state: "Arunachal Pradesh", lat: 27.9180, lng: 96.1690 },
  { name: "Dhubri", state: "Assam", lat: 26.0207, lng: 89.9869 },
  { name: "Diphu", state: "Assam", lat: 25.8430, lng: 93.4310 },
  { name: "Silchar", state: "Assam", lat: 24.8333, lng: 92.7789 },
  { name: "Dibrugarh", state: "Assam", lat: 27.4728, lng: 94.9120 },
  { name: "Jorhat", state: "Assam", lat: 26.7509, lng: 94.2037 },
  { name: "Tezpur", state: "Assam", lat: 26.6338, lng: 92.7926 },
  { name: "North Lakhimpur", state: "Assam", lat: 27.2350, lng: 94.1060 },
  { name: "Tura", state: "Meghalaya", lat: 25.5140, lng: 90.2030 },
  { name: "Jowai", state: "Meghalaya", lat: 25.4510, lng: 92.1960 },
  { name: "Williamnagar", state: "Meghalaya", lat: 25.4960, lng: 90.6170 },
  { name: "Senapati", state: "Manipur", lat: 25.2700, lng: 94.0220 },
  { name: "Churachandpur", state: "Manipur", lat: 24.3340, lng: 93.6840 },
  { name: "Ukhrul", state: "Manipur", lat: 25.0490, lng: 94.3620 },
  { name: "Thoubal", state: "Manipur", lat: 24.6380, lng: 94.0190 },
  { name: "Dharmanagar", state: "Tripura", lat: 24.3700, lng: 92.1660 },
  { name: "Kailashahar", state: "Tripura", lat: 24.3320, lng: 92.0080 },
  { name: "Belonia", state: "Tripura", lat: 23.2540, lng: 91.4530 },
  { name: "Namchi", state: "Sikkim", lat: 27.1670, lng: 88.3630 },
  { name: "Mangan", state: "Sikkim", lat: 27.5070, lng: 88.5220 },
  { name: "Gyalshing", state: "Sikkim", lat: 27.2880, lng: 88.2600, aliases: ["Geyzing"] },

  // Rajasthan
  { name: "Baran", state: "Rajasthan", lat: 25.1010, lng: 76.5130 },
  { name: "Sirohi", state: "Rajasthan", lat: 24.8850, lng: 72.8620 },
  { name: "Pratapgarh", state: "Rajasthan", lat: 24.0320, lng: 74.7800 },
  { name: "Jhalawar", state: "Rajasthan", lat: 24.5970, lng: 76.1650 },
  { name: "Banswara", state: "Rajasthan", lat: 23.5460, lng: 74.4350 },
  { name: "Dungarpur", state: "Rajasthan", lat: 23.8430, lng: 73.7140 },
  { name: "Karauli", state: "Rajasthan", lat: 26.4980, lng: 77.0260 },

  // Madhya Pradesh
  { name: "Sheopur", state: "Madhya Pradesh", lat: 25.6670, lng: 76.6960 },
  { name: "Mandla", state: "Madhya Pradesh", lat: 22.5980, lng: 80.3710 },
  { name: "Dindori", state: "Madhya Pradesh", lat: 22.9410, lng: 81.0780 },
  { name: "Shahdol", state: "Madhya Pradesh", lat: 23.2960, lng: 81.3560 },
  { name: "Sidhi", state: "Madhya Pradesh", lat: 24.4070, lng: 81.8820 },
  { name: "Datia", state: "Madhya Pradesh", lat: 25.6660, lng: 78.4600 },
  { name: "Betul", state: "Madhya Pradesh", lat: 21.9010, lng: 77.9010 },

  // Chhattisgarh
  { name: "Kanker", state: "Chhattisgarh", lat: 20.2710, lng: 81.4920 },
  { name: "Jagdalpur", state: "Chhattisgarh", lat: 19.0748, lng: 82.0030 },
  { name: "Dantewada", state: "Chhattisgarh", lat: 18.8980, lng: 81.3490 },
  { name: "Kondagaon", state: "Chhattisgarh", lat: 19.5910, lng: 81.6630 },
  { name: "Jashpur Nagar", state: "Chhattisgarh", lat: 22.8870, lng: 84.1390 },

  // Odisha
  { name: "Nabarangpur", state: "Odisha", lat: 19.2300, lng: 82.5470 },
  { name: "Malkangiri", state: "Odisha", lat: 18.3480, lng: 81.8880 },
  { name: "Rayagada", state: "Odisha", lat: 19.1710, lng: 83.4160 },
  { name: "Koraput", state: "Odisha", lat: 18.8120, lng: 82.7110 },
  { name: "Phulbani", state: "Odisha", lat: 20.4710, lng: 84.2300 },
  { name: "Bhadrak", state: "Odisha", lat: 21.0570, lng: 86.4960 },
  { name: "Kendrapara", state: "Odisha", lat: 20.5000, lng: 86.4220 },

  // Bihar
  { name: "Kishanganj", state: "Bihar", lat: 26.1020, lng: 87.9450 },
  { name: "Araria", state: "Bihar", lat: 26.1490, lng: 87.5160 },
  { name: "Supaul", state: "Bihar", lat: 26.1260, lng: 86.6050 },
  { name: "Madhepura", state: "Bihar", lat: 25.9210, lng: 86.7920 },
  { name: "Jamui", state: "Bihar", lat: 24.9270, lng: 86.2250 },
  { name: "Banka", state: "Bihar", lat: 24.8880, lng: 86.9220 },

  // Jharkhand
  { name: "Sahibganj", state: "Jharkhand", lat: 25.2380, lng: 87.6410 },
  { name: "Pakur", state: "Jharkhand", lat: 24.6330, lng: 87.8480 },
  { name: "Simdega", state: "Jharkhand", lat: 22.6160, lng: 84.5160 },
  { name: "Khunti", state: "Jharkhand", lat: 23.0710, lng: 85.2780 },
  { name: "Gumla", state: "Jharkhand", lat: 23.0440, lng: 84.5410 },
  { name: "Latehar", state: "Jharkhand", lat: 23.7440, lng: 84.5000 },

  // Karnataka
  { name: "Chamarajanagar", state: "Karnataka", lat: 11.9230, lng: 76.9430 },
  { name: "Yadgir", state: "Karnataka", lat: 16.7700, lng: 77.1380 },
  { name: "Koppal", state: "Karnataka", lat: 15.3500, lng: 76.1540 },
  { name: "Gadag", state: "Karnataka", lat: 15.4290, lng: 75.6360 },
  { name: "Haveri", state: "Karnataka", lat: 14.7950, lng: 75.4040 },
  { name: "Chikkamagaluru", state: "Karnataka", lat: 13.3160, lng: 75.7720, aliases: ["Chikmagalur"] },
  { name: "Madikeri", state: "Karnataka", lat: 12.4200, lng: 75.7400, aliases: ["Mercara", "Kodagu"] },
  { name: "Bidar", state: "Karnataka", lat: 17.9120, lng: 77.5200 },
  { name: "Raichur", state: "Karnataka", lat: 16.2070, lng: 77.3550 },

  // Telangana / Andhra
  { name: "Mancherial", state: "Telangana", lat: 18.8700, lng: 79.4440 },
  { name: "Adilabad", state: "Telangana", lat: 19.6640, lng: 78.5320 },
  { name: "Nirmal", state: "Telangana", lat: 19.0970, lng: 78.3440 },
  { name: "Kothagudem", state: "Telangana", lat: 17.5530, lng: 80.6190 },
  { name: "Mahabubnagar", state: "Telangana", lat: 16.7480, lng: 78.0030 },
  { name: "Vizianagaram", state: "Andhra Pradesh", lat: 18.1070, lng: 83.3950 },
  { name: "Srikakulam", state: "Andhra Pradesh", lat: 18.2960, lng: 83.8970 },
  { name: "Anantapur", state: "Andhra Pradesh", lat: 14.6810, lng: 77.6000 },
  { name: "Kadapa", state: "Andhra Pradesh", lat: 14.4670, lng: 78.8240, aliases: ["Cuddapah"] },
  { name: "Ongole", state: "Andhra Pradesh", lat: 15.5060, lng: 80.0490 },
  { name: "Nandyal", state: "Andhra Pradesh", lat: 15.4780, lng: 78.4830 },

  // Maharashtra
  { name: "Nandurbar", state: "Maharashtra", lat: 21.3670, lng: 74.2400 },
  { name: "Gadchiroli", state: "Maharashtra", lat: 20.1810, lng: 80.0030 },
  { name: "Gondia", state: "Maharashtra", lat: 21.4600, lng: 80.1960 },
  { name: "Washim", state: "Maharashtra", lat: 20.1110, lng: 77.1330 },
  { name: "Hingoli", state: "Maharashtra", lat: 19.7150, lng: 77.1490 },
  { name: "Dharashiv", state: "Maharashtra", lat: 18.1860, lng: 76.0420, aliases: ["Osmanabad"] },
  { name: "Latur", state: "Maharashtra", lat: 18.4088, lng: 76.5604 },
  { name: "Yavatmal", state: "Maharashtra", lat: 20.3880, lng: 78.1200 },

  // Tamil Nadu
  { name: "Theni", state: "Tamil Nadu", lat: 10.0150, lng: 77.4760 },
  { name: "Dindigul", state: "Tamil Nadu", lat: 10.3620, lng: 77.9810 },
  { name: "Karur", state: "Tamil Nadu", lat: 10.9570, lng: 78.0810 },
  { name: "Namakkal", state: "Tamil Nadu", lat: 11.2190, lng: 78.1670 },
  { name: "Pudukkottai", state: "Tamil Nadu", lat: 10.3790, lng: 78.8200 },
  { name: "Ramanathapuram", state: "Tamil Nadu", lat: 9.3640, lng: 78.8350 },
  { name: "Krishnagiri", state: "Tamil Nadu", lat: 12.5190, lng: 78.2140 },
  { name: "Nagapattinam", state: "Tamil Nadu", lat: 10.7660, lng: 79.8420 },

  // Kerala
  { name: "Kalpetta", state: "Kerala", lat: 11.6050, lng: 76.0830, aliases: ["Wayanad"] },
  { name: "Painavu", state: "Kerala", lat: 9.8500, lng: 76.9700, aliases: ["Idukki"] },
  { name: "Pathanamthitta", state: "Kerala", lat: 9.2640, lng: 76.7870 },
  { name: "Kasaragod", state: "Kerala", lat: 12.4980, lng: 74.9900 },
  { name: "Malappuram", state: "Kerala", lat: 11.0730, lng: 76.0740 },

  // Himachal / J&K / Ladakh / Uttarakhand hills
  { name: "Reckong Peo", state: "Himachal Pradesh", lat: 31.5390, lng: 78.2740, aliases: ["Kinnaur"] },
  { name: "Keylong", state: "Himachal Pradesh", lat: 32.5740, lng: 77.0290, aliases: ["Lahaul"] },
  { name: "Chamba", state: "Himachal Pradesh", lat: 32.5560, lng: 76.1260 },
  { name: "Kullu", state: "Himachal Pradesh", lat: 31.9580, lng: 77.1090 },
  { name: "Mandi", state: "Himachal Pradesh", lat: 31.7080, lng: 76.9320 },
  { name: "Kargil", state: "Ladakh", lat: 34.5580, lng: 76.1260 },
  { name: "Kupwara", state: "Jammu and Kashmir", lat: 34.5260, lng: 74.2550 },
  { name: "Anantnag", state: "Jammu and Kashmir", lat: 33.7310, lng: 75.1490 },
  { name: "Kishtwar", state: "Jammu and Kashmir", lat: 33.3110, lng: 75.7660 },
  { name: "Poonch", state: "Jammu and Kashmir", lat: 33.7700, lng: 74.0930 },
  { name: "Pithoragarh", state: "Uttarakhand", lat: 29.5830, lng: 80.2180 },
  { name: "Almora", state: "Uttarakhand", lat: 29.5970, lng: 79.6590 },
  { name: "Uttarkashi", state: "Uttarakhand", lat: 30.7300, lng: 78.4440 },
  { name: "Gopeshwar", state: "Uttarakhand", lat: 30.4060, lng: 79.3200, aliases: ["Chamoli"] },

  // Uttar Pradesh / WB / Gujarat obscure
  { name: "Lakhimpur Kheri", state: "Uttar Pradesh", lat: 27.9480, lng: 80.7790 },
  { name: "Bahraich", state: "Uttar Pradesh", lat: 27.5740, lng: 81.5940 },
  { name: "Sonbhadra", state: "Uttar Pradesh", lat: 24.6900, lng: 83.0680, aliases: ["Robertsganj"] },
  { name: "Chitrakoot", state: "Uttar Pradesh", lat: 25.2000, lng: 80.9000 },
  { name: "Cooch Behar", state: "West Bengal", lat: 26.3250, lng: 89.4480 },
  { name: "Jalpaiguri", state: "West Bengal", lat: 26.5430, lng: 88.7190 },
  { name: "Purulia", state: "West Bengal", lat: 23.3320, lng: 86.3650 },
  { name: "Bankura", state: "West Bengal", lat: 23.2320, lng: 87.0720 },
  { name: "Balurghat", state: "West Bengal", lat: 25.2210, lng: 88.7660 },
  { name: "Patan", state: "Gujarat", lat: 23.8500, lng: 72.1260 },
  { name: "Porbandar", state: "Gujarat", lat: 21.6420, lng: 69.6090 },
  { name: "Dahod", state: "Gujarat", lat: 22.8350, lng: 74.2540 },
  { name: "Bhuj", state: "Gujarat", lat: 23.2420, lng: 69.6660 },

  // ---------- Expansion: more district HQs & towns, all states/UTs ----------
  // Andhra Pradesh
  { name: "Eluru", state: "Andhra Pradesh", lat: 16.7107, lng: 81.0952 },
  { name: "Rajamahendravaram", state: "Andhra Pradesh", lat: 16.9891, lng: 81.7838, aliases: ["Rajahmundry"] },
  { name: "Kakinada", state: "Andhra Pradesh", lat: 16.9891, lng: 82.2475, aliases: ["Cocanada"] },
  { name: "Nellore", state: "Andhra Pradesh", lat: 14.4426, lng: 79.9865 },
  { name: "Chittoor", state: "Andhra Pradesh", lat: 13.2172, lng: 79.1003 },
  { name: "Machilipatnam", state: "Andhra Pradesh", lat: 16.1875, lng: 81.1389, aliases: ["Masulipatnam", "Bandar"] },

  // Telangana
  { name: "Karimnagar", state: "Telangana", lat: 18.4386, lng: 79.1288 },
  { name: "Khammam", state: "Telangana", lat: 17.2473, lng: 80.1514 },
  { name: "Ramagundam", state: "Telangana", lat: 18.7639, lng: 79.4750 },
  { name: "Siddipet", state: "Telangana", lat: 18.1018, lng: 78.8520 },
  { name: "Nalgonda", state: "Telangana", lat: 17.0575, lng: 79.2684 },
  { name: "Sangareddy", state: "Telangana", lat: 17.6248, lng: 78.0866 },

  // Tamil Nadu
  { name: "Erode", state: "Tamil Nadu", lat: 11.3410, lng: 77.7172 },
  { name: "Tiruppur", state: "Tamil Nadu", lat: 11.1085, lng: 77.3411, aliases: ["Tirupur"] },
  { name: "Thanjavur", state: "Tamil Nadu", lat: 10.7870, lng: 79.1378, aliases: ["Tanjore"] },
  { name: "Thoothukudi", state: "Tamil Nadu", lat: 8.7642, lng: 78.1348, aliases: ["Tuticorin"] },
  { name: "Kanchipuram", state: "Tamil Nadu", lat: 12.8342, lng: 79.7036, aliases: ["Kancheepuram"] },
  { name: "Tiruvannamalai", state: "Tamil Nadu", lat: 12.2253, lng: 79.0747 },
  { name: "Nagercoil", state: "Tamil Nadu", lat: 8.1780, lng: 77.4280 },
  { name: "Udhagamandalam", state: "Tamil Nadu", lat: 11.4102, lng: 76.6950, aliases: ["Ooty", "Ootacamund"] },

  // Kerala
  { name: "Alappuzha", state: "Kerala", lat: 9.4981, lng: 76.3388, aliases: ["Alleppey"] },
  { name: "Kottayam", state: "Kerala", lat: 9.5916, lng: 76.5222 },
  { name: "Palakkad", state: "Kerala", lat: 10.7867, lng: 76.6548, aliases: ["Palghat"] },

  // Karnataka
  { name: "Davangere", state: "Karnataka", lat: 14.4644, lng: 75.9218, aliases: ["Davanagere"] },
  { name: "Ballari", state: "Karnataka", lat: 15.1394, lng: 76.9214, aliases: ["Bellary"] },
  { name: "Vijayapura", state: "Karnataka", lat: 16.8302, lng: 75.7100, aliases: ["Bijapur"] },
  { name: "Kalaburagi", state: "Karnataka", lat: 17.3297, lng: 76.8343, aliases: ["Gulbarga"] },
  { name: "Shivamogga", state: "Karnataka", lat: 13.9299, lng: 75.5681, aliases: ["Shimoga"] },
  { name: "Tumakuru", state: "Karnataka", lat: 13.3392, lng: 77.1140, aliases: ["Tumkur"] },
  { name: "Udupi", state: "Karnataka", lat: 13.3409, lng: 74.7421 },
  { name: "Karwar", state: "Karnataka", lat: 14.8137, lng: 74.1290 },

  // Maharashtra
  { name: "Akola", state: "Maharashtra", lat: 20.7002, lng: 77.0082 },
  { name: "Jalgaon", state: "Maharashtra", lat: 21.0077, lng: 75.5626 },
  { name: "Ahilyanagar", state: "Maharashtra", lat: 19.0948, lng: 74.7480, aliases: ["Ahmednagar"] },
  { name: "Sangli", state: "Maharashtra", lat: 16.8524, lng: 74.5815 },
  { name: "Ratnagiri", state: "Maharashtra", lat: 16.9902, lng: 73.3120 },
  { name: "Chandrapur", state: "Maharashtra", lat: 19.9615, lng: 79.2961 },
  { name: "Parbhani", state: "Maharashtra", lat: 19.2686, lng: 76.7708 },
  { name: "Beed", state: "Maharashtra", lat: 18.9891, lng: 75.7601, aliases: ["Bid"] },
  { name: "Alibag", state: "Maharashtra", lat: 18.6411, lng: 72.8724, aliases: ["Alibaug"] },

  // Gujarat
  { name: "Mehsana", state: "Gujarat", lat: 23.5880, lng: 72.3693, aliases: ["Mahesana"] },
  { name: "Palanpur", state: "Gujarat", lat: 24.1725, lng: 72.4346 },
  { name: "Surendranagar", state: "Gujarat", lat: 22.7271, lng: 71.6486 },
  { name: "Amreli", state: "Gujarat", lat: 21.6032, lng: 71.2221 },
  { name: "Bharuch", state: "Gujarat", lat: 21.7051, lng: 72.9959, aliases: ["Broach"] },
  { name: "Navsari", state: "Gujarat", lat: 20.9467, lng: 72.9520 },
  { name: "Morbi", state: "Gujarat", lat: 22.8173, lng: 70.8378, aliases: ["Morvi"] },
  { name: "Ahwa", state: "Gujarat", lat: 20.7575, lng: 73.6863 },

  // Rajasthan
  { name: "Alwar", state: "Rajasthan", lat: 27.5530, lng: 76.6346 },
  { name: "Bharatpur", state: "Rajasthan", lat: 27.2173, lng: 77.4901 },
  { name: "Sikar", state: "Rajasthan", lat: 27.6094, lng: 75.1399 },
  { name: "Jhunjhunu", state: "Rajasthan", lat: 28.1289, lng: 75.3995 },
  { name: "Sri Ganganagar", state: "Rajasthan", lat: 29.9038, lng: 73.8772, aliases: ["Ganganagar"] },
  { name: "Barmer", state: "Rajasthan", lat: 25.7521, lng: 71.3967 },
  { name: "Jaisalmer", state: "Rajasthan", lat: 26.9157, lng: 70.9083 },
  { name: "Nagaur", state: "Rajasthan", lat: 27.1991, lng: 73.7399 },
  { name: "Bhilwara", state: "Rajasthan", lat: 25.3463, lng: 74.6364 },
  { name: "Chittorgarh", state: "Rajasthan", lat: 24.8829, lng: 74.6230, aliases: ["Chittaurgarh"] },

  // Uttar Pradesh
  { name: "Saharanpur", state: "Uttar Pradesh", lat: 29.9680, lng: 77.5552 },
  { name: "Muzaffarnagar", state: "Uttar Pradesh", lat: 29.4727, lng: 77.7085 },
  { name: "Rampur", state: "Uttar Pradesh", lat: 28.8103, lng: 79.0250 },
  { name: "Ayodhya", state: "Uttar Pradesh", lat: 26.7990, lng: 82.2047, aliases: ["Faizabad"] },
  { name: "Azamgarh", state: "Uttar Pradesh", lat: 26.0685, lng: 83.1836 },
  { name: "Ghazipur", state: "Uttar Pradesh", lat: 25.5838, lng: 83.5776 },
  { name: "Mirzapur", state: "Uttar Pradesh", lat: 25.1449, lng: 82.5690 },
  { name: "Mathura", state: "Uttar Pradesh", lat: 27.4924, lng: 77.6737 },
  { name: "Rae Bareli", state: "Uttar Pradesh", lat: 26.2309, lng: 81.2409, aliases: ["Raebareli"] },

  // Uttarakhand
  { name: "Nainital", state: "Uttarakhand", lat: 29.3803, lng: 79.4636 },
  { name: "Rudrapur", state: "Uttarakhand", lat: 28.9800, lng: 79.4000 },
  { name: "New Tehri", state: "Uttarakhand", lat: 30.3780, lng: 78.4320, aliases: ["Tehri"] },
  { name: "Bageshwar", state: "Uttarakhand", lat: 29.8362, lng: 79.7714 },

  // Himachal Pradesh
  { name: "Solan", state: "Himachal Pradesh", lat: 30.9083, lng: 77.0998 },
  { name: "Dharamshala", state: "Himachal Pradesh", lat: 32.2190, lng: 76.3234, aliases: ["Dharamsala"] },
  { name: "Hamirpur", state: "Himachal Pradesh", lat: 31.6862, lng: 76.5213 },
  { name: "Bilaspur", state: "Himachal Pradesh", lat: 31.3325, lng: 76.7553 },
  { name: "Nahan", state: "Himachal Pradesh", lat: 30.5610, lng: 77.2950 },

  // Punjab
  { name: "Mohali", state: "Punjab", lat: 30.7046, lng: 76.7179, aliases: ["Sahibzada Ajit Singh Nagar", "SAS Nagar"] },
  { name: "Hoshiarpur", state: "Punjab", lat: 31.5320, lng: 75.9170 },
  { name: "Pathankot", state: "Punjab", lat: 32.2643, lng: 75.6527 },
  { name: "Moga", state: "Punjab", lat: 30.8160, lng: 75.1710 },
  { name: "Firozpur", state: "Punjab", lat: 30.9320, lng: 74.6150, aliases: ["Ferozepur"] },
  { name: "Sangrur", state: "Punjab", lat: 30.2458, lng: 75.8421 },
  { name: "Gurdaspur", state: "Punjab", lat: 32.0420, lng: 75.4050 },

  // Haryana
  { name: "Panipat", state: "Haryana", lat: 29.3909, lng: 76.9635 },
  { name: "Sonipat", state: "Haryana", lat: 28.9931, lng: 77.0151, aliases: ["Sonepat"] },
  { name: "Panchkula", state: "Haryana", lat: 30.6942, lng: 76.8606 },
  { name: "Sirsa", state: "Haryana", lat: 29.5349, lng: 75.0280 },
  { name: "Bhiwani", state: "Haryana", lat: 28.7930, lng: 76.1390 },
  { name: "Narnaul", state: "Haryana", lat: 28.0444, lng: 76.1054 },
  { name: "Kurukshetra", state: "Haryana", lat: 29.9695, lng: 76.8783, aliases: ["Thanesar"] },

  // Bihar
  { name: "Purnia", state: "Bihar", lat: 25.7771, lng: 87.4753, aliases: ["Purnea"] },
  { name: "Katihar", state: "Bihar", lat: 25.5392, lng: 87.5719 },
  { name: "Begusarai", state: "Bihar", lat: 25.4182, lng: 86.1336 },
  { name: "Sitamarhi", state: "Bihar", lat: 26.5933, lng: 85.4906 },
  { name: "Motihari", state: "Bihar", lat: 26.6489, lng: 84.9170 },
  { name: "Bettiah", state: "Bihar", lat: 26.8021, lng: 84.5028 },
  { name: "Bihar Sharif", state: "Bihar", lat: 25.1979, lng: 85.5239, aliases: ["Biharsharif"] },
  { name: "Sasaram", state: "Bihar", lat: 24.9489, lng: 84.0297, aliases: ["Sasram"] },

  // Jharkhand
  { name: "Hazaribagh", state: "Jharkhand", lat: 23.9925, lng: 85.3637, aliases: ["Hazaribag"] },
  { name: "Giridih", state: "Jharkhand", lat: 24.1854, lng: 86.3000 },
  { name: "Deoghar", state: "Jharkhand", lat: 24.4823, lng: 86.6961, aliases: ["Baidyanath Dham"] },
  { name: "Dumka", state: "Jharkhand", lat: 24.2685, lng: 87.2488 },
  { name: "Chaibasa", state: "Jharkhand", lat: 22.5526, lng: 85.8000 },
  { name: "Medininagar", state: "Jharkhand", lat: 24.0445, lng: 84.0669, aliases: ["Daltonganj"] },

  // West Bengal
  { name: "Malda", state: "West Bengal", lat: 25.0108, lng: 88.1411, aliases: ["English Bazar", "Maldah"] },
  { name: "Berhampore", state: "West Bengal", lat: 24.0988, lng: 88.2461, aliases: ["Baharampur"] },
  { name: "Krishnanagar", state: "West Bengal", lat: 23.4058, lng: 88.4905 },
  { name: "Midnapore", state: "West Bengal", lat: 22.4240, lng: 87.3190, aliases: ["Medinipur"] },
  { name: "Raiganj", state: "West Bengal", lat: 25.6210, lng: 88.1230 },
  { name: "Alipurduar", state: "West Bengal", lat: 26.4920, lng: 89.5270 },
  { name: "Darjeeling", state: "West Bengal", lat: 27.0410, lng: 88.2663 },
  { name: "Kalimpong", state: "West Bengal", lat: 27.0600, lng: 88.4740 },

  // Odisha
  { name: "Puri", state: "Odisha", lat: 19.8135, lng: 85.8312 },
  { name: "Balasore", state: "Odisha", lat: 21.4942, lng: 86.9320, aliases: ["Baleswar", "Baleshwar"] },
  { name: "Baripada", state: "Odisha", lat: 21.9322, lng: 86.7517 },
  { name: "Keonjhar", state: "Odisha", lat: 21.6289, lng: 85.5817, aliases: ["Kendujhar"] },
  { name: "Bolangir", state: "Odisha", lat: 20.7100, lng: 83.4900, aliases: ["Balangir"] },
  { name: "Jharsuguda", state: "Odisha", lat: 21.8554, lng: 84.0062 },
  { name: "Bhawanipatna", state: "Odisha", lat: 19.9070, lng: 83.1660 },
  { name: "Paralakhemundi", state: "Odisha", lat: 18.7800, lng: 84.0900, aliases: ["Parlakhemundi", "Paralakhemedi"] },

  // Chhattisgarh
  { name: "Ambikapur", state: "Chhattisgarh", lat: 23.1190, lng: 83.1950 },
  { name: "Raigarh", state: "Chhattisgarh", lat: 21.8974, lng: 83.3950 },
  { name: "Rajnandgaon", state: "Chhattisgarh", lat: 21.0972, lng: 81.0302 },
  { name: "Durg", state: "Chhattisgarh", lat: 21.1904, lng: 81.2849 },
  { name: "Kawardha", state: "Chhattisgarh", lat: 22.0089, lng: 81.2290, aliases: ["Kabirdham"] },
  { name: "Sukma", state: "Chhattisgarh", lat: 18.3880, lng: 81.6610 },

  // Madhya Pradesh
  { name: "Ratlam", state: "Madhya Pradesh", lat: 23.3315, lng: 75.0367 },
  { name: "Khandwa", state: "Madhya Pradesh", lat: 21.8257, lng: 76.3522 },
  { name: "Burhanpur", state: "Madhya Pradesh", lat: 21.3091, lng: 76.2300 },
  { name: "Narmadapuram", state: "Madhya Pradesh", lat: 22.7530, lng: 77.7220, aliases: ["Hoshangabad"] },
  { name: "Shivpuri", state: "Madhya Pradesh", lat: 25.4231, lng: 77.6624 },
  { name: "Chhatarpur", state: "Madhya Pradesh", lat: 24.9180, lng: 79.5880 },
  { name: "Panna", state: "Madhya Pradesh", lat: 24.7180, lng: 80.1820 },
  { name: "Chhindwara", state: "Madhya Pradesh", lat: 22.0574, lng: 78.9382 },
  { name: "Balaghat", state: "Madhya Pradesh", lat: 21.8130, lng: 80.1840 },

  // Assam
  { name: "Nagaon", state: "Assam", lat: 26.3464, lng: 92.6840, aliases: ["Nowgong"] },
  { name: "Barpeta", state: "Assam", lat: 26.3225, lng: 91.0061 },
  { name: "Bongaigaon", state: "Assam", lat: 26.4830, lng: 90.5580 },
  { name: "Kokrajhar", state: "Assam", lat: 26.4010, lng: 90.2720 },
  { name: "Haflong", state: "Assam", lat: 25.1690, lng: 93.0170 },
  { name: "Sivasagar", state: "Assam", lat: 26.9826, lng: 94.6425, aliases: ["Sibsagar"] },
  { name: "Tinsukia", state: "Assam", lat: 27.4922, lng: 95.3468 },

  // Arunachal Pradesh
  { name: "Bomdila", state: "Arunachal Pradesh", lat: 27.2645, lng: 92.4159 },
  { name: "Aalo", state: "Arunachal Pradesh", lat: 28.1664, lng: 94.8006, aliases: ["Along"] },
  { name: "Roing", state: "Arunachal Pradesh", lat: 28.1440, lng: 95.8400 },

  // Nagaland
  { name: "Dimapur", state: "Nagaland", lat: 25.9091, lng: 93.7270 },
  { name: "Wokha", state: "Nagaland", lat: 26.0980, lng: 94.2580 },
  { name: "Zunheboto", state: "Nagaland", lat: 26.0140, lng: 94.5170 },

  // Manipur
  { name: "Tamenglong", state: "Manipur", lat: 24.9870, lng: 93.5000 },
  { name: "Jiribam", state: "Manipur", lat: 24.8090, lng: 93.1170 },
  { name: "Kakching", state: "Manipur", lat: 24.4980, lng: 93.9810 },

  // Meghalaya
  { name: "Nongstoin", state: "Meghalaya", lat: 25.5170, lng: 91.2660 },
  { name: "Baghmara", state: "Meghalaya", lat: 25.1980, lng: 90.6340 },
  { name: "Nongpoh", state: "Meghalaya", lat: 25.9020, lng: 91.8770 },

  // Mizoram
  { name: "Serchhip", state: "Mizoram", lat: 23.3010, lng: 92.8420 },
  { name: "Lawngtlai", state: "Mizoram", lat: 22.5310, lng: 92.8980 },
  { name: "Mamit", state: "Mizoram", lat: 23.9330, lng: 92.4900 },

  // Tripura
  { name: "Udaipur", state: "Tripura", lat: 23.5330, lng: 91.4860 },
  { name: "Ambassa", state: "Tripura", lat: 23.9360, lng: 91.8540 },
  { name: "Khowai", state: "Tripura", lat: 24.0730, lng: 91.6050 },

  // Sikkim
  { name: "Pakyong", state: "Sikkim", lat: 27.2330, lng: 88.5900 },
  { name: "Soreng", state: "Sikkim", lat: 27.1700, lng: 88.1900 },

  // Goa
  { name: "Margao", state: "Goa", lat: 15.2730, lng: 73.9580, aliases: ["Madgaon"] },
  { name: "Mapusa", state: "Goa", lat: 15.5910, lng: 73.8090 },
  { name: "Vasco da Gama", state: "Goa", lat: 15.3960, lng: 73.8160, aliases: ["Vasco"] },
  { name: "Ponda", state: "Goa", lat: 15.4030, lng: 74.0150 },

  // Jammu & Kashmir
  { name: "Baramulla", state: "Jammu and Kashmir", lat: 34.1980, lng: 74.3640, aliases: ["Baramula"] },
  { name: "Pulwama", state: "Jammu and Kashmir", lat: 33.8740, lng: 74.8990 },
  { name: "Shopian", state: "Jammu and Kashmir", lat: 33.7080, lng: 74.8330, aliases: ["Shupiyan"] },
  { name: "Budgam", state: "Jammu and Kashmir", lat: 34.0150, lng: 74.7200 },
  { name: "Bandipora", state: "Jammu and Kashmir", lat: 34.4180, lng: 74.6430, aliases: ["Bandipore"] },
  { name: "Doda", state: "Jammu and Kashmir", lat: 33.1460, lng: 75.5470 },
  { name: "Udhampur", state: "Jammu and Kashmir", lat: 32.9160, lng: 75.1420 },
  { name: "Kathua", state: "Jammu and Kashmir", lat: 32.3700, lng: 75.5170 },
  { name: "Rajouri", state: "Jammu and Kashmir", lat: 33.3770, lng: 74.3120, aliases: ["Rajauri"] },

  // Puducherry (UT)
  { name: "Karaikal", state: "Puducherry", lat: 10.9254, lng: 79.8380 },
  { name: "Mahe", state: "Puducherry", lat: 11.7011, lng: 75.5367 },
  { name: "Yanam", state: "Puducherry", lat: 16.7330, lng: 82.2170 },

  // Andaman & Nicobar
  { name: "Car Nicobar", state: "Andaman and Nicobar Islands", lat: 9.1620, lng: 92.7680, aliases: ["Malacca"] },
  { name: "Mayabunder", state: "Andaman and Nicobar Islands", lat: 12.9260, lng: 92.8960 },

  // Lakshadweep
  { name: "Kavaratti", state: "Lakshadweep", lat: 10.5669, lng: 72.6420 },

  // Dadra & Nagar Haveli and Daman & Diu
  { name: "Silvassa", state: "Dadra and Nagar Haveli and Daman and Diu", lat: 20.2666, lng: 73.0166 },
  { name: "Daman", state: "Dadra and Nagar Haveli and Daman and Diu", lat: 20.3974, lng: 72.8328 },
  { name: "Diu", state: "Dadra and Nagar Haveli and Daman and Diu", lat: 20.7144, lng: 70.9874 },
];
