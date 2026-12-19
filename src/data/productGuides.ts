export interface ProductGuideFaq {
  question: string;
  answer: string;
}

export interface ProductGuide {
  /** Answer-first summary. First sentence must answer "what is this" outright. */
  overview: string;
  /** Who it suits, and just as importantly who it does not. */
  bestFor: string;
  /** Setup, first use, and the mistakes people make on day one. */
  howToUse: string;
  /** Cleaning, maintenance, and what shortens the product's life. */
  care: string;
  /** A real decision the buyer is weighing, with a custom heading. */
  compare: { heading: string; text: string };
  faqs: ProductGuideFaq[];
}

/**
 * Long-form product content, one hand-written entry per catalog product.
 *
 * Three rules govern this file:
 *
 * 1. No review content. The catalog's reviewCount values are seeded
 *    placeholders, and 16 of 23 products have zero stored reviews. Depth here
 *    comes from specifications, use, care, and comparison, never from
 *    fabricated customer opinion, and no aggregateRating or Review structured
 *    data is emitted anywhere on the product page.
 * 2. No shared paragraphs. Every entry is written against the individual
 *    product's own specifications. Repeating a block across 23 products would
 *    be duplicate content and would defeat the point.
 * 3. No unsourced statistics. Any number appearing here comes from the
 *    product's own specification list in src/data/products.ts or from the
 *    published shipping and returns policy, not from an outside claim.
 */
export const productGuides: Record<string, ProductGuide> = {
  "39-drawer-tool-organizer-cabinet-orange-black": {
    "overview": "This is a plastic small-parts cabinet with 39 clear drawers that works as a tool organizer for screws, bits and other hardware. It measures 15 x 6.3 x 18.5 in and can sit on a bench or hang on a wall.",
    "bestFor": "DIYers, crafters and anyone sorting screws, nails, beads or electronic parts by size. It is not meant for hand tools or power tools, and it is a poor fit for bulky items that will not fit a 4.2 x 5.5 in drawer.",
    "howToUse": "Sort parts by type first, then add dividers to the drawers that hold mixed sizes and label each front. If you hang the cabinet, fix it into studs or with anchors through the back screw holes before filling it. A common mistake is putting all the heavy steel hardware in the top row, which strains the frame and makes the cabinet top-heavy.",
    "care": "Wipe the frame with a damp cloth. Drawers can be emptied and washed in warm soapy water, then dried fully so screws do not rust. Avoid leaving it in direct sun for long periods, which can make plastic brittle.",
    "compare": {
      "heading": "Drawer cabinet vs tackle-style parts box",
      "text": "A drawer cabinet keeps every part type visible and in a fixed place on the wall or bench, which suits a home workshop. A portable parts box with a lid is easier to carry to a job, but small parts mix together if it tips, and you have to open it to see what is inside."
    },
    "faqs": [
      {
        "question": "How big are the drawers?",
        "answer": "The 30 small drawers are about 4.2 x 5.5 x 1.4 in and the 9 medium drawers are about 4.2 x 5.5 x 2.4 in."
      },
      {
        "question": "Can it be mounted on a wall?",
        "answer": "Yes. The back has 8 screw holes for wall or pegboard mounting, and it can also stand on a workbench."
      },
      {
        "question": "How much can the cabinet hold?",
        "answer": "The frame is rated for about 22 lbs (10 kg) in total, so spread heavy hardware across several drawers."
      }
    ]
  },
  "bathroom-organizer-wall-cabinet-mirror-door-white": {
    "overview": "This is a compact white wall cabinet with a mirrored door, 13.4 x 5.9 x 20.9 in., that works as a bathroom organizer for daily toiletries. It has one adjustable shelf inside and a magnetic catch on the door.",
    "bestFor": "Small bathrooms, powder rooms and rentals with no medicine cabinet, where toothpaste, razors and skincare need a hidden spot near the sink. It is too shallow for large towels or bulk paper goods, and it is not a recessed cabinet.",
    "howToUse": "Hold it at the height you want, mark the mounting points and fix it into a stud or with anchors that suit its weight. Set the shelf height before loading. A common mistake is hanging it right above a shower with no ventilation, where steam can swell MDF edges over time.",
    "care": "Wipe the body with a dry or barely damp cloth and dry it. Spray glass cleaner onto a cloth, not straight onto the mirror, so liquid does not run into the wood. Keep wet items off the shelf.",
    "compare": {
      "heading": "Wall cabinet with mirror vs open bathroom shelf",
      "text": "A cabinet with a mirrored door keeps everyday clutter out of sight and adds a mirror where there may not be one. An open shelf is cheaper and quicker to reach, but every bottle stays on display and gathers dust."
    },
    "faqs": [
      {
        "question": "What are the cabinet dimensions?",
        "answer": "It measures 13.4 x 5.9 x 20.9 in. (34 x 15 x 53 cm)."
      },
      {
        "question": "Can the shelf be moved?",
        "answer": "Yes. The inner shelf can be set at different heights using the preset holes."
      },
      {
        "question": "How does the door stay closed?",
        "answer": "A magnetic catch holds the door shut, and it opens with the front knob."
      }
    ]
  },
  "bathroom-shelf-mirror-cabinet-side-shelves-white": {
    "overview": "This is a white wall-mounted bathroom shelf unit with a mirrored center cabinet and three open shelves on each side. It is 23.6 in. wide and 22.8 in. tall.",
    "bestFor": "Bathrooms that need both hidden storage for medicine and toiletries and open space for decor or daily-use bottles. It is not deep enough for bath towels, and it needs a wall area at least 24 in. wide.",
    "howToUse": "Mark the mounting points, find a stud or use anchors rated for about 23 lb plus contents, and level it before tightening. Set the center shelf height before filling it. A common mistake is loading heavy glass bottles on the outer edge of the curved side shelves, which strains them.",
    "care": "Dust the open shelves weekly and wipe spills right away. Use a lightly damp cloth on the MDF and dry it, and spray mirror cleaner onto the cloth. Constant steam with no fan can swell MDF edges.",
    "compare": {
      "heading": "Mirror cabinet with side shelves vs a single-door mirror cabinet",
      "text": "Side shelves add open display space and make the unit wider, so it fills a wall above a vanity. A single-door cabinet is narrower and fits tight spaces, but everything goes behind the door and there is nowhere to set out a plant or daily bottle."
    },
    "faqs": [
      {
        "question": "How wide is the cabinet?",
        "answer": "It is 23.6 in. (60 cm) wide, 6.5 in. deep and 22.8 in. tall."
      },
      {
        "question": "How big is the mirror?",
        "answer": "The mirror on the door is about 7.1 x 18.5 in. (18 x 47 cm)."
      },
      {
        "question": "Is the inside shelf adjustable?",
        "answer": "Yes. The center shelf can be moved to several heights, with options listed from about 7 to 16 in. (18 to 40 cm)."
      }
    ]
  },
  "corner-shelf-wire-shelving-l-shaped-4-tier-black": {
    "overview": "This is a black steel wire shelving kit that can be built as an L-shaped corner shelf or a straight 49.2 in. wide rack. It stands 70.9 in. tall with 4 tiers per column and 13.8 in. deep shelves.",
    "bestFor": "Pantries, garages, laundry rooms and home offices with an empty corner, or anyone who wants to reconfigure shelving after a move. It is not a slim bathroom corner shelf, and the open wire is not ideal for very small items that can tip through the gaps without a liner or bin.",
    "howToUse": "Decide the layout first, then fit the plastic sleeves at matching heights on every post before sliding the shelves down. Tap each shelf level and adjust the feet. A common mistake is skipping the leveling step, which leaves a corner rack rocking and lets sleeves slip.",
    "care": "Wipe the coated steel with a damp cloth and dry it. Recheck that shelves are seated after moving the rack. Dragging a loaded rack across the floor bends the posts.",
    "compare": {
      "heading": "L-shaped corner rack vs a straight shelving unit",
      "text": "An L-shaped rack uses the dead space where two walls meet, so you gain storage without blocking a wall. A straight rack is easier to place and reach, but leaves the corner empty. This kit can be built either way, so the choice can change later."
    },
    "faqs": [
      {
        "question": "How big is it as a straight rack?",
        "answer": "Built as a double rack it is 49.2 in. wide, 13.8 in. deep and 70.9 in. tall (125 x 35 x 180 cm)."
      },
      {
        "question": "Can it really fit into a corner?",
        "answer": "Yes. The posts and shelves can be assembled into an L-shaped corner rack with 13.8 in. deep sides."
      },
      {
        "question": "Are the shelves adjustable?",
        "answer": "Yes. Shelf height is set with snap-in sleeves on the posts, and the feet adjust for uneven floors."
      }
    ]
  },
  "garage-storage-wall-shelves-1-64-x-4-ft-2-tier": {
    "overview": "This is a set of two black steel wall shelves for garage storage, each 19.68 x 48 in. Each shelf is rated for 280 lbs when mounted into studs, concrete or solid brick.",
    "bestFor": "Garages, basements and sheds where floor space is needed for a car, bikes or a workbench, and where bins and tool cases can live overhead. It is not suited to walls without studs or masonry behind them, or to renters who cannot drill into the wall.",
    "howToUse": "Find the studs, tape the positioning template to the wall and use the bubble level before drilling. Choose the bracket spacing that matches your studs: 16, 18, 24 or 32 in. The most common mistake is loading the full rating onto the front edge only; spread weight across the deck and keep the heaviest items close to the wall.",
    "care": "Dust or wipe the steel with a damp cloth and dry it. Recheck the screws after the first load and every few months. Standing on the shelves or hanging extra weight from the front edge shortens their life.",
    "compare": {
      "heading": "Wall-mounted shelves vs a freestanding garage rack",
      "text": "Wall shelves keep the floor clear and can sit above a car hood, but they need studs or masonry and some drilling. A freestanding rack needs no wall fixing and holds more in total, but it takes up floor space and should still be anchored so it cannot tip."
    },
    "faqs": [
      {
        "question": "How big is each shelf?",
        "answer": "Each shelf is about 19.68 x 48 in. (50 x 122 cm), which is 1.64 x 4 ft."
      },
      {
        "question": "What stud spacing does it fit?",
        "answer": "The brackets adjust to 16, 18, 24 or 32 in. stud spacing, and the shelves can also go on concrete or solid brick."
      },
      {
        "question": "How much weight can it hold?",
        "answer": "Each shelf is rated for 280 lbs, or 560 lbs in total when the load is evenly distributed."
      }
    ]
  },
  "garage-storage-wall-shelves-2-x-4-ft-with-hooks": {
    "overview": "This is a 2-tier black steel wall shelving kit for garage storage, with two 24 x 48 in. shelves and 8 hooks. Each shelf is rated for 260 lbs when mounted into studs or masonry.",
    "bestFor": "Garages where bins and tires need a shelf and bikes, hoses or cords need a hook, all off the floor. It needs studs at 24 or 32 in. spacing or a masonry wall, so it is not a fit for walls with 16 in. studs only, or for renters who cannot drill.",
    "howToUse": "Locate the studs, tape up the template, level it and drill. Fit the brackets, set the shelves and tighten the locking nuts, then clip the hooks along the shelf edges. A common mistake is putting a heavy bike on an outer hook while the shelf above is also fully loaded at the front; keep heavy loads near the brackets.",
    "care": "Wipe the steel clean and dry it after wet gear has hung on the hooks. Recheck the fasteners every few months. Overloading single hooks or climbing on the shelves can bend the brackets.",
    "compare": {
      "heading": "Shelves with hooks vs plain wall shelves",
      "text": "A kit with hooks lets one wall section hold both boxed items and awkward gear such as bikes and hoses, so you buy fewer separate racks. Plain shelves give a little more clear deck depth and suit a wall where only bins and toolboxes need to go."
    },
    "faqs": [
      {
        "question": "How many hooks come with it?",
        "answer": "The set includes 2 large hooks and 6 small hooks that hang from the shelves."
      },
      {
        "question": "What stud spacing does it need?",
        "answer": "The brackets fit 24 or 32 in. stud spacing; the shelves can also be mounted on concrete or solid brick."
      },
      {
        "question": "How much does each shelf hold?",
        "answer": "Each 24 x 48 in. shelf is rated for 260 lbs, or 520 lbs in total when evenly distributed."
      }
    ]
  },
  "rolling-makeup-organizer-train-case-4-in-1-pink": {
    "overview": "This is a pink aluminum 4-in-1 rolling train case that works as a large makeup organizer on wheels. It stacks to 28.35 in. tall, splits into four lockable sections and has extendable trays in the top section.",
    "bestFor": "Makeup artists, nail techs, cosmetology students and collectors who move their kit between home, salon and events. It is more than most people need for a personal travel bag, and at about 16 lb empty it is not suited to carry-on luggage.",
    "howToUse": "Screw in the 4 casters, stack the sections and check that every latch clicks before rolling. Put heavy bottles in the bottom section and flat palettes and brushes in the trays. A common mistake is opening the top trays while the trolley is fully loaded and standing on an uneven floor, which can tip it.",
    "care": "Wipe the outside with a soft cloth; avoid abrasive pads that scratch the finish. Keep liquids capped and upright, and dry the lining if anything spills. Overloading the extendable trays bends the hinge arms over time.",
    "compare": {
      "heading": "Rolling 4-in-1 train case vs a single makeup train case",
      "text": "A single hand-carry train case is lighter and fits on a vanity, but holds only one layer of trays. A 4-in-1 rolling case holds a full professional kit and rolls instead of being carried, at the cost of more weight and floor space."
    },
    "faqs": [
      {
        "question": "Can the sections be used separately?",
        "answer": "Yes. The four sections unlatch from each other, and each has its own carry handle and lock."
      },
      {
        "question": "How tall is the case?",
        "answer": "It is 28.35 in. (72 cm) tall when stacked, and 39.76 in. (101 cm) tall with the handle raised."
      },
      {
        "question": "Are keys and wheels included?",
        "answer": "Yes. The package includes 4 keys and 4 casters that screw into the base."
      }
    ]
  },
  "rolling-makeup-organizer-train-case-4-in-1-silver": {
    "overview": "This is a silver aluminum 4-in-1 rolling train case that works as a makeup organizer on wheels. It stacks to about 29.5 in. tall and splits into four sections that can be used together or apart.",
    "bestFor": "Makeup artists, nail techs and students who move a full kit between home, salon and events, and who prefer a neutral silver finish. It is heavier and bigger than a personal travel bag needs to be, and it is not designed as airline carry-on luggage.",
    "howToUse": "Stack the sections, close every latch and pull up the draw-bar handle before rolling. Put bottles and tools low and flat palettes in the trays. A common mistake is opening the fold-out trays with the trolley fully stacked on a soft rug, where it can lean; open it on a flat floor or lift the top section onto a table.",
    "care": "Wipe the outside and lining with a soft cloth; avoid scouring pads on the aluminum. Keep liquids capped and upright and dry any spill quickly. Overloading the fold-out trays bends their hinge arms.",
    "compare": {
      "heading": "Silver vs pink aluminum train case",
      "text": "The two finishes hold the same kind of kit, so the choice is about look and use: a silver case reads as a neutral work case in salons and on set, while a colored case is easier to spot among other bags. Either way, check the stacked height against your car trunk or closet: this silver case is about 29.5 in. tall stacked."
    },
    "faqs": [
      {
        "question": "How big is the case when stacked?",
        "answer": "It is about 13.78 x 9.84 x 29.53 in. (35 x 25 x 75 cm)."
      },
      {
        "question": "Does it lock?",
        "answer": "Yes. The latches lock and 2 keys are included."
      },
      {
        "question": "Can I use one section alone?",
        "answer": "Yes. The sections are interchangeable and can be unlatched and carried separately."
      }
    ]
  },
  "tool-organizer-wall-rack-49-5-inch-9-hooks": {
    "overview": "This is a wall-mounted tool organizer made of three 16.5 in. steel rails and 9 sliding hooks. Together the rails cover 49.5 in. of wall and hold long-handled yard tools, cords and hoses.",
    "bestFor": "Garages and sheds where rakes, shovels, brooms and hoses lean against the wall or fall over. It is not designed for small hand tools such as screwdrivers or bits; a drawer cabinet or pegboard suits those better.",
    "howToUse": "Mark a level line, screw each rail into studs or masonry anchors, then snap the hooks onto the rails where you need them. A common mistake is fixing rails into drywall alone, which can pull out once heavy tools are hung.",
    "care": "Wipe the rails and hooks with a damp cloth and dry them, especially after hanging wet garden tools. Recheck the screws every few months.",
    "compare": {
      "heading": "Rail-and-hook tool rack vs a freestanding garden tool tower",
      "text": "A wall rail keeps the floor clear and lets you space hooks to fit each tool. A freestanding tower needs no drilling and can be moved, but it takes up floor space and tools are packed tightly together."
    },
    "faqs": [
      {
        "question": "How long is the rack?",
        "answer": "It has three rails of 16.5 in. each, 49.5 in. in total when mounted end to end."
      },
      {
        "question": "How many hooks are included?",
        "answer": "Nine hooks in three different shapes are included."
      },
      {
        "question": "Can the hooks be moved?",
        "answer": "Yes. The hooks slide along the rails and snap in with one hand."
      }
    ]
  },
  "wire-garage-storage-shelves-4-ft-2-pack-white": {
    "overview": "This is a set of two white wire shelves, each about 4 ft long, that mount to a wall for garage, laundry or closet storage. Each shelf has 4 support rods and is rated for up to 40 lbs.",
    "bestFor": "Renters and homeowners who want wall storage above a washer, along a garage wall or inside a reach-in closet. It is not the right choice for heavy power tools, paint cans in bulk or anything over 40 lbs per shelf, where a freestanding steel rack is safer.",
    "howToUse": "Mark a level line, then fix the shelf and its support rods into wood studs or concrete. The most common mistake is mounting into plain drywall without anchors rated for the load, which lets the shelf tilt forward over time. Load the shelf evenly and keep the heaviest items over the rods.",
    "care": "Wipe the coating with a damp cloth and mild soap and let it dry. Avoid scouring pads and sharp tools that can cut the PVC coating, since exposed steel can rust in a damp garage.",
    "compare": {
      "heading": "Wire shelves vs solid wood shelves for garage storage",
      "text": "Wire shelves let dust fall through and air reach stored items, so they suit laundry rooms and garages where things can get damp. Solid wood shelves give a flat surface for small items that could tip through the gaps, but they cost more per foot and need sealing in humid spaces."
    },
    "faqs": [
      {
        "question": "How long is each shelf?",
        "answer": "Each shelf is about 4 ft (48 in / 122 cm) long, and the set includes two shelves."
      },
      {
        "question": "How much weight can each shelf hold?",
        "answer": "Each shelf is rated for up to 40 lbs (18 kg) when installed into solid wood or concrete."
      },
      {
        "question": "Can I join the two shelves into one long shelf?",
        "answer": "Yes. The listing notes that the shelves can be installed side by side for a longer run or at different heights."
      }
    ]
  },
  "laundry-hamper-with-shelf-2-pull-out-bags-black": {
    "overview": "This is a freestanding laundry hamper with two removable bags and a shelf on top. It holds 92 L of laundry split into two 46 L bags, so sorting happens as you undress instead of on wash day.",
    "bestFor": "It suits small laundry rooms, shared bathrooms and closets where you want sorting plus a spot for detergent. It is not the right pick if you need a lid to hide laundry or a hamper you can fold flat and store.",
    "howToUse": "Build the frame on a flat floor, then adjust the feet until it does not rock and attach the anti-tip kit. Hook each bag in fully before loading. A common mistake is stacking heavy bottles past the 22 lb shelf limit or overfilling one bag past 18 lb.",
    "care": "Shake out or wipe the Oxford bags and let them dry before rehanging. Keep wet towels off the MDF shelf, since trapped moisture swells the board and shortens its life.",
    "compare": {
      "heading": "Two-bag hamper with shelf vs a single lidded basket",
      "text": "A single lidded basket hides laundry and costs less floor space, but everything goes in one pile. This two-bag hamper leaves laundry visible from the top yet pre-sorts loads and adds a shelf, which matters more in a laundry nook than in a bedroom."
    },
    "faqs": [
      {
        "question": "How much laundry does each bag hold?",
        "answer": "Each bag holds 46 L, for 92 L (24.3 gal) in total. The maximum load is 18 lb (8 kg) per bag."
      },
      {
        "question": "Will it fit next to my washer?",
        "answer": "The hamper is 28.7 in. wide, 13 in. deep and 28.3 in. tall (73 x 33 x 72 cm), so measure the gap and allow room to pull the bags out."
      },
      {
        "question": "Does it need assembly?",
        "answer": "Yes. You assemble the steel frame, add the shelf and hook in the two bags. An anti-tip kit and the hardware are included."
      }
    ]
  },
  "rotating-jewelry-organizer-box-5-drawers-white": {
    "overview": "This is a vertical jewelry organizer box that rotates on its base. It combines five drawers with open necklace, ring and earring storage, so a whole collection fits in an 8.7 x 6.3 in. footprint.",
    "bestFor": "It suits people with a mix of necklaces, studs and rings and limited dresser space. It is not ideal for very long statement necklaces over about 10 in. of drop, or for anyone who needs a lock.",
    "howToUse": "Place it on a flat dresser, hang necklaces on the side hooks, then load rings and studs. A common mistake is overfilling one side, which makes the box lean and turn unevenly; spread heavy pieces around.",
    "care": "Wipe the outside with a dry cloth and lint-roll the velvet. Moisture and steam warp MDF, so keep it out of the bathroom and away from humidifiers.",
    "compare": {
      "heading": "Rotating tower vs a flat layered jewelry box",
      "text": "A flat layered box keeps everything hidden under a lid and stacks well in a drawer. A rotating tower uses height instead of width and keeps necklaces hanging, which is better for chains that tangle in trays."
    },
    "faqs": [
      {
        "question": "How big is the jewelry box?",
        "answer": "It measures 8.7 x 6.3 x 11 in. (22 x 16 x 28 cm)."
      },
      {
        "question": "How many necklaces can it hold?",
        "answer": "It has 18 necklace hooks, nine on each side, plus five drawers for other pieces."
      },
      {
        "question": "What is it made of?",
        "answer": "The case is MDF with a soft velvet lining and metal handles."
      }
    ]
  },
  "standing-jewelry-armoire-full-length-mirror-brown": {
    "overview": "This is a floor-standing jewelry armoire whose door is a full-length mirror. It stores a jewelry collection behind the glass and gives you a head-to-toe mirror in one 16 x 14 in. footprint.",
    "bestFor": "It suits bedrooms and walk-in closets that need both a mirror and jewelry storage, and anyone who does not want to drill into walls. It is not a fit for very tight spaces under 59 in. of height, or for people who want lighting built in.",
    "howToUse": "Build it on a flat floor and check that it does not rock before loading. Hang necklaces first, then fill rings and earrings. A common mistake is placing heavy perfume bottles on one side only, which strains the door hinges when it swings open.",
    "care": "Spray glass cleaner onto a cloth rather than the mirror so liquid does not run into the MDF edges. Dust the frame dry and lint-roll the velvet. Humidity and direct sun shorten the life of MDF and fade velvet.",
    "compare": {
      "heading": "Standing jewelry armoire vs a wall-mounted jewelry cabinet",
      "text": "A wall-mounted cabinet saves floor space but needs drilling or an over-the-door hook and suits renters less well. A standing armoire moves with you and needs no installation, at the cost of a small floor footprint."
    },
    "faqs": [
      {
        "question": "How tall is the jewelry armoire?",
        "answer": "It is 58.5 in. tall, with a 16.2 x 14.4 in. footprint (148.6 x 41.1 x 36.5 cm)."
      },
      {
        "question": "Does it lock?",
        "answer": "Yes. The door has a lock, and the keys are packed inside the cabinet with the accessory kit."
      },
      {
        "question": "How big is the mirror?",
        "answer": "The full-length mirror measures 42.6 x 14.6 in. (108.1 x 37 cm)."
      }
    ]
  },
  "wall-mounted-wire-closet-shelves-3-ft-set-of-2-white": {
    "overview": "This is a two-pack of wall-mounted wire closet shelves, each 3 ft long with a hanging rod. It adds a shelf and a clothes rod in one piece to a reach-in closet, laundry room or garage wall.",
    "bestFor": "It suits renters and owners who can drill into wood studs or concrete and want open, ventilated storage. It does not suit drywall-only walls, or anyone who needs to store heavy items over 40 lb per shelf.",
    "howToUse": "Find studs or confirm a concrete wall, mark a level line and fix the clips before hanging the shelf. The most common mistake is mounting into drywall anchors alone, which lets the shelf sag under load.",
    "care": "Wipe the coated wires with a damp cloth and dry them. Chips in the PVC coating expose bare steel to moisture, so avoid dragging metal tools across the shelf.",
    "compare": {
      "heading": "Wire closet shelves vs solid wood shelves",
      "text": "Solid shelves stop small items from tipping but trap dust and moisture. Wire shelves let air through, which helps in laundry rooms and closets, and the built-in rod adds hanging space that a plain board does not."
    },
    "faqs": [
      {
        "question": "How much weight does each shelf hold?",
        "answer": "Each shelf is rated for up to 40 lb (18 kg)."
      },
      {
        "question": "Can I install it on drywall?",
        "answer": "The shelves are meant for concrete walls or solid wood. Fix them into studs rather than drywall alone."
      },
      {
        "question": "How long is each shelf?",
        "answer": "Each shelf is 3 ft long, and the set includes two."
      }
    ]
  },
  "coat-rack-hall-tree-shoe-bench-72-inch-black": {
    "overview": "This is a freestanding coat rack hall tree that combines hooks, a hanging rod, a bench and two shoe shelves. It is 72 in. tall and 33.1 in. wide, sized for an entryway or mudroom wall.",
    "bestFor": "It suits households that want coats, bags and shoes in one spot by the door and a place to sit while changing shoes. It does not suit very narrow hallways under 14 in. of depth, or homes needing closed storage that hides clutter.",
    "howToUse": "Build it close to where it will stand, level the four feet, then attach both anti-tip kits to the wall. A common mistake is loading all the coats on one side, which makes the frame lean; spread the S-hooks evenly.",
    "care": "Wipe the steel and boards with a dry cloth; use a damp cloth for mud and dry right away. Standing water from wet boots swells particle board, so knock off snow and rain first.",
    "compare": {
      "heading": "Hall tree with bench vs a standalone coat rack",
      "text": "A standalone coat rack takes less floor space but leaves shoes on the floor and gives no seat. A hall tree with a bench costs more floor space yet clears both coats and shoes and makes putting on boots easier."
    },
    "faqs": [
      {
        "question": "How big is the hall tree?",
        "answer": "It is 33.1 in. wide, 13.4 in. deep and 72 in. tall (840 x 340 x 1830 mm). The bench is 19.7 in. high."
      },
      {
        "question": "How many hooks does it come with?",
        "answer": "It includes 9 movable S-hooks, each rated for 6.6 lb (3 kg)."
      },
      {
        "question": "Does it need to be anchored?",
        "answer": "Two anti-tip kits are included; fit them to the wall, and use the adjustable feet to level the frame."
      }
    ]
  },
  "jewelry-organizer-ring-tray-100-slot-clear-lid-black": {
    "overview": "This is a flat 100-slot ring tray with a clear lid. It holds rings and stud earrings upright in velvet rows so they do not scratch each other, in a box that fits a dresser drawer.",
    "bestFor": "Great for ring and stud collections that have outgrown a dish, and for drawer storage. Not designed for necklaces, bracelets or large hoop earrings, which need hooks or open compartments.",
    "howToUse": "Slide each band into a slot with the stone up, then close the lid. A common mistake is forcing very wide bands into the rows, which crushes the velvet; leave those for the end slots or a separate dish.",
    "care": "Use a lint roller on the velvet and a microfiber cloth on the lid. Sunlight fades black velvet over time, so keep it in a drawer or out of a sunny window.",
    "compare": {
      "heading": "Lidded ring tray vs an open ring dish",
      "text": "An open dish is quick for one or two daily rings but lets pieces knock together and collect dust. A lidded slot tray takes a second longer to use but keeps 100 pieces separated, visible and covered."
    },
    "faqs": [
      {
        "question": "How many rings does it hold?",
        "answer": "The tray has 100 slots, one ring or pair of studs per slot."
      },
      {
        "question": "Will it fit in a drawer?",
        "answer": "It is about 11.4 x 7.5 x 1.6 in. (29 x 19 x 4 cm), so it fits most dresser drawers that are at least 2 in. deep."
      },
      {
        "question": "Does it have a lid?",
        "answer": "Yes, it comes with a clear lid that covers the whole tray."
      }
    ]
  },
  "4-tier-spice-rack-organizer-black-wire-18-inch": {
    "overview": "This is a black wire spice rack with four tiers that stack, so you can use anywhere from one to four levels. It measures about 18 x 11 inches with all tiers and can stand on a counter or hang on a wall.",
    "bestFor": "Cooks with 20 or more small spice jars who want them visible at a glance, and anyone who wants one rack that can move from counter to cabinet to wall. It is not meant for large bottles of oil or vinegar, which are too tall and heavy for the upper tiers.",
    "howToUse": "Decide how many tiers fit your space, stack them and place the heaviest jars on the bottom. When wall mounting, use anchors rated for your wall and check level first. A common mistake is overfilling the top tier on a freestanding setup, which makes the rack top heavy.",
    "care": "Wipe with a dry or slightly damp cloth and dry it right away. Steam from cooking, standing water and harsh cleaners can wear the black coating.",
    "compare": {
      "heading": "Wire tiered rack vs rotating spice rack",
      "text": "A tiered wire rack keeps every label facing forward and uses wall or cabinet height, which suits a long row of matching jars. A rotating rack fits a corner and lets you spin to reach the back, but labels face different ways and it takes a round footprint."
    },
    "faqs": [
      {
        "question": "Are spice jars included?",
        "answer": "No. The rack ships without jars."
      },
      {
        "question": "Can I use fewer than four tiers?",
        "answer": "Yes. The tiers stack, so you can use one, two, three or four levels."
      },
      {
        "question": "Can it be mounted on a wall?",
        "answer": "Yes. It can stand on a surface or be mounted on a wall or pegboard."
      }
    ]
  },
  "bamboo-bread-box-black-acrylic-door-16-5-inch": {
    "overview": "This is a single-layer black bamboo bread box with a ribbed acrylic door that drops down. It holds about a loaf and a bag of rolls, and its flat top adds a small shelf.",
    "bestFor": "Households that want bread out of sight but within reach, and kitchens with a black or modern farmhouse look. It is not ideal if you want two separate shelves for bread and snacks, or if your counter depth is under 10 inches.",
    "howToUse": "Assemble it on a clean surface, fit the door last and test that it opens flat. Place it on a dry counter away from heat. A common mistake is pushing the box tight against the wall, which blocks the rear vent holes; leave a small gap.",
    "care": "Dust and wipe it with a dry or slightly damp cloth, then dry it. Water left on bamboo, steam from a kettle and direct sun shorten its life. Clean the acrylic door with a soft cloth only, since rough pads leave scratches.",
    "compare": {
      "heading": "Single-layer vs double-layer bread box",
      "text": "A single-layer box like this one is shorter and leaves the top free as a shelf, and loaves stand upright with room to spare. A double-layer box holds more in the same footprint but each shelf is lower, so tall loaves may not fit."
    },
    "faqs": [
      {
        "question": "What are the dimensions?",
        "answer": "Outside it measures 16.54 x 9.84 x 10.24 inches (42 x 25 x 26 cm), with about 7.09 inches (18 cm) of interior height."
      },
      {
        "question": "Does it need assembly?",
        "answer": "Yes. It ships flat and is put together with the included parts."
      },
      {
        "question": "Is there a shelf inside?",
        "answer": "No. It has one open compartment with no internal partition."
      }
    ]
  },
  "corner-bread-box-double-layer-bamboo-black": {
    "overview": "This is a black bamboo bread box shaped for a counter corner, with two levels behind a ribbed acrylic door. It measures 12.6 x 12.6 inches at the base and 16.73 inches tall.",
    "bestFor": "Kitchens with an empty back corner and households that keep bread, bagels and snacks together. It is not a fit for counters with an outlet or backsplash ledge in the corner, or for very long baguettes.",
    "howToUse": "Assemble it, choose the shelf height, then slide it into the corner. A common mistake is putting the shelf at the lowest setting and then forcing a tall loaf underneath; set the height around your usual loaf first.",
    "care": "Wipe with a dry or lightly damp cloth and dry it. Kettle steam, standing water and direct sun shorten the life of bamboo, and rough pads scratch the acrylic door.",
    "compare": {
      "heading": "Corner bread box vs standard front bread box",
      "text": "A corner box uses space that is usually empty and holds two levels in a small footprint, but reaching the back takes a longer arm. A standard rectangular box is easier to load from the front, but uses prime counter space along the wall."
    },
    "faqs": [
      {
        "question": "What are the dimensions?",
        "answer": "It measures 12.6 x 12.6 x 16.73 inches (32 x 32 x 42.5 cm)."
      },
      {
        "question": "Can I change the shelf height?",
        "answer": "Yes. The shelf sets at about 7.2, 8.4 or 9.6 inches (183, 213 or 243 mm), or can be removed."
      },
      {
        "question": "Does it need assembly?",
        "answer": "Yes. It ships flat with the parts needed to put it together."
      }
    ]
  },
  "expandable-dish-drying-rack-over-sink-gray-18-5-inch": {
    "overview": "This is an expandable dish drying rack that sits over or inside the sink. It slides from 11.61 to 18.50 inches long and locks with a screw, so one rack fits many sink sizes.",
    "bestFor": "Small kitchens with little counter space, RVs and anyone who hand washes a few dishes at a time. It is not a full countertop drainer for a family's daily load; a two-tier rack suits large volumes better.",
    "howToUse": "Measure the inside width of your sink, extend the rack a little past it and set both ends on the rims, then tighten the screw. A common mistake is leaving the screw loose, which lets the rack shorten and drop into the basin when loaded.",
    "care": "Rinse after use and wipe with a soft sponge and mild soap. Let it dry before folding it away. Steel wool, bleach left on the rods and storing it wet shorten its life.",
    "compare": {
      "heading": "Over-sink rack vs countertop dish rack",
      "text": "An over-sink rack uses dead space above the drain and needs no drip tray, but holds fewer dishes. A countertop rack holds more and adds utensil storage, but takes up counter space and needs its tray emptied."
    },
    "faqs": [
      {
        "question": "What sink sizes does it fit?",
        "answer": "It extends from 11.61 to 18.50 inches (29 to 47 cm) long and is 8.85 inches (22.5 cm) wide, so it can span sinks within that range or sit diagonally."
      },
      {
        "question": "Does it need assembly?",
        "answer": "No. You slide it to length and lock it with the screw."
      },
      {
        "question": "Can I rinse produce in it?",
        "answer": "Yes. The open rod base drains water, so it works as a strainer for fruit and vegetables."
      }
    ]
  },
  "over-the-door-pantry-organizer-10-tier-white": {
    "overview": "This is a white 10-tier over the door pantry organizer with baskets you can reposition. It hangs on a door up to 2 inches thick or mounts to a wall and holds up to 33.1 lb in total.",
    "bestFor": "Small pantries, apartment closets and laundry rooms where the back of the door is unused. It is not a fit for doors with less than 7.1 inches of clearance behind them, or for storing heavy bulk items over 3.31 lb per basket.",
    "howToUse": "Measure door thickness, the top gap and the clearance behind the door before installing. Hang the frame, add the adhesive pads, then space the baskets for your tallest items. A common mistake is loading the top baskets with heavy jars, which makes the door hard to swing.",
    "care": "Wipe with a damp cloth and dry it. Overloading single baskets, slamming the door and leaving spills to sit on the wire shorten its life.",
    "compare": {
      "heading": "Over the door organizer vs pantry shelf risers",
      "text": "An over the door organizer adds storage without using any shelf space, and suits cans, spices and snack packs. Shelf risers and bins reorganize the shelves you already have and hold heavier items, but do not add new space."
    },
    "faqs": [
      {
        "question": "Will it fit my door?",
        "answer": "It fits doors up to 2 inches (50 mm) thick with a top gap over 0.06 inch (1.5 mm) and at least 7.1 inches (180 mm) of clearance behind the door."
      },
      {
        "question": "How much weight does it hold?",
        "answer": "Up to 33.1 lb (15 kg) in total and up to 3.31 lb (1.5 kg) per basket."
      },
      {
        "question": "Can I mount it on a wall?",
        "answer": "Yes. It can hang over a door or be screwed to a wall with the included screws."
      }
    ]
  },
  "over-the-stove-spice-rack-bamboo-shelf-32-6-inch": {
    "overview": "This is a freestanding bamboo shelf that stands over the back of the stove, about 32.6 inches wide and 13 inches tall. It holds up to 22.05 lb of spices and oils and has six hooks for tools.",
    "bestFor": "Kitchens with no backsplash shelf or upper cabinet near the stove, and renters who cannot drill. It is not a match for ranges with a tall back control panel taller than the shelf, or cooktops narrower than the shelf's footprint.",
    "howToUse": "Measure the depth behind your rear burners and the height of any back panel before setting it up. Assemble it, stand it over the back edge and load the heaviest bottles near the legs. A common mistake is placing plastic bottles directly above a burner you use on high heat.",
    "care": "Wipe with a damp cloth and dry it right away, especially after frying. Long periods of steam and grease, soaking and harsh degreasers wear the varnish and shorten the bamboo's life.",
    "compare": {
      "heading": "Over the stove shelf vs wall-mounted spice rack",
      "text": "An over the stove shelf needs no drilling, moves with you and keeps cooking oils within reach. A wall-mounted rack frees the stove area completely and can hold more rows, but needs screws and a clear stretch of wall."
    },
    "faqs": [
      {
        "question": "How big is the shelf?",
        "answer": "It measures about 32.6 inches wide and 13 inches tall (83 x 33 cm)."
      },
      {
        "question": "How much weight can it hold?",
        "answer": "Up to 22.05 lb (10 kg)."
      },
      {
        "question": "Does it need adhesive or magnets?",
        "answer": "No. It stands on its own legs over the stove or on a countertop."
      }
    ]
  },
  "roll-top-bread-box-black-steel-13-8-inch": {
    "overview": "This is a compact black steel bread box with a roll top lid. It keeps one loaf or a batch of rolls closed up on the counter in a 13.8 x 9 in. footprint.",
    "bestFor": "Small kitchens, apartments and couples or small families who buy one loaf at a time. It is not the right pick if you bake large artisan loaves or want to store two loaves at once; a larger double-layer box suits that better.",
    "howToUse": "Unpack it, wipe the inside with a damp cloth and let it dry. Set it on a level counter away from the stove and the dishwasher vent. A common mistake is closing the lid on warm, freshly baked bread, which traps steam; let bread cool fully first.",
    "care": "Wipe with a soft damp cloth and mild dish soap, then dry before closing. Empty crumbs regularly. Scouring pads and harsh cleaners can scratch the black finish, and leaving water inside can mark the metal.",
    "compare": {
      "heading": "Metal roll top vs bamboo bread box",
      "text": "A metal roll top box has a smaller footprint and a lid that opens without extra space above, which helps under low cabinets. Bamboo boxes with a front door usually hold more and look warmer, but take up more counter depth and need more careful drying."
    },
    "faqs": [
      {
        "question": "How big is this bread box?",
        "answer": "It measures about 13.8 x 9 x 5.9 inches (35 x 23 x 15 cm)."
      },
      {
        "question": "Does it need assembly?",
        "answer": "No. It arrives as one piece and is ready to use after a quick wipe."
      },
      {
        "question": "How do I clean it?",
        "answer": "Wipe it with a soft damp cloth and mild soap, then dry it before closing the lid. Avoid abrasive pads."
      }
    ]
  },
  "rolling-cart-2-tier-bar-cart-gold-white": {
    "overview": "This is a gold and white 2-tier rolling bar cart with a wine rack and a stemware holder. It is 33.86 inches long but only 11.81 inches deep, so it fits along a wall.",
    "bestFor": "Dining rooms, living rooms and entertaining spaces that want a dressy serving cart. It is not a kitchen work cart for heavy appliances or food prep, and the gold finish suits a glam or modern room more than a rustic one.",
    "howToUse": "Assemble it on a soft surface, tighten the frame joints and attach the wheels last. Lock the brake wheels when parked. A common mistake is overloading the wine rack and top shelf while leaving the lower shelf empty, which raises the center of gravity.",
    "care": "Wipe with a soft damp cloth and dry it. Abrasive pads, standing liquid on the shelves and rolling it over thresholds while loaded wear the finish and loosen joints.",
    "compare": {
      "heading": "Gold bar cart vs industrial wood bar cart",
      "text": "A gold frame with a white shelf reads light and formal and suits living and dining rooms. An industrial wood-and-black cart hides wear better in a busy kitchen and matches farmhouse or rustic styles."
    },
    "faqs": [
      {
        "question": "What are the dimensions?",
        "answer": "It measures 33.86 x 11.81 x 32.68 inches (86 x 30 x 83 cm)."
      },
      {
        "question": "Do the wheels lock?",
        "answer": "Yes. Two of the four wheels have rear brakes."
      },
      {
        "question": "Does it need assembly?",
        "answer": "Yes. It ships unassembled with the hardware included."
      }
    ]
  },
  "rolling-cart-3-tier-bar-cart-rustic-brown-black": {
    "overview": "This is a narrow 3-tier rolling cart in rustic brown and black that works as a bar cart or kitchen side cart. It is 20.08 inches wide, holds up to 44 lb per shelf and has a 2-bottle wine rack and a stemware rail.",
    "bestFor": "Apartments and small kitchens that need a mobile serving or coffee station in a narrow gap. It is not built for heavy appliances such as a large microwave, or for outdoor use.",
    "howToUse": "Assemble it on a rug or the box so the finish is not scratched, tighten every bolt, then attach the wheels. Lock the two brake wheels when the cart is parked. A common mistake is putting the heaviest items on the top shelf, which makes the cart tip more easily when rolled.",
    "care": "Wipe with a dry or slightly damp cloth and dry spills at once. Standing water on the engineered wood, rolling it over thresholds while fully loaded and loose screws shorten its life.",
    "compare": {
      "heading": "Narrow bar cart vs wide kitchen island cart",
      "text": "A narrow cart like this fits beside a fridge or in a hallway and moves easily, but has less top surface for food prep. A wide island cart gives you a work surface and more storage, but needs open floor space around it."
    },
    "faqs": [
      {
        "question": "How big is the cart?",
        "answer": "It measures 20.08 x 11.02 x 33.07 inches (51 x 28 x 84 cm)."
      },
      {
        "question": "How much can each shelf hold?",
        "answer": "Up to 44 lb (20 kg) per shelf."
      },
      {
        "question": "Do the wheels lock?",
        "answer": "Yes. It has four wheels, and two of them have brakes."
      }
    ]
  },
  "rotating-spice-rack-2-tier-glass-jars-black": {
    "overview": "This is a black two-tier rotating spice rack that comes with glass jars. It spins 360 degrees and takes up only about 9.4 x 9.1 inches of counter space.",
    "bestFor": "Cooks who use a core set of about a dozen spices and want them in one spinning spot by the stove. It is not the best pick for large spice collections of 30 or more jars, where a tiered wall or drawer rack fits more.",
    "howToUse": "Wash and dry the jars, fill them with a funnel, add shaker inserts and labels, then set each jar into the arms. A common mistake is refilling jars while they are still damp, which makes ground spices clump.",
    "care": "Hand wash the jars and lids and dry them fully. Keep the plastic frame away from burner heat and avoid harsh scrubbing pads, which scratch the finish.",
    "compare": {
      "heading": "Rotating carousel vs tiered spice rack",
      "text": "A rotating carousel puts a dozen jars in a small round footprint and you spin to find one. A tiered rack shows every label at once and holds more jars, but takes a longer stretch of counter, shelf or wall."
    },
    "faqs": [
      {
        "question": "How many jars does it hold?",
        "answer": "Twelve, with six positions on each of the two tiers."
      },
      {
        "question": "How big is it?",
        "answer": "About 9.4 x 9.1 inches (24 x 23 cm)."
      },
      {
        "question": "What is it made of?",
        "answer": "The jars are glass and the rotating frame is PP plastic."
      }
    ]
  },
  "wine-rack-24-bottle-6-tier-freestanding-black": {
    "overview": "This is a black freestanding wine rack that stores 24 bottles on six tiers and has a flat top shelf. It stands 32.4 inches tall and can be split into two shorter 3-tier racks.",
    "bestFor": "Casual wine drinkers building a small collection, apartments without a wine fridge, and dining rooms or bars that need a compact display. It is not a climate-controlled solution for long aging, and wide bottles over 3.35 inches across will not fit.",
    "howToUse": "Assemble it on a soft surface so the finish does not scratch, tighten each joint, then set it on a level floor against a wall. Fill the lower tiers first. A common mistake is loading the top tiers before the bottom, which makes the rack feel unsteady.",
    "care": "Dust with a dry cloth and dry any spills at once. Direct sunlight, heat vents and damp basements shorten its life and are also poor places to keep wine.",
    "compare": {
      "heading": "Freestanding wine rack vs stackable modular rack",
      "text": "A fixed 6-tier rack like this one goes together once and stays rigid, with a top shelf for display. Stackable modular racks let you add rows later, but each row is a separate piece and most have no top surface."
    },
    "faqs": [
      {
        "question": "How many bottles does it hold?",
        "answer": "24 bottles, four per tier across six tiers."
      },
      {
        "question": "What size bottles fit?",
        "answer": "Bottles up to 3.35 inches (8.5 cm) in diameter."
      },
      {
        "question": "Can I use it on a countertop?",
        "answer": "Yes. It splits into two 3-tier racks, which can sit on a counter or in a corner."
      }
    ]
  },
};

export function getProductGuide(slug: string): ProductGuide | undefined {
  return productGuides[slug];
}
