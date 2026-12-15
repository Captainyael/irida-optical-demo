// Demo product catalog for the Frames page.
// One list of plain objects, so it can move into a database, an admin page and a cart later.
// DEMO DATA: names, descriptions, prices, sizes and stock are made up to show how a real shop page
// could look. They are NOT Irida Optical's products or prices. Photos: free stock (see CREDITS.md).
//
// Fields:
//   id         unique, also used in links (gallery.html#id)
//   sku        stock code, for the future admin and cart
//   price      in PHP, whole pesos
//   stock      'in' (In stock) or 'low' (Few left)
//   tag        'Bestseller', 'New' or ''
//   cat        filter groups: classic, bold, colorful, clip
//   size       lens width, bridge, temple length, in mm
//   suits      face shapes this frame usually flatters
(function () {
  window.IRIDA_PRODUCTS = [
    {
      id: 'round-black', sku: 'IR-DEMO-001', name: 'Luna Round',
      desc: 'A soft round frame for every day. Light on the nose, easy with any outfit.',
      shape: 'Round', material: 'Acetate', cat: ['classic'],
      colors: [{ name: 'Black fade', hex: '#2b2b2b' }, { name: 'Tortoise', hex: '#7a4a24' }],
      size: { lens: 49, bridge: 21, temple: 145 }, suits: ['Square', 'Heart'],
      price: 1299, stock: 'in', tag: 'Bestseller',
      img: 'img/round-black.webp', w: 900, h: 600, alt: 'Round black acetate glasses on a white table'
    },
    {
      id: 'browline-tortoise', sku: 'IR-DEMO-002', name: 'Sierra Browline',
      desc: 'A bold top line with a thin metal rim below. Looks sharp at work.',
      shape: 'Browline', material: 'Acetate and metal', cat: ['classic'],
      colors: [{ name: 'Tortoise and gold', hex: '#6e4320' }],
      size: { lens: 51, bridge: 19, temple: 145 }, suits: ['Oval', 'Round'],
      price: 1599, stock: 'in', tag: '',
      img: 'img/browline-tortoise.webp', w: 900, h: 600, alt: 'Tortoiseshell browline glasses resting on a white book'
    },
    {
      id: 'clear-crystal', sku: 'IR-DEMO-003', name: 'Aira Clear',
      desc: 'A see-through frame that goes with anything and never looks heavy.',
      shape: 'Rectangle', material: 'Acetate', cat: ['classic'],
      colors: [{ name: 'Crystal', hex: '#e9eef0' }, { name: 'Smoke', hex: '#9aa3a6' }],
      size: { lens: 50, bridge: 18, temple: 140 }, suits: ['Round', 'Oval'],
      price: 1199, stock: 'in', tag: 'New',
      img: 'img/clear-crystal.webp', w: 900, h: 1125, alt: 'Clear crystal glasses frame on a white surface'
    },
    {
      id: 'round-navy', sku: 'IR-DEMO-004', name: 'Paco Panto',
      desc: 'Slightly rounded with a flat top. A quiet classic that fits most faces.',
      shape: 'Panto', material: 'Acetate', cat: ['classic'],
      colors: [{ name: 'Black', hex: '#1d1d1b' }, { name: 'Navy', hex: '#233150' }],
      size: { lens: 48, bridge: 20, temple: 145 }, suits: ['Square', 'Oval', 'Heart'],
      price: 1099, stock: 'low', tag: '',
      img: 'img/round-navy.webp', w: 900, h: 705, alt: 'Black panto glasses on a blue background'
    },
    {
      id: 'aviator-rosegold', sku: 'IR-DEMO-005', name: 'Rio Aviator',
      desc: 'A thin metal aviator with a soft lilac tint. Can take your prescription.',
      shape: 'Aviator', material: 'Stainless steel', cat: ['classic'],
      colors: [{ name: 'Rose gold', hex: '#c99a86' }, { name: 'Gold', hex: '#b58f3c' }],
      size: { lens: 55, bridge: 16, temple: 140 }, suits: ['Heart', 'Oval', 'Square'],
      price: 1799, stock: 'in', tag: '',
      img: 'img/aviator-rosegold.webp', w: 900, h: 1125, alt: 'Rose gold aviator glasses with lilac lenses on a white surface'
    },
    {
      id: 'square-tortoise', sku: 'IR-DEMO-006', name: 'Dante Square',
      desc: 'Thick acetate that fades from black to tortoise. Made to be noticed.',
      shape: 'Square', material: 'Thick acetate', cat: ['bold'],
      colors: [{ name: 'Black to tortoise', hex: '#4a2c16' }],
      size: { lens: 52, bridge: 18, temple: 145 }, suits: ['Round', 'Oval'],
      price: 1699, stock: 'in', tag: '',
      img: 'img/square-tortoise.webp', w: 900, h: 900, alt: 'Thick square glasses fading from black to tortoise, in window light'
    },
    {
      id: 'cateye-red', sku: 'IR-DEMO-007', name: 'Mira Cat-eye',
      desc: 'Lifted outer corners in a bright red. A small frame with a big mood.',
      shape: 'Cat-eye', material: 'Acetate', cat: ['bold', 'colorful'],
      colors: [{ name: 'Red', hex: '#b3262e' }, { name: 'Black', hex: '#1d1d1b' }],
      size: { lens: 51, bridge: 17, temple: 140 }, suits: ['Round', 'Square', 'Heart'],
      price: 1399, stock: 'low', tag: 'Bestseller',
      img: 'img/cateye-red.webp', w: 900, h: 900, alt: 'Red cat-eye glasses on a white block beside flowers'
    },
    {
      id: 'octagon-black', sku: 'IR-DEMO-008', name: 'Otto Octagon',
      desc: 'An eight-sided thin frame with gold temples. Clean, a little unusual.',
      shape: 'Octagon', material: 'Metal', cat: ['bold'],
      colors: [{ name: 'Black and gold', hex: '#262420' }],
      size: { lens: 50, bridge: 21, temple: 145 }, suits: ['Oval', 'Square'],
      price: 1499, stock: 'in', tag: '',
      img: 'img/octagon-black.webp', w: 900, h: 900, alt: 'Black octagon glasses with gold temples on a grey surface'
    },
    {
      id: 'geometric-colors', sku: 'IR-DEMO-009', name: 'Gemma Geometric',
      desc: 'Six-sided frames in three bright colors. Pick the one that feels like you.',
      shape: 'Hexagon', material: 'Acetate', cat: ['bold', 'colorful'],
      colors: [{ name: 'Wine', hex: '#7d2a33' }, { name: 'Lilac', hex: '#b8a6d6' }, { name: 'Peach', hex: '#efb595' }],
      size: { lens: 49, bridge: 20, temple: 140 }, suits: ['Oval', 'Heart'],
      price: 1299, stock: 'in', tag: '',
      img: 'img/geometric-colors.webp', w: 900, h: 900, alt: 'Three geometric glasses frames in wine, lilac and peach on stone shapes'
    },
    {
      id: 'colorful-light', sku: 'IR-DEMO-010', name: 'Pia Light',
      desc: 'Thin, flexible frames in soft colors. Our lightest pair, good for students.',
      shape: 'Round', material: 'TR90 (flexible)', cat: ['colorful'],
      colors: [{ name: 'Pink', hex: '#d6919a' }, { name: 'Sky', hex: '#8fb3d9' }, { name: 'Mint', hex: '#9cc9b0' }, { name: 'Sand', hex: '#d8c3a0' }],
      size: { lens: 50, bridge: 18, temple: 140 }, suits: ['Square', 'Oval'],
      price: 899, stock: 'in', tag: '',
      img: 'img/colorful-light.webp', w: 900, h: 601, alt: 'Several glasses in soft colors spread on a white table'
    },
    {
      id: 'clipon-cateye', sku: 'IR-DEMO-011', name: 'Nina Clip-on',
      desc: 'A cat-eye frame with a grey sun lens that clips on top. Two looks in one.',
      shape: 'Cat-eye', material: 'Acetate, polarized clip-on', cat: ['clip'],
      colors: [{ name: 'Black, grey lens', hex: '#1d1d1b' }],
      size: { lens: 50, bridge: 18, temple: 140 }, suits: ['Round', 'Square'],
      price: 1899, stock: 'low', tag: '',
      img: 'img/clipon-cateye.webp', w: 900, h: 1125, alt: 'Black cat-eye glasses with a grey clip-on sun lens'
    },
    {
      id: 'clipon-magnetic-set', sku: 'IR-DEMO-012', name: 'Kai Magnetic Set',
      desc: 'One frame and five magnetic sun lenses. Snap a color on, snap it off.',
      shape: 'Rectangle', material: 'TR90, 5 magnetic clip-ons', cat: ['clip'],
      colors: [{ name: 'Black', hex: '#1d1d1b' }],
      size: { lens: 51, bridge: 18, temple: 145 }, suits: ['Round', 'Oval', 'Heart'],
      price: 2499, stock: 'in', tag: 'New',
      img: 'img/clipon-magnetic-set.webp', w: 900, h: 508, alt: 'A glasses frame with five magnetic clip-on sun lenses in different colors'
    }
  ];
})();
