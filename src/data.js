// All shop content lives here. Prices are sample prices (the site is a pre-launch mockup).

export const CATS = [
  { id: 'paintings', label: 'Paintings' },
  { id: 'calligraphy', label: 'Calligraphy' },
  { id: 'textiles', label: 'Embroidered textiles' },
  { id: 'wood', label: 'Wooden decor' },
  { id: 'crochet', label: 'Crochet toys' }
];

export const MAKERS = [
  { id: 'hamza', name: 'Hamza', craft: 'Painter and calligrapher', pron: 'his', img: '/img/maker-hamza.webp', alt: 'Hamza in a green kurta, holding a brush beside his easel', bio: 'Hamza paints the old city and the light that falls across it, and letters calligraphy panels by hand. Each canvas is signed on the back.' },
  { id: 'nasreen', name: 'Nasreen', craft: 'Hand embroidery', pron: 'her', img: '/img/maker-nasreen.webp', alt: 'Nasreen holding an embroidery hoop with a floral design in her workshop', bio: 'Nasreen runs a small embroidery workshop making cushion covers and table runners. Every flower is stitched by hand on cotton.' },
  { id: 'ghulam', name: 'Ghulam Rasool', craft: 'Woodcarver', pron: 'his', img: '/img/maker-ghulam.webp', alt: 'Ghulam Rasool carving a wooden box at his workbench', bio: 'Ghulam Rasool carves sheesham wood into boxes, trays and frames with hand chisels, and finishes every piece himself.' },
  { id: 'shamim', name: 'Shamim', craft: 'Crochet toy maker', pron: 'her', img: '/img/maker-shamim.webp', alt: 'Shamim smiling as she crochets a small orange elephant', bio: 'Shamim crochets soft animals in cotton yarn at home, with stitched faces and small details like saddle cloths and tails.' }
];

export const PRODUCTS = [
  { id: 'old-city-at-dusk', name: 'Old city at dusk', maker: 'hamza', cat: 'paintings', price: 18500, img: '/img/p-painting.webp', alt: "Framed painting of Lahore's old city rooftops at sunset, in a carved wooden frame", desc: "Lahore's old city rooftops at sunset, painted by hand and set in a carved wooden frame.", material: 'Acrylic on canvas, carved wood frame', size: '16 x 20 in' },
  { id: 'bismillah-panel', name: 'Bismillah calligraphy panel', maker: 'hamza', cat: 'calligraphy', price: 12000, img: '/img/p-calligraphy.webp', alt: 'Gold Bismillah calligraphy on a deep green panel in a carved frame', desc: 'Gold lettering on deep green, in a carved wooden frame. Lettered by hand, not printed.', material: 'Gold paint on board, wood frame', size: '18 x 18 in' },
  { id: 'garden-vine-cushion', name: 'Garden vine cushion cover', maker: 'nasreen', cat: 'textiles', price: 3200, img: '/img/p-cushion.webp', alt: 'Cream cushion embroidered with orange flowers and green leaves', desc: 'Orange and green flowers embroidered on cream cotton, with a piped green edge and a hidden zip.', material: 'Cotton, cotton thread', size: '18 x 18 in' },
  { id: 'floral-table-runner', name: 'Floral border table runner', maker: 'nasreen', cat: 'textiles', price: 6800, img: '/img/p-runner.webp', alt: 'Folded cream table runner with an embroidered flower vine border', desc: 'A cream cotton runner with a stitched flower vine running along both edges.', material: 'Cotton, cotton thread', size: '14 x 72 in' },
  { id: 'carved-jewellery-box', name: 'Carved jewellery box', maker: 'ghulam', cat: 'wood', price: 9500, img: '/img/p-box.webp', alt: 'Open carved wooden jewellery box with brass inlay and green lining', desc: 'Hand-carved sheesham with a brass flower inlay on the lid, brass feet and a green lining.', material: 'Sheesham wood, brass, velvet', size: '10 x 7 x 5 in' },
  { id: 'jaali-serving-tray', name: 'Jaali serving tray', maker: 'ghulam', cat: 'wood', price: 5400, img: '/img/p-tray.webp', alt: 'Wooden serving tray with carved lattice sides and cut-out handles', desc: 'A sheesham serving tray with carved jaali sides and cut-out handles.', material: 'Sheesham wood', size: '16 x 11 in' },
  { id: 'crochet-elephant', name: 'Crochet elephant', maker: 'shamim', cat: 'crochet', price: 2600, img: '/img/p-elephant.webp', alt: 'Orange crochet elephant with a green saddle cloth', desc: 'A soft orange elephant with a green saddle cloth and a tasselled tail.', material: 'Cotton yarn, soft fill', size: 'About 9 in tall' },
  { id: 'parrot-camel-cat', name: 'Parrot, camel and cat set', maker: 'shamim', cat: 'crochet', price: 4200, img: '/img/p-crochet-trio.webp', alt: 'Three crochet toys: a green parrot, a cream camel and an orange cat', desc: 'Three small crochet friends, made together as a set.', material: 'Cotton yarn, soft fill', size: 'About 6 in tall each' }
];

export const NAV = [
  { label: 'Shop', href: '#/shop', match: ['shop', 'product', 'maker'] },
  { label: 'How we check', href: '#/checking', match: ['checking'] },
  { label: 'Bulk orders', href: '#/bulk', match: ['bulk'] },
  { label: 'Sell on Hunarly', href: '#/sell', match: ['sell'] }
];

export const FEATURED_IDS = ['old-city-at-dusk', 'garden-vine-cushion', 'carved-jewellery-box', 'crochet-elephant'];

export const HOME_STEPS = [
  { title: 'Made by hand', body: 'The maker finishes the piece and books a pickup. No shipping runs for them.', dot: 'transparent', img: '/img/step-listed.webp', alt: 'A woodcarver photographs his finished tray with his phone', pos: '60% 40%' },
  { title: 'Picked up', body: 'We collect it from the workshop in Lahore.', dot: 'transparent', img: '/img/step-pickup.webp', alt: 'A Hunarly driver collects a boxed piece from a maker at her workshop door', pos: '40% 50%' },
  { title: 'Checked by our team', body: 'We compare it with the listing photos and look over every seam, joint and brushstroke.', dot: '#FF9A52', img: '/img/step-check.webp', alt: 'A Hunarly checker inspects a carved wooden tray with a magnifying glass', pos: '55% 50%' },
  { title: 'Packed and delivered', body: "Wrapped, tagged with the maker's name and sent to your door.", dot: 'transparent', img: '/img/step-deliver.webp', alt: 'A customer at home lifts a framed painting out of its delivery box', pos: '50% 50%' }
];

export const CHECK_STEPS = [
  { title: 'Made and listed', body: 'The maker finishes the piece, photographs it and lists it under their own name.', img: '/img/step-listed.webp', alt: 'A woodcarver photographs his finished tray with his phone' },
  { title: 'Picked up', body: "We collect it from the workshop in Lahore. Makers don't arrange or pay for shipping.", img: '/img/step-pickup.webp', alt: 'A Hunarly driver collects a boxed piece from a maker at her workshop door, with the van parked in the lane' },
  { title: 'Checked by hand', body: 'A Hunarly checker compares the piece with its listing photos and looks over the finish, the stitching or joints, and the size.', img: '/img/step-check.webp', alt: 'A Hunarly checker inspects a carved wooden tray with a magnifying glass, next to a cushion and a crochet elephant' },
  { title: 'Packed with care', body: "Pieces that pass are wrapped, tagged with the maker's name and packed for the trip.", img: '/img/step-pack.webp', alt: 'A Hunarly packer wraps an embroidered cushion', pos: '50% 34%' },
  { title: 'Delivered to you', body: 'It arrives at your door. Delivery is calculated at checkout and free on larger orders.', img: '/img/step-deliver.webp', alt: 'A customer at home lifts a framed painting of Lahore out of its delivery box' }
];

export const BULK_STEPS = [
  { title: 'Tell us what you need', body: 'Pieces, quantity and when you need them. A rough idea is enough to start.' },
  { title: 'We plan it with the makers', body: 'We match your order to workshops that can make it well, and confirm timings and sample prices with you.' },
  { title: 'Every piece is checked', body: 'Large orders go through the same check, one piece at a time, before anything ships.' }
];

export const SELL_PERKS = [
  { title: 'Your name on every piece', body: 'Buyers see who made their piece and can visit your maker profile.' },
  { title: 'Pickup from your workshop', body: "We collect finished pieces in Lahore. You don't pack or ship anything." },
  { title: 'Paid after the check', body: 'Once a piece passes our check, your payment is released.' },
  { title: 'Help with photos and listings', body: 'Our team helps you photograph and describe your work before it goes live.' }
];

export const PRICE_FILTERS = [
  { id: 'any', label: 'Any price' },
  { id: 'lt5', label: 'Under Rs 5,000' },
  { id: '5to10', label: 'Rs 5,000 to 10,000' },
  { id: 'gt10', label: 'Over Rs 10,000' }
];

export const DEFAULT_FILTERS = { cat: 'all', makers: [], price: 'any', sort: 'featured' };

// ---- helpers ----
export const fmt = n => 'Rs ' + n.toLocaleString('en-PK');
export const productById = id => PRODUCTS.find(p => p.id === id);
export const makerById = id => MAKERS.find(m => m.id === id);
export const catLabel = id => (CATS.find(c => c.id === id) || {}).label || '';

// Shape a product for ProductCard.
export const toCard = p => ({ id: p.id, name: p.name, img: p.img, alt: p.alt, makerName: makerById(p.maker).name, priceLabel: fmt(p.price) });
