/*
  ================================================================
  PEKING CHINESE TAKEAWAY: WEBSITE CONTENT
  ================================================================
  This is the ONE file to edit when prices, dishes or contact
  details change. You don't need to touch the HTML.

  HOW TO EDIT
  - Change a price: find the dish and edit the number in quotes,
    e.g.  price: "6.20"  →  price: "6.50"
  - Remove a dish: delete its whole line { no: ..., ... },
  - Add a dish: copy a line from the same section and change it.
  - Keep the commas and quote marks as they are.

  FIELDS ON A DISH
    no     the number printed on the shop menu
    name   the dish name
    note   (optional) the grey text in brackets on the shop menu
    spice  (optional) spice label exactly as printed on the menu
    price  price in pounds, no £ sign
    prices (instead of price) for dishes with sizes
    review (optional) a note for the owner; shows a small
           "Price to be confirmed" style flag on the site.
           Delete the line once checked.

  SOURCE: transcribed on 15 Dec 2026 from two customer photos of
  the menu in the shop window, posted on Google Maps.
  ================================================================
*/

window.SITE = {
  business: {
    // The shop sign, menu and Google Maps all say "Peking".
    name: "Peking Chinese Takeaway",
    shortName: "Peking",
    tagline: "Chinese takeaway in Beckenham",

    // From the Google Maps listing (checked 15 Dec 2026). Please confirm.
    phoneDisplay: "020 8658 6339",
    phoneLink: "+442086586339",
    addressLines: ["80 Bromley Road", "Beckenham", "BR3 5NP"],
    mapsLink: "https://maps.app.goo.gl/oK1JWK18yVw1zmSm6",
    facebook: "https://www.facebook.com/pekinginbeckenham/",

    // From the Google Maps listing (checked 15 Dec 2026). Please confirm.
    hours: [
      { day: "Monday",    time: "5:30pm – 10pm" },
      { day: "Tuesday",   time: "5:30pm – 10pm" },
      { day: "Wednesday", time: "5:30pm – 10pm" },
      { day: "Thursday",  time: "5:30pm – 10pm" },
      { day: "Friday",    time: "5:30pm – 10:30pm" },
      { day: "Saturday",  time: "5:30pm – 10:30pm" },
      { day: "Sunday",    time: "Closed" }
    ],

    // OWNER TO CONFIRM: how customers can order. Nothing online is
    // set up. Edit this sentence if you take phone orders, deliver, etc.
    howToOrder: "Have a look at the menu, then pop into the shop or give us a ring to order."
  },

  // Shown in the About section. Replace with your own words if you like.
  about: [
    "Peking is a Chinese takeaway on Bromley Road in Beckenham.",
    "Our full menu is below, with every dish numbered just like the menu in our shop window, so it's easy to tell us what you'd like."
  ],

  // Copied from the allergy panels on the shop menu.
  allergy: {
    contains: "Most of our dishes contain garlic, soya, gluten, cooking wine and sesame oil.",
    mayContain: "Some of our dishes may contain these 14 allergens:",
    list: ["Cereals containing gluten", "Peanuts", "Nuts", "Milk", "Soya", "Mustard", "Lupin", "Eggs", "Fish", "Crustaceans", "Molluscs", "Sesame seeds", "Celery", "Sulphur dioxide"],
    advice: "Food prepared here may contain or have come into contact with peanuts, tree nuts, soybeans, milk, eggs, wheat, shellfish or fish. If you have any allergies, please tell us before ordering. We will do our best to advise you."
  },

  menu: [
    {
      id: "appetisers", title: "Appetisers",
      items: [
        { no: "1",  name: "Prawn Crackers", price: "2.00" },
        { no: "2",  name: "Fried Crispy Pancake Roll", price: "3.00" },
        { no: "3",  name: "Vegetable Mini Spring Rolls (8)", price: "3.00" },
        { no: "4",  name: "Crispy Seaweed", price: "5.60" },
        { no: "5",  name: "Grilled Pork Dumplings (5)", price: "5.60" },
        { no: "6",  name: "Sesame Prawn on Toast", price: "5.60" },
        { no: "7",  name: "Satay Chicken", note: "4 skewers", price: "6.80" },
        { no: "8",  name: "Barbecued Spare Ribs", note: "Gravy or dry", price: "7.00" },
        { no: "9",  name: "Spare Ribs in Capital Sauce", price: "7.00" },
        { no: "10", name: "Sweet & Sour Spare Ribs", price: "7.00" },
        { no: "11", name: "Salted Chilli Spare Ribs", price: "7.40" },
        { no: "12", name: "Shredded Smoked Chicken", note: "Salted chilli", price: "6.20" },
        { no: "13", name: "Assorted Hor D'oeuvres", note: "For 2. Seaweed, half sliced of prawn on toast, 6 spring rolls, 4 small pieces of spare ribs", price: "12.80" },
        { no: "14", name: "Salted Chilli Chicken Wings", price: "6.80" }
      ]
    },
    {
      id: "soups", title: "Soups", subtitle: "Large 12oz cup",
      items: [
        { no: "20", name: "Peking Hot Sour Soup", price: "3.80" },
        { no: "21", name: "Wan Ton Soup", price: "3.80" },
        { no: "22", name: "Crabmeat & Sweet Corn Soup", price: "3.80" },
        { no: "23", name: "Chicken & Sweet Corn Soup", price: "3.50" },
        { no: "24", name: "Chicken Noodle Soup", price: "3.50" },
        { no: "25", name: "Chicken Mushroom Soup", price: "3.50" }
      ]
    },
    {
      id: "chicken", title: "Chicken", subtitle: "Chicken breast",
      items: [
        { no: "30", name: "Chicken with Green Pepper in Black Bean Sauce", price: "6.20" },
        { no: "31", name: "Chicken with Spring Onion & Ginger", price: "6.20" },
        { no: "32", name: "Chicken in Peking Sauce", price: "6.20" },
        { no: "33", name: "Chicken in Sate Sauce", spice: "Spicy", price: "6.20" },
        { no: "34", name: "Szechuan Chicken", spice: "Hot spicy", price: "6.20" },
        { no: "35", name: "Chicken with Cashew Nut in Yellow Bean Sauce", price: "6.20" },
        { no: "36", name: "Chicken with Cashew Nut", price: "6.20" },
        { no: "37", name: "Chicken with Chinese Mushroom & Bamboo Shoots", price: "6.20" },
        { no: "38", name: "Chicken with Fresh Lemon Sauce", price: "6.20" },
        { no: "39", name: "Chicken in Black Peppercorn Sauce", price: "6.20" },
        { no: "40", name: "Chicken with Button Mushrooms", price: "6.20" },
        { no: "41", name: "Chicken with Mixed Vegetable in Oysters Sauce", price: "6.20" },
        { no: "42", name: "Chicken with Pineapple", price: "6.20" },
        { no: "43", name: "Fried Chicken in Breadcrumbs", price: "6.20" },
        { no: "44", name: "Kung Po Chicken", price: "6.20" }
      ]
    },
    {
      id: "beef-pork", title: "Beef & Pork",
      items: [
        { no: "50", name: "Crispy Shredded Chilli Beef", price: "6.20" },
        { no: "51", name: "Sliced Beef in Peppercorn Sauce", price: "6.20" },
        { no: "52", name: "Sliced Beef in Capital Sauce", price: "6.20" },
        { no: "53", name: "Sliced Beef with Spring Onion & Ginger", price: "6.20" },
        { no: "54", name: "Sliced Beef with Green Pepper & Black Bean Sauce", price: "6.20" },
        { no: "55", name: "Sliced Beef with Cashew Nut", price: "6.20" },
        { no: "56", name: "Szechuan Beef", spice: "Hot spicy", price: "6.20" },
        { no: "57", name: "Kung Po Beef", spice: "Hot spicy", price: "6.20" },
        { no: "58", name: "Sliced Beef in Oyster Sauce with Vegetables", price: "6.20" },
        { no: "59", name: "Sliced Beef with Button Mushroom", price: "6.20" },
        { no: "60", name: "Sliced Beef in Spiced Sate Sauce", price: "6.20" },
        { no: "61", name: "Double Cooked Pork", price: "6.20" },
        { no: "62", name: "Roast Pork in Black Bean Sauce", price: "6.20" },
        { no: "63", name: "Chinese Honey Roast Pork", note: "Char siu", price: "6.20" }
      ]
    },
    {
      id: "duck", title: "Duck",
      items: [
        { no: "70", name: "Crispy Aromatic Duck", note: "Served with pancake, cucumber, spring onions & hoi sin sauce", prices: [{ label: "Quarter", price: "11.90" }, { label: "Half", price: "23.80" }] },
        { no: "71", name: "Cantonese Roast Duck", price: "6.80" },
        { no: "72", name: "Fried Roast Duck with Green Pepper in Black Bean Sauce", price: "6.80" },
        { no: "73", name: "Fried Roast Duck with Cashew Nut in Plum Sauce", price: "6.80" },
        { no: "74", name: "Fried Roast Duck with Chinese Mushroom & Bamboo Shoot", price: "6.80" },
        { no: "75", name: "Fried Roast Duck with Kung Po Chilli Sauce", spice: "Sweet & spicy", price: "6.80" },
        { no: "76", name: "Szechuan Chilli Duck", spice: "Hot spicy", price: "6.80" }
      ]
    },
    {
      id: "prawn", title: "King Prawn",
      items: [
        { no: "80", name: "King Prawn with Vegetables in Oyster Sauce", price: "6.90" },
        { no: "81", name: "King Prawn with Button Mushroom", price: "6.90" },
        { no: "82", name: "King Prawn with Spring Onion & Ginger", price: "6.90" },
        { no: "83", name: "King Prawn with Green Pepper & Black Bean Sauce", price: "6.90" },
        { no: "84", name: "Kung Po Chilli King Prawns", price: "6.90" },
        { no: "85", name: "Fried King Prawns in Peking Sauce", price: "6.90" },
        { no: "86", name: "King Prawns with Cashew Nut", price: "6.90" },
        { no: "87", name: "Salted Chilli King Prawns", price: "6.90" },
        { no: "88", name: "King Prawn in Black Peppercorn Sauce", price: "6.90" },
        { no: "89", name: "King Prawn in Satay Sauce in Dish", price: "6.90" },
        { no: "90", name: "Szechuan King Prawn", spice: "Hot spicy", price: "6.90" }
      ]
    },
    {
      id: "sweet-sour", title: "Sweet & Sour",
      items: [
        { no: "100", name: "Sweet & Sour Mixed", note: "3 pieces of each: prawn, pork & chicken", price: "6.80" },
        { no: "101", name: "Sweet & Sour Prawns", note: "Hong Kong style", price: "6.90" },
        { no: "102", name: "Sweet & Sour Chicken", note: "Hong Kong style", price: "6.20" },
        { no: "103", name: "Sweet & Sour Pork", note: "Hong Kong style", price: "6.20" },
        { no: "104", name: "Sweet & Sour Prawn Balls", price: "6.90" },
        { no: "105", name: "Sweet & Sour Chicken Balls", price: "6.20" },
        { no: "106", name: "Sweet & Sour Pork Balls", price: "6.20" },
        { no: "107", name: "Sweet & Sour Mixed Vegetables", price: "5.00" }
      ]
    },
    {
      id: "chop-suey", title: "Chop Suey", subtitle: "Bean sprouts",
      items: [
        { no: "110", name: "Special Chop Suey", note: "Roasted pork, chicken, king prawns & beef", price: "6.50" },
        { no: "111", name: "King Prawns Chop Suey", price: "6.50" },
        { no: "112", name: "Shrimps Chop Suey", price: "6.20" },
        { no: "113", name: "Beef, Chicken or Roast Pork Chop Suey", price: "6.20" },
        { no: "114", name: "Mixed Vegetables Chop Suey", price: "5.00" }
      ]
    },
    {
      id: "curry", title: "Curry",
      items: [
        // The shop menu prints "Kind Prawns" here, which looks like a typo.
        { no: "120", name: "Special Curry", note: "King prawns, roast pork, beef & chicken", price: "6.50" },
        { no: "121", name: "King Prawns Curry", price: "6.50" },
        { no: "122", name: "Shrimp Curry", price: "6.20" },
        { no: "123", name: "Beef, Chicken or Roast Pork Curry", price: "6.20" },
        { no: "124", name: "Mixed Vegetables Curry", price: "5.00" },
        { no: "125", name: "Mushroom Curry", price: "5.00" }
      ]
    },
    {
      id: "rice", title: "Rice",
      items: [
        { no: "130", name: "King Prawn Fried Rice", price: "6.90", review: "Price was faint in the photo. Please check." },
        { no: "131", name: "Special Fried Rice", price: "6.20" },
        { no: "132", name: "Singapore Fried Rice", spice: "Hot spicy", price: "6.20" },
        { no: "133", name: "Shrimps Fried Rice", price: "6.00" },
        { no: "134", name: "Chicken Fried Rice", price: "5.90" },
        { no: "135", name: "Roasted Pork Fried Rice", price: "5.90" },
        { no: "136", name: "Beef Fried Rice", price: "5.90" },
        { no: "137", name: "Mushroom Fried Rice", price: "5.40" },
        { no: "138", name: "Egg Fried Rice", price: "4.80" },
        { no: "139", name: "Plain Boiled Rice", price: "3.80" }
      ]
    },
    {
      id: "chow-mein", title: "Chow Mein", subtitle: "Soft noodles",
      items: [
        { no: "150", name: "King Prawn Chow Mein", price: "6.90" },
        { no: "151", name: "Special Chow Mein", price: "6.50" },
        { no: "152", name: "Singapore Vermicelli", spice: "Hot", price: "6.50" },
        { no: "153", name: "Chicken Chow Mein", price: "6.20" },
        { no: "154", name: "Shrimps Chow Mein", price: "6.20" },
        { no: "155", name: "Beef Chow Mein", price: "6.20" },
        { no: "156", name: "Roasted Pork Chow Mein", price: "6.20" },
        { no: "157", name: "Vegetables Singapore Vermicelli", spice: "Hot spicy", price: "5.80" },
        { no: "158", name: "Plain Chow Mein", price: "5.40" },
        { no: "159", name: "Mushroom Chow Mein", price: "5.40" },
        { no: "160", name: "Vegetables Chow Mein", price: "5.40" }
      ]
    },
    {
      id: "extras", title: "Extras & Sides",
      items: [
        { no: "170", name: "Portion of Chips", price: "3.10" },
        { no: "171", name: "Portion of Salt & Pepper Chilli Chips", note: "Large", price: "5.40" },
        { no: "172", name: "Sweet & Sour or Curry Sauce", note: "Gravy", price: "1.40" },
        { no: "173", name: "Aubergine in Black Bean Sauce", price: "5.50" },
        { no: "174", name: "Sea Spice Aubergine", price: "5.50" },
        { no: "175", name: "Stewed Mushrooms", price: "4.50" },
        { no: "176", name: "Stir Fried Bean Sprouts", price: "4.00" },
        { no: "177", name: "Stir Fried Mixed Vegetables", price: "4.50" },
        { no: "178", name: "Bamboo Shoots & Water Chestnuts", price: "4.50" },
        { no: "179", name: "Chicken Omelette", price: "6.00" },
        { no: "180", name: "Roast Pork Egg Fu Yung", price: "6.00" },
        { no: "181", name: "Mushroom Egg Fu Yung", price: "5.50" }
      ]
    },
    {
      id: "set-dinners", title: "Set Dinners",
      // The shop menu letters these A, B, C and E (there is no D).
      items: [
        { no: "A", name: "Meal for One Person", price: "12.90",
          includes: ["Beef with Mushroom", "Egg Fried Rice", "Sweet & Sour Chicken Balls (5)"] },
        { no: "B", name: "Meal for Two Persons", price: "23.80",
          includes: ["Prawn on Toast", "Beef with Green Pepper in Black Bean Sauce", "Sweet & Sour Chicken (Hong Kong style)", "Special Fried Rice", "Prawn Crackers"] },
        { no: "C", name: "Meal for Three Persons", price: "34.80",
          includes: ["Barbecued Spare Ribs", "Beef with Spring Onion", "Sweet & Sour Chicken Balls", "Roast Pork in Black Bean Sauce", "Two Egg Fried Rice", "Prawn Crackers"] },
        { no: "E", name: "Meal for Four Persons", price: "49.90",
          includes: ["Half Crispy Duck", "Beef in Black Pepper Corn Sauce", "Chicken with Cashew Nut", "Sweet & Sour Mixed Balls", "Large Egg Fried Rice", "Large Plain Chow Mein", "Prawn Crackers"] }
      ]
    }
  ]
};
