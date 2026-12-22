/**
 * FREE PHOTOS (Unsplash licence: free to use, no permission needed).
 * Objects only, no people or faces, by choice.
 * To swap one: find a free photo on unsplash.com, copy the "photo-..." id
 * from its image address, and paste it here with the photo's page link.
 * Or replace `src` with your own file, e.g. '/images/gym.jpg'.
 */
export interface Photo { id: string; page: string; alt: string; what: string }

const u = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const photos = {
  gymHome:    { id: 'photo-1638536532686-d610adfc8e5c', page: 'a-couple-of-black-dumbs-sitting-on-top-of-each-other-H-qxKCedhcc', alt: 'Two pairs of hex dumbbells on a light floor', what: 'Home: the gym' },
  gymHero:    { id: 'photo-1775993699105-4d18bcac7e54', page: 'dumbbells-neatly-arranged-on-a-rack-in-a-gym-8MCy6GeU490', alt: 'Dumbbells lined up on a rack in a quiet gym', what: 'The gym' },
  obgyn:      { id: 'photo-1655313719493-16ebe4906441', page: 'stethoscope-on-blue-medical-background-g3PsF4_y7ZY', alt: 'A stethoscope resting on a plain background', what: 'Care: OB GYN' },
  nutrition:  { id: 'photo-1742281257707-0c7f7e5ca9c6', page: 'indian-thalis-with-rice-and-a-variety-of-dishes-adzbTddUg68', alt: 'Indian thalis with rice and small bowls of dal and vegetables', what: 'Care: nutritionist' },
  counselling:{ id: 'photo-1683533698971-dcc5e19cb0f1', page: 'a-plate-of-food-that-includes-bread-and-drinks-Aug2nVY2x4o', alt: 'Two glasses of chai on a tray, ready for a conversation', what: 'Care: counsellor' },
  physio:     { id: 'photo-1591291621164-2c6367723315', page: 'pink-dumbbell-on-pink-textile-erUC4fTtCuo', alt: 'A yoga block, light dumbbells and a folded mat', what: 'Care: physiotherapist' },
  doc1:       { id: 'photo-1763070282903-cbe9922ab7ab', page: 'a-modern-stethoscope-on-a-white-background-XBX9DepYQYQ', alt: 'A stethoscope on a white background', what: 'Experts: card 1' },
  doc2:       { id: 'photo-1777805865927-a6ee4c4eacb1', page: 'clipboard-with-stethoscope-on-a-brown-background-7n2suA0AmjY', alt: 'A clipboard and stethoscope', what: 'Experts: card 2' },
  doc3:       { id: 'photo-1641893720944-15c83082f2f5', page: 'a-pile-of-vegetables-sitting-on-top-of-a-table-lzyaeNQ9wU4', alt: 'Fresh vegetables and greens on a table', what: 'Experts: card 3' },
  chairs:     { id: 'photo-1531851243379-1524c00c0545', page: 'brown-wooden-armchairs-near-wall-fmKLeqFUXiY', alt: 'Empty wooden armchairs waiting to be pulled up', what: 'The Chair community' },
  chair:      { id: 'photo-1774294067819-91abcd349372', page: 'a-simple-wooden-chair-with-a-white-cushion-JSUUbTs_UZ0', alt: 'A single wooden chair with a cushion, waiting for you', what: 'Home: stories video' },
  mic:        { id: 'photo-1485579149621-3123dd979885', page: 'vintage-microphone-with-purple-background-OKLqGsCT8qs', alt: 'A vintage microphone', what: 'Video series' },
  door:       { id: 'photo-1629999400001-5e666f0754d9', page: 'brown-wooden-door-beside-green-plant-7qDI7bXNGNA', alt: 'A wooden front door with potted plants', what: 'Visit us' },
  evCircle:   { id: 'photo-1619581073186-5b4ae1b0caad', page: 'brown-clay-pots-on-brown-wooden-table-dXGl11H1Kbg', alt: 'Clay cups of chai on a wooden table', what: 'Events: circle' },
  evWalk:     { id: 'photo-1763274939611-70edf5bb356d', page: 'a-paved-pathway-lined-with-lush-green-trees-WdUAdTOwzSU', alt: 'A paved path lined with tall trees', what: 'Events: walk' },
  evTalk:     { id: 'photo-1585347110520-7a8a5c77af09', page: 'black-and-gray-microphone-with-stand-zoG585VYsV8', alt: 'A microphone on a stand', what: 'Events: talk' },
  evFamily:   { id: 'photo-1740759546813-6b58d44f5dce', page: 'a-dining-room-with-a-wooden-table-and-chairs-VTTBvQVtJos', alt: 'A set dining table with wooden chairs', what: 'Events: family' },
  evClass:    { id: 'photo-1763004871583-4183d64096b1', page: 'two-rolled-yoga-mats-stand-against-a-wall-YmaOkRjoBVc', alt: 'Two rolled exercise mats against a wall', what: 'Events: class' },
  evWorkshop: { id: 'photo-1646294567230-b56cb0cd1f5b', page: 'three-orange-cups-and-saucers-on-a-black-table-n29IYKshCg0', alt: 'Three cups and saucers on a table', what: 'Events: workshop' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
export const photoSrc = (k: PhotoKey, w = 1200) => u(photos[k].id, w);
export const photoAlt = (k: PhotoKey) => photos[k].alt;
export const photoPage = (k: PhotoKey) => `https://unsplash.com/photos/${photos[k].page}`;

export const servicePhoto: Record<string, PhotoKey> = { obgyn: 'obgyn', nutrition: 'nutrition', counselling: 'counselling', physio: 'physio' };
export const eventPhoto: Record<string, PhotoKey> = { Circle: 'evCircle', Walk: 'evWalk', Talk: 'evTalk', Family: 'evFamily', Class: 'evClass', Workshop: 'evWorkshop' };
export const doctorPhoto: PhotoKey[] = ['doc1', 'doc2', 'doc3'];
