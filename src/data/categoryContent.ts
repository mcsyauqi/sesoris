export interface CategorySEOContent {
  seoTitle: string;
  seoDescription: string;
  intro: string;
  sections: { heading: string; text: string }[];
  faqs: { question: string; answer: string }[];
  relatedCategories: string[];
}

/**
 * Category copy is written answer-first: the opening sentence of every section
 * answers the heading directly, because AI answer engines extract at the
 * paragraph level rather than the page level.
 *
 * Hard rule for this file: describe only products that actually exist in
 * src/data/products.ts. Earlier revisions listed spice racks, drawer dividers,
 * gua sha tools, and charging stations that were never in the catalog. Those
 * are unsupported claims and they are not to come back. No statistic goes in
 * here without a source URL that genuinely contains the number, so this file
 * carries no statistics at all.
 */
export const categoryContent: Record<string, CategorySEOContent> = {
  "home-living": {
    "seoTitle": "Bookshelves, Storage Cabinets & Wall Shelves",
    "seoDescription": "Shop 12 bookshelves, storage cabinets, benches and shelving at Sesoris, priced $13.99 to $128.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Shelves & Furniture at Sesoris is a collection of 12 bookshelves, storage cabinets, benches and shelving, priced from $13.99 to $128.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Shelves & Furniture collection",
        "text": "The collection covers bookshelves, storage cabinets, benches and shelving. Examples include the Hanging Wall Organizer, 3 Pockets, Yellow ($13.99), the Storage Bench Ottoman, 43 in. Folding, Gray Linen ($44.99), the Corner Shelf, Polygonal Wire Rack, 6-Tier, Chrome, Wheels ($128.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Shelves & Furniture products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Shelves & Furniture?",
        "answer": "There are 12 products in stock in this collection right now, priced from $13.99 to $128.99."
      }
    ],
    "relatedCategories": [
      "closet-storage",
      "kids-toy-storage",
      "home-office"
    ]
  },
  "kitchen-dining": {
    "seoTitle": "Kitchen Organizers, Spice Racks & Bread Boxes",
    "seoDescription": "Shop 44 spice racks, bread boxes, kitchen carts and cabinet organizers at Sesoris, priced $20.99 to $116.99. Every item ships from a US warehouse to US addres",
    "intro": "Kitchen & Pantry at Sesoris is a collection of 44 spice racks, bread boxes, kitchen carts and cabinet organizers, priced from $20.99 to $116.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Kitchen & Pantry collection",
        "text": "The collection covers spice racks, bread boxes, kitchen carts and cabinet organizers. Examples include the Rotating Snack Tray Food Storage Container, 6 Compartments ($20.99), the Over-the-Sink Dish Rack with Covered Top Tier, 25.6 in. ($54.99), the Wine Rack Cabinet, 35 Bottle Wrought Iron, Lockable, Black ($116.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Kitchen & Pantry products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Kitchen & Pantry?",
        "answer": "There are 44 products in stock in this collection right now, priced from $20.99 to $116.99."
      }
    ],
    "relatedCategories": [
      "home-living",
      "laundry-room",
      "bathroom-storage"
    ]
  },
  "bags-pouches": {
    "seoTitle": "Makeup Bags, Toiletry Bags & Purse Organizers",
    "seoDescription": "Shop 7 makeup bags, toiletry bags and purse organizers at Sesoris, priced $13.99 to $31.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Bags & Pouches at Sesoris is a collection of 7 makeup bags, toiletry bags and purse organizers, priced from $13.99 to $31.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Bags & Pouches collection",
        "text": "The collection covers makeup bags, toiletry bags and purse organizers. Examples include the Purse Organizer Insert with 13 Pockets, Blue ($13.99), the Large Travel Makeup Bag, Pink ($17.99), the Double-Zip PU Leather Makeup Bag with Handles, Pink ($31.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Bags & Pouches products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Bags & Pouches?",
        "answer": "There are 7 products in stock in this collection right now, priced from $13.99 to $31.99."
      }
    ],
    "relatedCategories": [
      "outdoor-travel",
      "jewelry-makeup",
      "closet-storage"
    ]
  },
  "outdoor-travel": {
    "seoTitle": "Packing Cubes & Travel Organizers",
    "seoDescription": "Shop 2 packing cubes, travel bottles and document organizers at Sesoris, priced $13.99 to $14.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Travel Organizers at Sesoris is a collection of 2 packing cubes, travel bottles and document organizers, priced from $13.99 to $14.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Travel Organizers collection",
        "text": "The collection covers packing cubes, travel bottles and document organizers. Examples include the Zippered Travel Document Organizer, 12 Pockets, Silver Gray ($13.99), the Packing Cubes, 9-Piece Set ($14.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Travel Organizers products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Travel Organizers?",
        "answer": "There are 2 products in stock in this collection right now, priced from $13.99 to $14.99."
      }
    ],
    "relatedCategories": [
      "bags-pouches",
      "jewelry-makeup",
      "closet-storage"
    ]
  },
  "closet-storage": {
    "seoTitle": "Closet Organizers, Garment Racks & Wardrobes",
    "seoDescription": "Shop 13 garment racks, wardrobes, closet shelves and clothes storage at Sesoris, priced $16.99 to $92.99. Every item ships from a US warehouse to US addresses",
    "intro": "Closet & Wardrobe at Sesoris is a collection of 13 garment racks, wardrobes, closet shelves and clothes storage, priced from $16.99 to $92.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Closet & Wardrobe collection",
        "text": "The collection covers garment racks, wardrobes, closet shelves and clothes storage. Examples include the Compression Storage Bag for Bedding, Medium, Gray ($16.99), the Wardrobe Closet, Portable 41 in., 6 Shelves and Cover, Black ($40.99), the Clothes Rack 4-in-1 with Shelves and Hooks, Black ($92.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Closet & Wardrobe products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Closet & Wardrobe?",
        "answer": "There are 13 products in stock in this collection right now, priced from $16.99 to $92.99."
      }
    ],
    "relatedCategories": [
      "shoe-storage",
      "laundry-room",
      "jewelry-makeup"
    ]
  },
  "shoe-storage": {
    "seoTitle": "Shoe Racks, Shoe Benches & Shoe Organizers",
    "seoDescription": "Shop 12 shoe racks, shoe benches and over-the-door shoe organizers at Sesoris, priced $16.99 to $116.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Shoe Storage at Sesoris is a collection of 12 shoe racks, shoe benches and over-the-door shoe organizers, priced from $16.99 to $116.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Shoe Storage collection",
        "text": "The collection covers shoe racks, shoe benches and over-the-door shoe organizers. Examples include the Under-Bed Shoe Storage Box, 16 Compartments, Gray ($16.99), the Shoe Rack Bench with Cushion, 16 Cubbies, 55 in., White ($82.99), the Shoe Rack Bench, Rubberwood, 3-Tier, 24 in., Natural ($116.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Shoe Storage products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Shoe Storage?",
        "answer": "There are 12 products in stock in this collection right now, priced from $16.99 to $116.99."
      }
    ],
    "relatedCategories": [
      "closet-storage",
      "home-living",
      "laundry-room"
    ]
  },
  "bathroom-storage": {
    "seoTitle": "Bathroom Cabinets, Shower Caddies & Storage",
    "seoDescription": "Shop 10 bathroom cabinets, shower caddies and toilet paper storage at Sesoris, priced $17.99 to $65.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Bathroom Storage at Sesoris is a collection of 10 bathroom cabinets, shower caddies and toilet paper storage, priced from $17.99 to $65.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Bathroom Storage collection",
        "text": "The collection covers bathroom cabinets, shower caddies and toilet paper storage. Examples include the Toilet Paper Holder with Shelf, Matte Black ($17.99), the Bathroom Shelf Mirror Cabinet, Single Door, 13.4 in., White ($44.99), the Bathroom Shelf Mirror Cabinet with Side Shelves, White ($65.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Bathroom Storage products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Bathroom Storage?",
        "answer": "There are 10 products in stock in this collection right now, priced from $17.99 to $65.99."
      }
    ],
    "relatedCategories": [
      "laundry-room",
      "jewelry-makeup",
      "kitchen-dining"
    ]
  },
  "laundry-room": {
    "seoTitle": "Laundry Hampers, Laundry Carts & Baskets",
    "seoDescription": "Shop 6 laundry hampers, laundry carts and drying racks at Sesoris, priced $35.99 to $136.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Laundry Room at Sesoris is a collection of 6 laundry hampers, laundry carts and drying racks, priced from $35.99 to $136.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Laundry Room collection",
        "text": "The collection covers laundry hampers, laundry carts and drying racks. Examples include the Foldable Laundry Hamper with Lid, Brown ($35.99), the Clothes Drying Rack, 2-Tier Foldable, 21 Rods, White ($46.99), the Laundry Basket Cart on Wheels, Wire, 4.5 Bushel, Chrome ($136.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Laundry Room products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Laundry Room?",
        "answer": "There are 6 products in stock in this collection right now, priced from $35.99 to $136.99."
      }
    ],
    "relatedCategories": [
      "closet-storage",
      "bathroom-storage",
      "shoe-storage"
    ]
  },
  "garage-storage": {
    "seoTitle": "Garage Shelving & Tool Organizers",
    "seoDescription": "Shop 12 garage shelving, wall racks and tool organizers at Sesoris, priced $28.99 to $206.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Garage & Tools at Sesoris is a collection of 12 garage shelving, wall racks and tool organizers, priced from $28.99 to $206.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Garage & Tools collection",
        "text": "The collection covers garage shelving, wall racks and tool organizers. Examples include the Tool Organizer Wall Rack, 49.5 in., 3 Rails and 9 Hooks ($28.99), the Wire Shelving Unit, 4 Tier, 46 x 17.7 x 65 in., Wheels ($107.99), the Rolling Tool Chest, 5 Drawers, 20.8 in., Green and Black ($206.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Garage & Tools products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Garage & Tools?",
        "answer": "There are 12 products in stock in this collection right now, priced from $28.99 to $206.99."
      }
    ],
    "relatedCategories": [
      "home-living",
      "home-office",
      "shoe-storage"
    ]
  },
  "home-office": {
    "seoTitle": "Desk Organizers & Monitor Stands",
    "seoDescription": "Shop 5 desk organizers, monitor stands and drawer organizers at Sesoris, priced $17.99 to $163.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Home Office at Sesoris is a collection of 5 desk organizers, monitor stands and drawer organizers, priced from $17.99 to $163.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Home Office collection",
        "text": "The collection covers desk organizers, monitor stands and drawer organizers. Examples include the Foldable Laptop Stand, Aluminum, 7 Heights, Black ($17.99), the Rolling File Cabinet, 2 Drawers, Wood Printer Stand ($79.99), the Lateral File Cabinet, 2 Drawers, Steel with Lock, Black ($163.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Home Office products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Home Office?",
        "answer": "There are 5 products in stock in this collection right now, priced from $17.99 to $163.99."
      }
    ],
    "relatedCategories": [
      "home-living",
      "garage-storage",
      "kids-toy-storage"
    ]
  },
  "kids-toy-storage": {
    "seoTitle": "Toy Storage, Kids Bookshelves & Costume Racks",
    "seoDescription": "Shop 10 toy storage, kids bookshelves and costume racks at Sesoris, priced $53.99 to $95.99. Every item ships from a US warehouse to US addresses.",
    "intro": "Kids & Toy Storage at Sesoris is a collection of 10 toy storage, kids bookshelves and costume racks, priced from $53.99 to $95.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Kids & Toy Storage collection",
        "text": "The collection covers toy storage, kids bookshelves and costume racks. Examples include the Stuffed Animal Storage Bookshelf with Fabric Bin, White ($53.99), the Kids Clothes Rack Dress-Up Storage with 2 Drawers, Pink ($84.99), the Kids Closet Organizer Costume Rack with Mirror, White ($95.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Kids & Toy Storage products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Kids & Toy Storage?",
        "answer": "There are 10 products in stock in this collection right now, priced from $53.99 to $95.99."
      }
    ],
    "relatedCategories": [
      "home-living",
      "closet-storage",
      "home-office"
    ]
  },
  "jewelry-makeup": {
    "seoTitle": "Jewelry Boxes, Jewelry Armoires & Makeup",
    "seoDescription": "Shop 15 jewelry boxes, jewelry armoires, watch boxes and makeup organizers at Sesoris, priced $14.99 to $107.99. Every item ships from a US warehouse to US ad",
    "intro": "Jewelry & Makeup at Sesoris is a collection of 15 jewelry boxes, jewelry armoires, watch boxes and makeup organizers, priced from $14.99 to $107.99. Every product in it ships from a US warehouse, and each product page lists its dimensions, materials and estimated delivery time.",
    "sections": [
      {
        "heading": "What is in the Jewelry & Makeup collection",
        "text": "The collection covers jewelry boxes, jewelry armoires, watch boxes and makeup organizers. Examples include the Silicone Makeup Brush Holder with Sponge Case, Pink ($14.99), the Jewelry Box, 5 Layer, Glass Window and Side Drawers, White ($43.99), the Standing Jewelry Armoire with Full-Length Mirror, Brown ($107.99). Use the filters on the shop page to narrow by price, or open a product to see its full specifications."
      },
      {
        "heading": "How to choose the right size",
        "text": "Measure the space first: width, depth and height, plus any door swing, baseboard or cabinet hinge that could get in the way. Compare those numbers with the dimensions on the product page, which come from the supplier listing, and leave a little clearance so the item is easy to load and use."
      }
    ],
    "faqs": [
      {
        "question": "Where do Jewelry & Makeup products ship from?",
        "answer": "Every product in this collection ships from a US warehouse to US addresses. Each product page shows its estimated delivery time in days."
      },
      {
        "question": "How much does shipping cost?",
        "answer": "Shipping is free on orders over $50. Orders under $50 pay a flat $5.99."
      },
      {
        "question": "How many products are in Jewelry & Makeup?",
        "answer": "There are 15 products in stock in this collection right now, priced from $14.99 to $107.99."
      }
    ],
    "relatedCategories": [
      "bags-pouches",
      "bathroom-storage",
      "closet-storage"
    ]
  }
};
