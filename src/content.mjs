// All site copy and data lives here. Edit this file, then run `node build.mjs`.

export const venue = {
  street: '1412 Broadway, 25th Floor',
  city: 'New York, NY 10018',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Elsie+Rooftop+1412+Broadway+New+York+NY+10018',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.375544447467!2d-73.986739!3d40.7537642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25980aaf10ed1%3A0x7dd52c612fe8b392!2sElsie%20Rooftop!5e0!3m2!1sen!2sus',
  phoneMain: '(646) 834-2291',
  phoneMainHref: 'tel:+16468342291',
  phoneHost: '(929) 626-1126',
  phoneHostHref: 'tel:+19296261126',
  emailInfo: 'info@elsierooftop.com',
  emailEvents: 'events@elsierooftop.com',
  // Matterport share link. The tour section on Private Events shows only while this is set.
  tourUrl: 'https://my.matterport.com/show/?m=jeuAt2gzE9T',
  // Tripleseat lead form shown on the inquiry pages. The form id and key come from the Tripleseat account;
  // the key is a public one, made to sit in a web page.
  tripleseatForm: 'https://api.tripleseat.com/v1/leads/ts_script.js?lead_form_id=7904&public_key=df50152a351f263110dcd15e92b4df761471917b',
  reserveUrl: 'https://www.opentable.com/r/elsie-rooftop-new-york',
  ticketsUrl: 'https://tickets.elsierooftop.com/',
  instagram: 'https://www.instagram.com/elsierooftopny/',
  facebook: 'https://www.facebook.com/elsierooftop/',
};

// Monday first. Times are 24h; a close time past midnight is written as 24+ (28 = 4am).
export const hours = [
  { day: 'Monday', open: 17, close: 24 },
  { day: 'Tuesday', open: 17, close: 24 },
  { day: 'Wednesday', open: 17, close: 24 },
  { day: 'Thursday', open: 17, close: 24 },
  { day: 'Friday', open: 17, close: 28 },
  { day: 'Saturday', open: 11, close: 28 },
  { day: 'Sunday', open: 11, close: 24 },
];

export const spaces = [
  { name: 'Main Bar', img: 'space-bar-room', note: 'The marble bar under the brass helix chandelier, with arched doors out to the terraces.' },
  { name: 'Broadway Terrace', img: 'space-broadway-terrace', note: 'Banquettes and greenery along the Broadway side, under glass.' },
  { name: 'Times Square Terrace', img: 'space-times-square-terrace', note: 'A long, open-sided terrace looking north toward Times Square.' },
  { name: 'Empire State Terrace', img: 'space-empire-terrace', note: 'Draped ceiling, bar seating and a straight line of sight to the Empire State Building.' },
  { name: '39th Street Terrace', img: 'space-39th-terrace', note: 'The quiet corner: open sky, hedges and a few tables.' },
];

export const whatsOn = [
  { name: 'Elsie Rewind', when: 'Sundays from 5pm, starting December 6', note: 'The biggest hits of the ’80s, ’90s and early 2000s, with retro-inspired drink specials to match. Free with RSVP, 21 and over.', url: 'https://www.eventbrite.com/e/elsie-rewind-tickets-2005721783848', cta: 'RSVP free' },
  { name: 'Salsa on the Rooftop', when: 'Select Fridays', note: 'A live Latin band, a DJ and a lesson to start the night.' },
  { name: 'Velvet & Vinyl', when: 'Select Saturdays', note: 'A dressed-up listening night, played from records.' },
  { name: 'Weekend brunch', when: 'Saturdays and Sundays, 11am to 3pm', note: 'All ages welcome. Go bottomless for 90 minutes at $45 per person.' },
  { name: 'Mahjong & Martinis', when: 'Select Mondays', note: 'Tiles, tables and a martini list.' },
];

export const menus = {
  bites: {
    title: 'Bites',
    intro: 'Served Monday to Friday from 5pm to close, and Saturdays and Sundays from 3pm to close.',
    groups: [
      {
        name: 'To share',
        items: [
          ['Guacamole Tradicional', '23', 'avocado, jalapeño, cilantro, lime, corn tortilla chips'],
          ['Red Pepper Hummus', '20', 'sun-dried tomato, crudités, grilled pita'],
          ['Cheese Plate', '23', 'purple haze goat cheese, st. andré, great hill blue, robiola bosina, honeycomb, crostini'],
          ['Kale Winter Salad', '23', 'tuscan kale, pomegranate, candied pecans, shaved parmesan, maple cider vinaigrette'],
          ['Bacon Deviled Eggs (4)', '20', 'crispy bacon, smoked paprika, chives, cracked black pepper'],
          ['Hamachi Crudo', '25', 'yellowtail, charred blood orange, jalapeño, cilantro'],
          ['Ahi Tuna Poke-Taco', '23', 'seaweed, jalapeño, aïoli, ponzu'],
          ['Miso Glazed Shrimp', '24', 'charred jumbo shrimp, miso ginger glaze, scallion, toasted sesame, lime'],
          ['Beef Empanadas (3)', '21', 'spiced ground beef, jalapeño cilantro aïoli, pickled red onion'],
          ['Margherita Flatbread', '23', 'fresh mozzarella, san marzano tomatoes, sweet basil (add pepperoni, 4)'],
          ['Thai Chicken Kabobs (6)', '22', 'peppadews, avocado green sauce, pickles'],
          ['Beef Sliders (3)', '22', 'cheddar cheese, secret sauce, caramelized onion, lettuce, tomato'],
          ['Grilled Lamb Chops (3)', '28', 'harissa tzatziki, fresh mint, charred lemon, flaky sea salt'],
          ['Steak au Poivre', '24', '5oz angus teres major, green peppercorn sauce, crispy shallots, chives, flaky sea salt'],
        ],
      },
      {
        name: 'Dessert',
        items: [
          ['Tiramisu', '15', 'espresso glazed ladyfingers, fresh mascarpone cream, dark chocolate drizzle'],
          ['Molten Chocolate Lava Cake', '14', 'fresh whipped cream, seasonal berries'],
        ],
      },
    ],
    footnote: 'Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.',
  },
  brunch: {
    title: 'Brunch',
    intro: 'Saturdays and Sundays, 11am to 3pm. Go bottomless for 90 minutes at $45 per person, with mimosas, bellinis and sangrias.',
    groups: [
      {
        name: 'Brunch plates',
        items: [
          ['The Giant Cinnamon Roll', '35', 'baked to order, brown sugar cinnamon swirl, glazed tableside'],
          ['Croque Madame', '21', 'organic brown eggs, sourdough, ham, gruyère béchamel, chives'],
          ['Smoked Salmon Board', '23', 'tomato, cucumber, red onion, capers, cream cheese, mini bagels'],
          ['Avocado Toast', '20', 'sourdough, pomegranate'],
          ['Shakshuka', '20', 'two poached eggs, feta, tomato sauce, cumin, paprika, garlic, peppers, baguette'],
          ['Huevos Rancheros', '21', 'black beans, tortilla, fried eggs, salsa, queso fresco, pico de gallo'],
          ['Beef Sliders (3)', '22', 'cheddar cheese, secret sauce, caramelized onion, lettuce, tomato'],
          ['Belgian Waffle', '21', 'berries, local maple syrup, whipped cream'],
          ['Fruit Salad', '21', 'mixed berries, melon, mint'],
          ['Tiramisu Pancakes', '23', 'mascarpone, espresso cream'],
          ['French Toast', '23', 'dark rum, vanilla whipped cream'],
        ],
      },
      {
        name: 'Coffee, tea and juice',
        items: [['Coffee', '4'], ['Tea', '4'], ['Espresso', '5'], ['Juices', '6']],
      },
    ],
    footnote: 'Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.',
  },
  beverages: {
    title: 'Beverages',
    groups: [
      {
        // A Very Elsie Christmas: listed through January 10, then dropped automatically.
        name: 'Holiday cocktails',
        priceNote: 'November 27 to January 10',
        until: '2027-01-11T04:00:00-05:00',
        items: [
          ['Winter Wonderland', '25', 'an icy blue spritz of Tanqueray gin, Blue Curaçao, St-Germain and Prosecco with a touch of sparkle'],
          ['One Night with Santa', '25', 'Grey Goose vodka, passion fruit, cranberry and lemon, served in a Christmas ornament'],
          ['Ho Ho Ho…ld Me Closer', '25', 'a creamy martini of Absolut Vanilla vodka, white chocolate, Baileys and peppermint'],
        ],
      },
      {
        name: 'Seasonal cocktails',
        items: [
          ['Velvet Temptation', '24', 'Patrón Silver tequila, Amaro Nonino, red wine, pomegranate, vanilla, citrus, splash of Sprite'],
          ['Sip Me Slowly', '24', 'Grey Goose Pear vodka, apple cider, honey, lemon, cinnamon sugar rim'],
          ['S’more Than Friends', '25', 'Grey Goose vodka, coffee liqueur, crème de cacao, espresso, torched marshmallow, graham cracker'],
          ['Purple Affair', '24', 'Bombay Sapphire gin, Chambord, muddled blackberries, blueberry, lemon, agave, frothy egg white finish'],
        ],
      },
      {
        name: 'Elsie classics',
        signature: true,
        items: [
          ['Elsie de Wolfe', '23', 'Ketel One Cucumber & Mint, lemon, rose water, Chandon sparkling rosé'],
          ['Smoked Old Fashioned', '23', 'Woodinville bourbon, earl grey tea infusion, demerara syrup, bitters'],
          ['Versailles', '23', "Angel's Envy bourbon, rosemary, Canton ginger liqueur, agave"],
          ['The Sunset', '23', 'Empress 1908 gin, house-made strawberry lemonade, soda'],
          ['Colony Club', '23', 'Ilegal mezcal, pineapple, jalapeño infused syrup, lime'],
          ['Dreamsicle Paloma', '23', 'Patrón Silver tequila, Cointreau, lime, ruby red grapefruit, cream soda'],
        ],
      },
      {
        name: 'Classic cocktails',
        items: [
          ['Dirty Martini', '23', 'vodka or gin, dry vermouth, olive brine, blue cheese stuffed olives'],
          ['French 75', '23', 'gin, fresh lemon, simple syrup, topped with champagne, lemon twist'],
          ['Skinny Margarita', '23', 'blanco tequila, fresh lime, agave, tajín rim'],
          ['Cosmopolitan', '23', 'citrus vodka, Cointreau, cranberry, fresh lime, orange twist'],
          ['Old Fashioned', '23', 'bourbon, demerara, angostura bitters, orange peel, Luxardo cherry'],
        ],
      },
      {
        name: 'Mocktails',
        items: [
          ['Free Spirit', '18', 'our non-alcoholic margarita made with Almave blue agave'],
          ['Crimson Bloom', '18', 'hibiscus, cranberry, lime, splash of grapefruit'],
          ['Sweet Escape', '18', 'apple cider, sage-turmeric-pineapple honey syrup, lemon, splash of ginger ale, torched pineapple'],
        ],
      },
      {
        name: 'For the table',
        items: [
          ['Cocktail Pitcher', 'small 68 / large 130', 'choose from Colony Club, The Sunset, Dreamsicle Paloma or Versailles'],
          ['Mega Spritz', '125', 'Aperol or Hugo'],
        ],
      },
      {
        name: 'Red',
        priceNote: 'glass / bottle',
        items: [
          ['Angeline Pinot Noir 2019, Mendocino, California', '18 / 85'],
          ["Crocus L'Atelier Malbec 2018, Cahors, France", '19 / 90'],
          ['Château La Tour de By 2020, Médoc, Bordeaux, France', '21 / 100'],
          ['Newton Cabernet Sauvignon 2018', '18 / 80'],
        ],
      },
      {
        name: 'White',
        priceNote: 'glass / bottle',
        items: [
          ['Giesen Sauvignon Blanc, Marlborough, NZ', '17 / 90'],
          ['Altavia Pinot Grigio, Trentino-Alto Adige, Italy', '16 / 75'],
          ['Sonoma-Cutrer Chardonnay', '19 / 95'],
        ],
      },
      {
        name: 'Sparkling, prosecco and rosé',
        priceNote: 'glass / bottle',
        items: [
          ['Chandon, Napa Valley, California', '19 / 90'],
          ['Veuve du Vernay Brut Rosé, France', '19 / 90'],
          ['Cupcake Prosecco, Italy', '16 / 90'],
          ['Whispering Angel Rosé', '18 / 120'],
        ],
      },
      {
        name: 'Champagne by the glass',
        items: [
          ['Veuve Clicquot Yellow Label, Reims, France', '31'],
          ['Veuve Clicquot Rosé, Reims, France', '34'],
          ['Moët & Chandon Impérial, Épernay, France', '30'],
        ],
      },
      {
        name: 'Sangria',
        items: [
          ['Peach Rosé Sangria', '19', 'Whispering Angel, Juliette peach liqueur, white peach, topped with prosecco'],
          ['Mimosa Sangria', '19', 'Paul de Coste Blanc de Blancs Brut, Chambord, orange, pineapple'],
        ],
      },
      {
        name: 'Beer',
        items: [['Amstel Light', '10'], ['Blue Moon', '10'], ['Corona', '10'], ['Heineken', '10'], ['Peroni', '10'], ['Voodoo Ranger IPA', '10'], ['Heineken 0.0', '8']],
      },
    ],
  },
  bottles: {
    title: 'Bottles',
    groups: [
      { name: 'Vodka', items: [['Ketel One Botanical', '450'], ['Ketel One', '550'], ['Grey Goose', '575'], ['Grey Goose 1.5L', '975'], ['Belvedere', '575'], ['Belvedere 1.5L', '975']] },
      { name: 'Tequila and mezcal', items: [['Don Julio Blanco', '550'], ['Don Julio Reposado', '575'], ['Don Julio Añejo', '575'], ['Don Julio 1942', '1,150'], ['Código 1530 Blanco', '550'], ['Código 1530 Rosa', '550'], ['Casamigos Blanco', '575'], ['Casamigos Reposado', '650'], ['Casamigos Añejo', '650'], ['Casamigos Mezcal', '650'], ['Patrón Silver', '575'], ['Gran Patrón Platinum', '1,150'], ['Don Julio 1942 Magnum', '2,350'], ['Gran Patrón Platinum Magnum', '2,350']] },
      { name: 'Gin', items: [["Hendrick's", '475'], ['Tanqueray No. Ten', '575']] },
      { name: 'Scotch and whiskey', items: [['Bulleit Bourbon', '475'], ['Bulleit Rye', '475'], ['Glenmorangie 10', '475'], ['Glenmorangie 18', '1,450'], ["Angel's Envy", '575'], ['Johnnie Walker Black', '575'], ['Johnnie Walker Blue', '1,150'], ['The Macallan Rare Cask', '1,450']] },
      { name: 'Cognac', items: [['Hennessy VS', '575'], ['Hennessy XO', '875'], ['Rémy Martin Louis XIII', '4,500']] },
      { name: 'Champagne, 750 ml', items: [['Moët & Chandon Impérial', '375'], ['Veuve Clicquot Yellow Label', '495'], ['Perrier-Jouët Grand Brut', '500'], ['Moët & Chandon Rosé', '600'], ['Veuve Clicquot Rosé', '600'], ['Perrier-Jouët Belle Époque', '800'], ['Dom Pérignon', '950'], ['Louis Roederer Cristal', '1,100'], ['Dom Pérignon Rosé', '1,150'], ['Armand de Brignac Ace of Spades', '1,200'], ['Krug Grande Cuvée', '1,250'], ['Perrier-Jouët Belle Époque Rosé', '1,450'], ['Louis Roederer Cristal Rosé', '1,600'], ['Armand de Brignac Ace of Spades Rosé', '1,650'], ['Krug Rosé', '1,700']] },
      { name: 'Champagne, 1.5 L', items: [['Moët & Chandon Impérial', '1,000'], ['Veuve Clicquot Yellow Label', '1,050'], ['Moët & Chandon Rosé', '1,100'], ['Perrier-Jouët Belle Époque', '1,550'], ['Dom Pérignon', '1,750'], ['Perrier-Jouët Belle Époque Rosé', '2,450'], ['Louis Roederer Cristal', '2,500'], ['Krug Grande Cuvée', '2,650'], ['Dom Pérignon Rosé', '3,200'], ['Louis Roederer Cristal Rosé', '3,500'], ['Krug Rosé', '3,650']] },
    ],
  },
};

// Press: every entry was opened and read on 17 Nov 2026. Summaries are paraphrased.
export const press = [
  { pub: 'Forbes', title: '20 Festive Cocktails And Decadent Dishes To Celebrate The Holiday Season', date: 'December 2026', url: 'https://www.forbes.com/sites/alywalansky/2026/12/11/20-festive-cocktails-and-decadent-dishes-to-celebrate-the-holiday-season/', note: 'A holiday roundup that features Winter Wonderland, our icy blue spritz with elderflower, Prosecco and edible glitter.', scope: 'rooftop' },
  { pub: 'amNewYork', title: 'Elsie Rooftop brings cozy yet elevated vibes to Midtown', date: 'August 2025', url: 'https://www.amny.com/lifestyle/eat-and-drink/elsie-rooftop-cozy-elevated-vibes-midtown/', note: 'A feature on weekend brunch, the evening menu and Salsa Night, with managing partner Eric Biberman.', scope: 'rooftop' },
  { pub: 'BroadwayWorld', title: 'Rooftop Season: 10 Enticing Venues in NYC', date: 'April 2026', url: 'https://www.broadwayworld.com/bwwfood-wine/article/ROOFTOP-SEASON-10-Enticing-Venues-in-NYC-20260424', note: 'Names Elsie among ten rooftops to visit, noting the art deco design, weekly events and brunch.', scope: 'rooftop' },
  { pub: 'Time Out New York', title: 'This new luxe members-only club just opened near Bryant Park', date: 'January 2025', url: 'https://www.timeout.com/newyork/news/this-new-luxe-members-only-club-just-opened-near-bryant-park-011325', note: "Reports the opening of Wolfe's Den, the members club inside Elsie Rooftop.", scope: 'rooftop' },
  { pub: 'Chilled Magazine', title: "NYC's New Members-Only Club Is Chic, Affordable, and All About Beverage: Meet Wolfe's Den", date: '2025', url: 'https://chilledmagazine.com/nycs-new-members-only-club-is-chic-affordable-and-all-about-beverage-meet-wolfes-den/', note: "A profile of Wolfe's Den, its drinks programme and the team behind it.", scope: 'rooftop' },
  { pub: 'Time Out New York', title: 'Elsie Rooftop', date: 'August 2018', url: 'https://www.timeout.com/newyork/bars/elsie-rooftop', note: 'A recommended listing for the 25th-floor bar dedicated to Elsie de Wolfe.', scope: 'rooftop' },
  { pub: 'Metropolis', title: 'This New York Rooftop Bar, Inspired by Design Legend Elsie de Wolfe, Packs in Prohibition-Era Flair', date: 'August 2018', url: 'https://metropolismag.com/projects/elsie-rooftop-new-york-design/', note: "A design profile of Delphine Mauroit's interiors: burnished mirrors, a marble bar, velvet and brass.", scope: 'rooftop' },
  { pub: 'Business of Home', title: "World's first interior designer Elsie de Wolfe gets her own bar", date: 'August 2018', url: 'https://businessofhome.com/articles/world-s-first-interior-designer-elsie-de-wolfe-gets-her-own-bar', note: 'Opening-week coverage of the lounge and terrace and the idea of a villa on the roof.', scope: 'rooftop' },
  { pub: 'UrbanDaddy', title: "A Stunning, Sky-Scraping '20s-Inspired Lounge", date: 'August 2018', url: 'https://www.urbandaddy.com/articles/42865/new-york/elsie-rooftop-a-stunning-sky-scraping-20s-inspired-lounge-with-david-burke-in-the-kitchen', note: 'An opening write-up of the lounge as an invitation into de Wolfe’s own penthouse.', scope: 'rooftop' },
  { pub: 'The Infatuation', title: 'Elsie Rooftop', date: 'June 2019', url: 'https://www.theinfatuation.com/new-york/reviews/elsie-rooftop', note: 'A review that calls out the wraparound terrace as a calm escape near Times Square.', scope: 'rooftop' },
  { pub: 'NYC Tourism', title: '10 Rooftop Bars You Should Be Drinking at This Summer', date: 'June 2019', url: 'https://www.nyctourism.com/articles/best-nyc-rooftop-bars/', note: 'Recommends Elsie for a pre-theater cocktail.', scope: 'rooftop' },
  { pub: 'The Rooftop Guide', title: 'Elsie Rooftop', date: 'Ongoing', url: 'https://www.therooftopguide.com/rooftop-bars-in-new-york/elsie-rooftop.html', note: 'A full profile that rates Elsie as a year-round spot for after-work drinks with a view.', scope: 'rooftop' },
  { pub: 'BroadwayWorld', title: "New York City Children's Theater To Celebrate 30th Anniversary With 2026 Gala", date: 'March 2026', url: 'https://www.broadwayworld.com/article/New-York-City-Childrens-Theater-To-Celebrate-30th-Anniversary-With-2026-Gala-20260313', note: 'Announces the theater company’s 30th anniversary gala, held at Elsie Penthouse.', scope: 'penthouse' },
  { pub: 'The Hungry Post', title: 'The Hungry Post Sunset Party at Elsie Penthouse', date: 'April 2025', url: 'https://www.hungrypost.com/new-york/events/the-hungry-post-sunset-party-at-elsie-penthouse/', note: 'A recap of a DJ-led sunset party that took over both rooms of the 24th floor.', scope: 'penthouse' },
];

export const rooftopFaq = [
  ['Where is Elsie Rooftop?', 'Elsie Rooftop is on the 25th floor of 1412 Broadway, between 39th and 40th Streets in Midtown Manhattan, New York, NY 10018. It is two blocks from Bryant Park and a short walk from Times Square.'],
  ['What are Elsie Rooftop’s hours?', 'Elsie Rooftop is open seven days a week: Monday to Thursday 5pm to 12am, Friday 5pm to 4am, Saturday 11am to 4am and Sunday 11am to 12am.'],
  ['Do I need a reservation?', 'Reservations are recommended, especially for golden hour and weekends, and you can book on OpenTable. Walk-ins are welcome at the bar when there is room. For parties of 8 or more, email events@elsierooftop.com.'],
  ['Is the rooftop open in winter or when it rains?', 'Yes. Elsie has an indoor lounge and enclosed, heated terraces, so we are open year-round.'],
  ['What can you see from Elsie Rooftop?', 'The terraces look out over the Midtown skyline, including the Empire State Building, with sides facing Broadway and toward Times Square.'],
  ['How much are drinks and food?', 'Cocktails are $23 to $25 and mocktails are $18. Beer is $10, wine by the glass runs $16 to $21 and champagne by the glass $30 to $34. Shareable plates are $20 to $28 and desserts $14 to $15. Bottle service starts at $375.'],
  ['When is brunch?', 'Saturdays and Sundays from 11am to 3pm. A bottomless option with mimosas, bellinis and sangrias runs 90 minutes at $45 per person.'],
  ['Is there a dress code?', 'Business or smart casual dress is suggested.'],
  ['Can I bring children?', 'Guests of all ages are welcome until 7pm, including weekend brunch. After 7pm Elsie Rooftop is 21 and over. Exceptions may be made for private events.'],
  ['Is Elsie Rooftop close to Times Square and the Broadway theaters?', 'Yes. Elsie Rooftop is on Broadway at 39th Street, a few blocks south of Times Square and the Theater District, and opens at 5pm Monday to Friday for a drink before a show.'],
  ['Does Elsie Rooftop have bottle service?', 'Yes. Bottles of vodka, tequila, gin, whiskey, cognac and champagne are on the menu, from $375.'],
  ['Are there non-alcoholic drinks?', 'Yes. There are three mocktails at $18: the Free Spirit, a non-alcoholic margarita made with Almave blue agave, the Crimson Bloom and the Sweet Escape. Heineken 0.0 is $8, and brunch has coffee, tea, espresso and juices.'],
  ['What events happen at Elsie Rooftop?', 'Regular nights include Elsie Rewind on Sundays, Salsa on the Rooftop on select Fridays, Velvet & Vinyl on select Saturdays and weekend brunch, plus seasonal parties such as New Year’s Eve and Halloween. Dates and tickets are at tickets.elsierooftop.com.'],
  ['Can I host a private event at Elsie Rooftop?', 'Yes. There are five event spaces on the roof and the Elsie Penthouse on the 24th floor, for anything from an intimate dinner to a full-scale wedding or corporate party. Email events@elsierooftop.com or call (929) 626-1126.'],
  ['How do I get there?', 'We are at 1412 Broadway between 39th and 40th Streets. Take the elevator to the 25th floor. Times Sq–42 St and 42 St–Bryant Pk stations are each a few minutes’ walk.'],
  ['Is Elsie accessible?', 'Yes. The rooftop is reached by elevator and has an accessible entrance and restroom. Service animals are welcome.'],
  ['Who is Elsie Rooftop named after?', 'Elsie de Wolfe, also known as Lady Mendl, the American decorator often called the first professional interior designer. The rooftop opened in 2018.'],
  ['What is Wolfe’s Den?', 'Wolfe’s Den is our members club inside Elsie Rooftop. Ask the team or email info@elsierooftop.com for membership details.'],
];

export const penthouseFaq = [
  { group: 'The basics', items: [
    ['Where is Elsie Penthouse?', 'On the 24th floor of 1412 Broadway, between 39th and 40th Streets in Midtown Manhattan. It sits one floor below Elsie Rooftop.'],
    ['Is it the same place as Elsie Rooftop?', 'It is the same team and the same building, but a separate venue. The Rooftop on 25 is a bar and restaurant you can book a table at. The Penthouse on 24 is an event space with its own rooms and bar.'],
    ['Can I walk in for a drink?', 'No. The Penthouse opens for private events and ticketed nights only. For a drink or dinner without a ticket, head upstairs to Elsie Rooftop.'],
    ['What rooms does it have?', 'Two: the Ballroom, a large open floor with herringbone wood and a bar along one side, and the Parlor, a smaller lounge with banquettes and club chairs. They can be booked together or separately.'],
  ] },
  { group: 'Hosting an event', items: [
    ['What kinds of events do you host?', 'Seated galas and dinners, weddings and receptions, corporate parties, brand launches, birthdays and DJ-led parties. Past events include a theater company’s 30th anniversary gala and New Year’s Eve.'],
    ['How many guests can it hold?', 'It depends on the room and the layout: a seated dinner, a standing reception and a dance party each fit differently. Tell us your headcount and format and the events team will confirm what works.'],
    ['Do you provide food and drinks?', 'Yes. Menus and bar packages are arranged with our events team when you book.'],
    ['How do I book?', 'Fill in the inquiry form on this site, email events@elsierooftop.com or call (929) 626-1126. Replies come through Tripleseat, our event platform, so check your spam folder if you have not heard back within 12 business hours.'],
    ['Can I book the Penthouse and the Rooftop together?', 'Yes. Ask the events team about using both floors for one event.'],
  ] },
  { group: 'Ticketed nights', items: [
    ['Where do I buy tickets?', 'On tickets.elsierooftop.com. Our signature nights sell out, so follow @elsierooftopny on Instagram for announcements.'],
    ['Does a Penthouse ticket include the Rooftop?', 'Not always. Access is set per event, so check the ticket description before you buy.'],
    ['Is there an age limit?', 'Ticketed night events are 21 and over. Bring a valid government-issued photo ID.'],
    ['Is there a dress code?', 'Business or smart casual is suggested. Individual events may ask for more.'],
    ['Is there a coat check?', 'Coat check is offered at ticketed events.'],
  ] },
  { group: 'Getting here', items: [
    ['What is the nearest subway?', 'Times Sq–42 St and 42 St–Bryant Pk are each a few minutes’ walk. Bryant Park is two blocks east.'],
    ['Is the Penthouse accessible?', 'The 24th floor is reached by elevator. If anyone in your party has specific access needs, tell the events team and we will plan for them.'],
  ] },
];

// Ticketed nights at the Penthouse, listed on /penthouse/events/.
// A night with `feature` gets its own block with the flyer at the top of that page.
// `until` (New York time) takes a dated night off the page once it has passed.
// `phone` is a number for that one night only; everything else stays on the venue's usual numbers.
export const penthouseNights = [
  { name: 'New Year’s Eve 2027', when: 'Thursday, December 31, 8pm to 4am', url: 'https://www.eventbrite.com/e/new-years-eve-w-live-ball-drop-view-5-hour-open-bar-elsie-penthouse-nyc-tickets-1979618219384?aff=elsie', cta: 'Get tickets',
    note: 'A live view of the ball drop, a five-hour premium open bar, passed hors d’oeuvres and a live guest DJ. Its own ticket, separate from the Rooftop upstairs.',
    until: '2027-01-01T04:00:00-05:00',
    phone: '(718) 208-3916', phoneHref: 'tel:+17182083916',
    feature: {
      image: 'nye-penthouse-flyer',
      alt: 'Elsie Penthouse NYE 2027 flyer: two hands holding a gold mirror ball. December 31st, Thursday, 8pm. Five-hour premium open bar, two hours of passed hors d’oeuvres, live guest DJ. Elsie Penthouse, 1412 Broadway, New York, NY 10018. 21 and over.',
      title: 'New Year’s Eve 2027 at Elsie Penthouse',
      lede: 'Count down to 2027 on the 24th floor, a short walk from Times Square, with a live view of the ball drop at midnight.',
      details: [
        ['When', 'Thursday, December 31', 'Doors at 8pm. The party runs until 4am.'],
        ['Open bar', '5 hours', 'A premium open bar.'],
        ['Food', '2 hours', 'Passed hors d’oeuvres.'],
        ['Music', 'Live guest DJ', ''],
        ['Entry', '21 and over', 'Bring a valid government-issued photo ID. This ticket is for the Penthouse; the Rooftop party upstairs is sold separately.'],
      ],
      fine: 'Presented by Vibe Hospitality Group. Tickets are sold on Eventbrite.',
    } },
  { name: 'Velvet & Vinyl', when: 'Select nights', note: 'A dressed-up listening night, played from records.' },
  { name: 'Seasonal parties', when: 'Through the year', note: 'Halloween, Fashion Week and summer holiday parties.' },
];

// Pop-up on the Rooftop pages. It shows until `until` (New York time), then stops by itself.
// After a visitor closes it, it stays away for a day. Set to null to turn it off.
export const promo = {
  id: 'nye-2026',
  image: '/assets/img/nye-flyer.webp',
  alt: "New Year's Eve rooftop party at Elsie Rooftop, presented by NewYears.com: live DJ, open bar, 21 and over, VIP tables. For more information visit newyears.com or call 212-NEW-YEAR (212-639-9327).",
  url: 'https://www.newyears.com/e/elsie-rooftop-nyc?affiliate=elsie',
  label: "Get New Year's Eve tickets",
  until: '2027-01-01T04:00:00-05:00',
};

// New Year's Eve section on the Rooftop home page, right under the hero.
// It takes itself off the page at `until` (New York time). Set to null to remove it sooner, for example if tables sell out.
export const homeFeature = {
  title: 'Tables with a Times Square ball drop view still available!',
  lede: 'Ring in 2027 at Elsie Rooftop, 25 stories above Broadway. Thursday, December 31, from 8pm.',
  text: 'Five-hour premium open bar, passed hors d’oeuvres and a champagne toast at midnight.',
  image: 'disco-ball', alt: 'A gold mirror ball',
  url: 'https://www.balldrop.com/new-years-eve-elsie-rooftop-nyc',
  cta: 'Book your table',
  until: '2027-01-01T00:00:00-05:00',
};

// Pop-up on the Penthouse pages (everything under /penthouse/). Same rules as the one above.
// `width` and `height` are the flyer image's size in pixels.
export const penthousePromo = {
  id: 'nye-2027-penthouse',
  image: '/assets/img/nye-penthouse-flyer-900.webp', width: 720, height: 900,
  alt: penthouseNights[0].feature.alt,
  url: penthouseNights[0].url,
  label: "Get New Year's Eve tickets for Elsie Penthouse",
  until: '2027-01-01T04:00:00-05:00',
};

// Dated events, used for search-engine event listings. `until` drops an event once it has passed.
export const events = [
  { name: 'Elsie Rewind', where: 'rooftop', image: 'bar-night', free: true, url: 'https://www.eventbrite.com/e/elsie-rewind-tickets-2005721783848',
    description: 'Every Sunday from 5pm, Elsie Rooftop plays the biggest hits of the ’80s, ’90s and early 2000s, with retro-inspired drink specials. Free with RSVP, 21 and over.',
    start: '2026-12-06T17:00:00-05:00', schedule: { day: 'Sunday', startTime: '17:00:00' } },
  { name: 'New Year’s Eve Rooftop Party at Elsie Rooftop', where: 'rooftop', image: 'disco-ball', url: 'https://www.newyears.com/e/elsie-rooftop-nyc?affiliate=elsie',
    description: 'New Year’s Eve at Elsie Rooftop in Midtown Manhattan, with a live DJ, open bar and VIP tables. 21 and over.',
    start: '2026-12-31T20:00:00-05:00', end: '2027-01-01T04:00:00-05:00', until: '2027-01-01T04:00:00-05:00' },
  { name: 'New Year’s Eve 2027 at Elsie Penthouse', where: 'penthouse', image: 'nye-penthouse-flyer', organizer: 'Vibe Hospitality Group', url: 'https://www.eventbrite.com/e/new-years-eve-w-live-ball-drop-view-5-hour-open-bar-elsie-penthouse-nyc-tickets-1979618219384?aff=elsie',
    description: 'New Year’s Eve at Elsie Penthouse in Midtown Manhattan, with a live view of the ball drop, a five-hour premium open bar, two hours of passed hors d’oeuvres and a live guest DJ. 21 and over.',
    start: '2026-12-31T20:00:00-05:00', end: '2027-01-01T04:00:00-05:00', until: '2027-01-01T04:00:00-05:00' },
];
