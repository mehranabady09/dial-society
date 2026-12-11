/* =============================================================
   DIAL SOCIETY — CATALOGUE
   Edit names and prices here. Every card on the site is built
   from this file.

   PRICES (AUD): set each tier to a number, e.g. aaa: 290.
   Leave a tier as null and the card shows "Ask for price".
     aaa  = AAA+ watch only
     box  = AAA+ with box & papers
     sc   = Superclone (box included)
   A model can override a price: { name: '...', sc: 1590 }
   ============================================================= */

window.WHATSAPP = '61462222221';   // international format, no + or spaces

window.CATALOGUE = [
  { brand: 'Rolex', id: 'rolex', groups: [
    { title: 'Submariner', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Submariner Black', photo: 'submariner-negro', top: true },
      { name: 'Submariner Hulk', photo: 'submariner-hulk', top: true },
      { name: 'Submariner "Cookie Monster"', photo: 'cookie-monster', top: true },
      { name: 'Submariner Date Black', photo: 'submariner-date-negro', top: true },
      { name: 'Submariner Kermit', photo: 'submariner-kermit', top: true },
      { name: 'Submariner Two-Tone Blue', photo: 'submariner-dos-tonos-azul', top: true }
    ]},
    { title: 'GMT-Master II', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'GMT-Master II Batman', photo: 'gmt-ii-batman', top: true },
      { name: 'GMT-Master II Pepsi', photo: 'gmt-ii-pepsi', top: true },
      { name: 'GMT-Master II Bruce Wayne', photo: 'gmt-ii-bruce-wayne' },
      { name: 'GMT-Master II Root Beer', photo: 'gmt-ii-rootbeer' },
      { name: 'GMT-Master II Green', photo: 'gmt-ii-verde' },
      { name: 'GMT-Master II Zombie', photo: 'gmt-ii-zombie' }
    ]},
    { title: 'Daytona', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Daytona Black', photo: 'daytona-negro', top: true },
      { name: 'Daytona Panda', photo: 'daytona-panda', top: true },
      { name: 'Daytona Two-Tone', photo: 'daytona-two-tone' },
      { name: 'Daytona Tiffany', photo: 'daytona-negro--correa-' },
      { name: 'Daytona Black (Rubber Strap)', photo: 'daytona-negro-correa' },
      { name: 'Daytona Chocolate', photo: 'daytona-everose' },
      { name: 'Daytona Platinum', photo: 'daytona-platinum' },
      { name: 'Daytona Silver', photo: 'daytona-silver' }
    ]},
    { title: 'Datejust', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Datejust Black', photo: 'datejust-negro', top: true },
      { name: 'Datejust Wimbledon', photo: 'datejust-wimbeldon' },
      { name: 'Datejust Blue', photo: 'datejust-blue' },
      { name: 'Datejust Lady Diamonds', photo: 'datejust-lady-diamantes' },
      { name: 'Datejust Silver', photo: 'datejust-silver' },
      { name: 'Datejust Two-Tone', photo: 'datejust-two-tone' },
      { name: 'Datejust Green', photo: 'datejust-verde', top: true }
    ]},
    { title: 'Day-Date', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Day-Date Blue President', photo: 'day-date-blue-presidential', top: true },
      { name: 'Day-Date Blue Diamonds', photo: 'day-date-blue-diamonds' },
      { name: 'Day-Date Ombré', photo: 'day-date-ombr-' },
      { name: 'Day-Date Chocolate', photo: 'day-date-chocolate', nuevo: true },
      { name: 'Day-Date Green President', photo: 'day-date-verde-president' },
      { name: 'Day-Date Gold', photo: 'day-date-oro', top: true },
      { name: 'Day-Date Ice', photo: 'day-date-ice' },
      { name: 'Day-Date Black Diamonds', photo: 'day-date-negro-diamantes' }
    ]},
    { title: 'Yacht-Master · Sky-Dweller · Deepsea', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Yacht-Master Everose', photo: 'yacht-master-everose', top: true },
      { name: 'Sky-Dweller Green', photo: 'sky-dweller-verde', top: true },
      { name: 'Deepsea', photo: 'deepsea' }
    ]},
    { title: 'Oyster Perpetual · Air-King', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Oyster Perpetual "Celebration"', photo: 'who-cares', top: true },
      { name: 'Air-King', photo: 'air-king' }
    ]}
  ]},
  { brand: 'Patek Philippe', id: 'patek', groups: [
    { title: 'Nautilus', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Nautilus Blue', photo: 'nautilus-blue', top: true },
      { name: 'Nautilus White', photo: 'nautilus-blanco', top: true },
      { name: 'Nautilus Tiffany Blue', photo: 'nautilus-tiffany---co', top: true },
      { name: 'Nautilus Rose Gold', photo: 'nautilus-rose-gold', top: true }
    ]},
    { title: 'Aquanaut', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Aquanaut Brown', photo: 'aquanaut-brown', top: true },
      { name: 'Aquanaut Blue', photo: 'aquanaut-blue', top: true }
    ]}
  ]},
  { brand: 'Audemars Piguet', id: 'ap', groups: [
    { title: 'Royal Oak', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Royal Oak Black', photo: 'royal-oak-black', top: true },
      { name: 'Royal Oak Offshore Silver', photo: 'royal-oak-offshore-silver', top: true },
      { name: 'Royal Oak Blue', photo: 'royal-oak-blue', top: true },
      { name: 'Royal Oak Skeleton Silver', photo: 'royal-oak-skeleton-silver' },
      { name: 'Royal Oak Skeleton Black', photo: 'royal-oak-skeleton-negro' },
      { name: 'Royal Oak Chronograph', photo: 'royal-oak-chronograph' }
    ]}
  ]},
  { brand: 'Cartier', id: 'cartier', groups: [
    { title: 'Santos · Panthère', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Santos White', photo: 'santos-blanco', top: true },
      { name: 'Santos Black', photo: 'santos-negro', top: true },
      { name: 'Santos Two-Tone', photo: 'santos-dos-tonos', top: true },
      { name: 'Panthère Two-Tone', photo: 'panthere-dos-tonos', top: true },
      { name: 'Panthère Steel', photo: 'panthere-acero', nuevo: true }
    ]}
  ]},
  { brand: 'Omega', id: 'omega', groups: [
    { title: 'Seamaster · Aqua Terra', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Seamaster Blue', photo: 'omega-seamaster-azul', top: true },
      { name: 'Seamaster Black', photo: 'seamaster-negro' },
      { name: 'Aqua Terra', photo: 'omega-aqua-terra', top: true },
      { name: 'Aqua Terra World Timer', photo: 'omega-world-timer', top: true }
    ]}
  ]},
  { brand: 'TAG Heuer', id: 'tag', groups: [
    { title: 'Aquaracer · Formula 1', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Aquaracer Blue', photo: 'tag-aquaracer-azul', top: true },
      { name: 'Formula 1', photo: 'tag-heuer-f1', top: true }
    ]}
  ]},
  { brand: 'Hublot', id: 'hublot', groups: [
    { title: 'Classic Fusion', prices: { aaa: null, box: null, sc: null }, models: [
      { name: 'Classic Fusion', photo: 'hublot-classic-fusion', top: true }
    ]}
  ]},
  { brand: 'Moissanite', id: 'moissanite', note: 'Iced out with moissanite stones. GRA certificate and box included.', groups: [
    { title: 'Iced out', moissanite: true, prices: { sc: null, box: null }, models: [
      { name: 'Santos Moissanite', brand: 'Cartier' },
      { name: 'Royal Oak Moissanite', brand: 'Audemars Piguet' },
      { name: 'Datejust Moissanite', brand: 'Rolex' }
    ]}
  ]}
];
