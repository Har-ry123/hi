// This file reads the text configuration and provides it to the app

export const textConfig = {
  greeting: {
    name: "Huii, KuchuPuchu",
    message: "A Gift For You"
  },

  letter: {
    title: "Read My Letter",
    subtitle: "Click to see your special letter",
    recipient: "To My KuchuPuchu",
    paragraphs: [
      "Happy Valentine’s Day to the most amazing person in my life. You make every day brighter with your love, care, and the little things that mean more than words can say. I’m so grateful to have you by my side, and I want you to know how deeply you’re loved and cherished—today and always. ❤️",
      "💕,",
      "On this special day, I want to remind you of how much you mean to me. You are my heart’s greatest treasure, and I promise to always cherish and adore you. Here’s to us and the wonderful adventure that lies ahead. Happy Valentine’s Day, my love! 🌹"
    ],
    signature: "Yours sincerely,\nMadam Ji(MANSI)"
  },

  gallery: {
    title: "Some Special Moments",
    subtitle: "Swipe to see more ✨",
    photos: [
      { src: "./images/pic1.gif", caption: "Thanks for making me smile 💕" },
      { src: "./images/pic2.gif", caption: "I’m so lucky to have you by my side 😊" },
      { src: "./images/pic3.jpg", caption: "the most amazing person in my life ✨" }
    ],
    scrollIndicators: 3, // number of dots
    dividerIcon: "📷"
  },

  game: {
    title: "Play a Game!",
    subtitle: "Catch some hearts to unlock a special message",
    completionMessage: "You've completed the game! ✨ But you can play again if you want!",
    winMessage: "You caught my heart! Just like how you've captured my real heart forever..."
  },

  ui: {
    envelopeHint: "Click to open",
    envelopePreview: "💌 A letter for you..."
  },


};
