
export const PASSCODE = "1712";

// Unlock at midnight in India, regardless of the visitor's timezone.
export const BIRTHDAY_UNLOCK_AT = "2026-12-17T00:00:00+05:30";

// Beautiful Memories - Personal Photos

const photoPath =
  `${import.meta.env.BASE_URL}photos/memories/`;

export const photos = [
  {
    src: `${photoPath}memory-1.jpg`,
    caption: "A little sunshine",
  },
  {
    src: `${photoPath}memory-2.jpg`,
    caption: "Beautiful little moments",
  },
  {
    src: `${photoPath}memory-3.jpg`,
    caption: "Reasons to smile",
  },
  {
    src: `${photoPath}memory-4.jpg`,
    caption: "A day to remember",
  },
  {
    src: `${photoPath}memory-5.jpg`,
    caption: "Keep blooming",
  },
];

// Birthday Letter

export const letter = `Happy Birthday, Little Star! 🌟
May your days be filled with joy,
peace, good health and happiness.
May all your dreams come true. ✨
Always believe in yourself,
take care and keep smiling. 😊
You deserve all the good things.
Have a wonderful birthday, Merlin! 💙`;
