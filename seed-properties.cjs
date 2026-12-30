const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const serviceAccount = require("./serviceAccountKey.json");

initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();
const properties = [
  {
    title: "The Sunrise Villa",
    city: "Lucknow",
    type: "Villa",
    purpose: "Sale",
    price: 12500000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2600,
    description: "A spacious villa with a welcoming layout and comfortable family spaces.",
    status: "available",
  },
  {
    title: "The Urban Nest",
    city: "Lucknow",
    type: "Apartment",
    purpose: "Rent",
    price: 22000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1050,
    description: "A practical apartment in a well-connected residential area.",
    status: "available",
  },
  {
    title: "The Green Retreat",
    city: "Kanpur",
    type: "Villa",
    purpose: "Sale",
    price: 9800000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2400,
    description: "A comfortable villa with spacious family living areas.",
    status: "available",
  },
  {
    title: "The City View Apartment",
    city: "Lucknow",
    type: "Apartment",
    purpose: "Sale",
    price: 7200000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1350,
    description: "A modern apartment designed for convenient city living.",
    status: "available",
  },
  {
    title: "The Heritage House",
    city: "Kanpur",
    type: "Independent House",
    purpose: "Rent",
    price: 30000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1750,
    description: "A welcoming independent house with generous living spaces.",
    status: "available",
  },
  {
    title: "The Olive Residency",
    city: "Lucknow",
    type: "Apartment",
    purpose: "Rent",
    price: 26000,
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    description: "A thoughtfully planned apartment for comfortable everyday living.",
    status: "available",
  },
  {
    title: "The Family Haven",
    city: "Kanpur",
    type: "Independent House",
    purpose: "Sale",
    price: 8500000,
    bedrooms: 3,
    bathrooms: 3,
    area: 1900,
    description: "A family home with practical layouts and comfortable interiors.",
    status: "available",
  },
  {
    title: "The Parkside Residence",
    city: "Lucknow",
    type: "Apartment",
    purpose: "Sale",
    price: 6800000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1280,
    description: "An inviting apartment with thoughtfully arranged living spaces.",
    status: "available",
  },
];

async function seedProperties() {
  const batch = db.batch();

  properties.forEach((property, index) => {
    const docRef = db
      .collection("properties")
      .doc(`sample-${index + 5}`);

    batch.set(docRef, property);
  });

  await batch.commit();
  console.log("8 sample properties added successfully!");
}

seedProperties()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error adding properties:", error);
    process.exit(1);
  });
