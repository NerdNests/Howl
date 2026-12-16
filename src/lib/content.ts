import { photo } from "./images";

export const posts = [
  { slug: "layering-for-cool-evenings", title: "Layering for cool evenings", date: "8 December 2026", image: photo("1551028719-00167b16eac5"),
    excerpt: "Three pieces that handle a warm afternoon and a cold ride home.",
    body: ["Start with a plain tee. It sits flat under everything and lets the outer layer do the talking.", "Add a mid layer with some texture, such as a brushed hoodie or an overshirt.", "Finish with a jacket you can carry on one arm when the sun is still out."] },
  { slug: "caring-for-leather", title: "Caring for leather", date: "21 November 2026", image: photo("1605733160314-4fc7dac4bb16"),
    excerpt: "A few small habits keep boots and bags looking good for years.",
    body: ["Wipe off dust with a dry cloth after wear.", "Let wet leather dry away from direct heat, stuffed with paper to hold its shape.", "Condition it a few times a year, and test on a hidden spot first."] },
  { slug: "choosing-a-watch", title: "Choosing an everyday watch", date: "2 November 2026", image: photo("1542496658-e33a6d0d50f6"),
    excerpt: "Case size, strap and dial matter more than extra features.",
    body: ["Pick a case that does not overhang your wrist.", "Leather straps feel dressier. Metal bracelets cope better with heat and sweat.", "A clear dial you can read at a glance will serve you longest."] },
] as const;

/** Sample wording only. Have these reviewed before you sell anything. */
export const policies = [
  { slug: "privacy", title: "Privacy policy", sections: [["What we collect", "Your name, contact details and delivery address, so we can fulfil orders."], ["How we use it", "To deliver orders, answer questions and, if you subscribe, send news."], ["Your choices", "You can ask us to see, correct or delete your information."]] },
  { slug: "terms", title: "Terms of service", sections: [["Orders", "An order is accepted once we confirm it by email."], ["Prices", "Prices are shown in Indian rupees and may change without notice."], ["Use of the site", "Do not misuse the site or copy its content without permission."]] },
  { slug: "shipping", title: "Shipping policy", sections: [["Delivery time", "Most orders arrive within 3 to 7 working days."], ["Delivery fee", "Standard delivery is free on orders of ₹5,000 or more, otherwise ₹199. Express delivery is ₹349 and takes 1 to 2 working days."], ["Tracking", "A tracking link is sent when your order leaves us."]] },
  { slug: "returns", title: "Returns and refunds", sections: [["Window", "Return unused items within 7 days of delivery."], ["Condition", "Keep tags and original packaging."], ["Refunds", "Refunds go to the original payment method after inspection."]] },
] as const;
