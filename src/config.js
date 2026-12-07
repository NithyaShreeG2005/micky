const photoAssets = import.meta.glob('./image/KAUSHI PHOTOS/*.jpeg', { eager: true, query: '?url', import: 'default' });
const videoAssets = import.meta.glob('./image/KAUSHI PHOTOS/*.mp4', { eager: true, query: '?url', import: 'default' });
const krishnaAssets = import.meta.glob('./image/krishna/*.jpeg', { eager: true, query: '?url', import: 'default' });

const captions = [
  'My favorite smile', 'A little moment of magic', 'The girl who makes life brighter',
  'Pure happiness, captured', 'My forever favorite', 'A memory I keep close',
  'The sweetest soul', 'Our kind of beautiful', 'Always worth celebrating',
  'My Battery Kaushika', 'The purest person', 'More memories to come',
];

const photos = Object.entries(photoAssets).sort(([a], [b]) => a.localeCompare(b)).map(([path, src], index) => ({
  kind: 'photo',
  file: path.split('/').pop(),
  src,
  caption: captions[index % captions.length],
  rotate: `${[-2, 2, -1, 3, -3, 1][index % 6]}deg`,
}));

const videos = Object.entries(videoAssets).sort(([a], [b]) => a.localeCompare(b)).map(([path, src], index) => ({
  kind: 'video',
  file: path.split('/').pop(),
  src,
  caption: `A moving memory ${index + 1}`,
}));

export const birthday = {
  friendName: 'Kaushi',
  nickname: 'My Battery Kaushika',
  yourName: 'Nithya Shree',
  intro: 'A birthday blessing for my Battery Kaushika',
  krishnaSrc: krishnaAssets['./image/krishna/WhatsApp Image 2026-12-07 at 22.08.33.jpeg'],
  birthdayMessage: 'May Lord Krishna fill your life with peace, love, laughter, success, and all the happiness your pure heart deserves.',
  letter: `Happiest birthday to the girl I have grown up with 🥳🤍

B Kaushika ❌
My Battery Kaushika ✅

Let everything in your life give you so much happiness and success, Kaushi. You are the purest person who has ever happened to me, and the most special person in my life. You have been there for me through my toughest moments and my happiest ones, and I will always be grateful for that.

Thank you for being there for me, Kaushi 🤍🫂. Thank you for every laugh, every little memory, every honest conversation, and for making even ordinary days feel special. Growing up with you has been one of the most beautiful gifts life has given me.

On your special day, I pray that Lord Krishna blesses you with endless happiness, good health, success, beautiful opportunities, and the strength to achieve every dream in your heart. May your smile always stay bright, and may your life be filled with people and moments that love you as much as you deserve.

Once again, happiest happiest birthday and இனிய பிறந்தநாள் வாழ்த்துக்கள், Kaushi ❤️🥳✨

Stay exactly the way you are — kind, strong, pure, and wonderfully you. I love you so much, my Battery Kaushika. Here is to many more birthdays, memories, adventures, and years of growing up together 🫂🤍`,
  photos: [...photos, ...videos],
  photoCount: photos.length,
  videoCount: videos.length,
  musicSrc: new URL('./song/WhatsApp Audio 2026-11-29 at 9.26.39 PM.aac', import.meta.url).href,
  surprise: 'May Krishna guide every step of your next adventure, Kaushi. Keep shining with that beautiful heart — the world is happier because you are in it.',
};
