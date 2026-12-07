const imageAssets = import.meta.glob('./image/**/*.jpeg', { eager: true, query: '?url', import: 'default' });
const krishnaAssets = import.meta.glob('./image/krishna/*.jpeg', { eager: true, query: '?url', import: 'default' });

const kaushiPhoto = (file, caption, rotate) => ({
  file,
  caption,
  rotate,
  src: imageAssets['./image/KAUSHI PHOTOS/' + file],
});

const photos = [
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.10.jpeg', 'My favorite smile', '-2deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.11 (1).jpeg', 'A little moment of magic', '2deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.15.jpeg', 'The girl who makes life brighter', '-3deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.20 (1).jpeg', 'Pure happiness, captured', '3deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.21.jpeg', 'My forever favorite', '-2deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.28 (2).jpeg', 'A memory I keep close', '2deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.34 (2).jpeg', 'The sweetest soul', '-3deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.40 (1).jpeg', 'Our kind of beautiful', '2deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.39.41 (1).jpeg', 'Always worth celebrating', '-2deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.43.15.jpeg', 'My Battery Kaushika', '3deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.43.19 (2).jpeg', 'The purest person', '-1deg'),
  kaushiPhoto('WhatsApp Image 2026-12-07 at 20.43.21.jpeg', 'More memories to come', '2deg'),
];

export const birthday = {
  friendName: 'Kaushi',
  nickname: 'My Battery Kaushika',
  yourName: 'Roshini',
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
  photos,
  musicSrc: new URL('./song/WhatsApp Audio 2026-11-29 at 9.26.39 PM.aac', import.meta.url).href,
  surprise: 'May Krishna guide every step of your next adventure, Kaushi. Keep shining with that beautiful heart — the world is happier because you are in it.',
};
