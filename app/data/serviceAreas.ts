export interface ServiceArea {
  id: string;
  name: string;
  fullAddress: string;
  lat: number;
  lng: number;
  pincode?: string;
  shortDesc?: string;
}

export const BASE_LOCATION = {
  address: "No 37, Tatvamsi Nilaya, Kempegowdanagar, Bengaluru, Karnataka 560091",
  lat: 12.9903,
  lng: 77.4773,
  pincode: "560091",
};

export const BUSINESS_CATEGORIES = [
  "Auto repair shop (Primary)",
  "Mechanic",
  "Pest control service",
  "Auto electrical service",
];

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: "herohalli",
    name: "Herohalli",
    fullAddress: "Herohalli, Karnataka, India",
    lat: 12.9912,
    lng: 77.487,
    shortDesc: "Near Magadi Road & Sunkadakatte",
  },
  {
    id: "laggere",
    name: "Laggere",
    fullAddress: "Laggere, Bengaluru, Karnataka, India",
    lat: 13.0109,
    lng: 77.5207,
    shortDesc: "West Bengaluru residential & industrial",
  },
  {
    id: "kempegowda-nagar",
    name: "Kempegowda Nagar",
    fullAddress: "Kempegowda Nagar, Bengaluru, Karnataka, India",
    lat: 12.949,
    lng: 77.57,
    shortDesc: "Kempegowda Nagar locality",
  },
  {
    id: "sunkadakatte",
    name: "Sunkadakatte",
    fullAddress: "Sunkadakatte, Bengaluru, Karnataka 560091, India",
    lat: 12.995,
    lng: 77.5065,
    pincode: "560091",
    shortDesc: "Magadi Main Road, 560091",
  },
  {
    id: "kamakshipalya",
    name: "Kamakshipalya",
    fullAddress: "Kamakshipalya, Bengaluru, Karnataka 560079, India",
    lat: 12.9824,
    lng: 77.5226,
    pincode: "560079",
    shortDesc: "Near Magadi Road, 560079",
  },
  {
    id: "mc-layout-vijayanagar",
    name: "MC Layout, Vijayanagar",
    fullAddress: "MC Layout, Vijayanagar, Bengaluru, Karnataka, India",
    lat: 12.9731,
    lng: 77.5354,
    shortDesc: "MC Layout & Vijayanagar",
  },
  {
    id: "kempegowdanagar-byadarahalli",
    name: "Kempegowdanagar, Byadarahalli",
    fullAddress: "Kempegowdanagar, Byadarahalli, Bengaluru, Karnataka, India",
    lat: 12.9903,
    lng: 77.4773,
    shortDesc: "Near Byadarahalli base",
  },
  {
    id: "vishwaneedam-sunkadakatte",
    name: "Vishwaneedam, Sunkadakatte",
    fullAddress: "Vishwaneedam, Venkateshwara Layout, Sunkadakatte, Bengaluru, Karnataka 560091, India",
    lat: 13.0015,
    lng: 77.4875,
    pincode: "560091",
    shortDesc: "Venkateshwara Layout, 560091",
  },
];
