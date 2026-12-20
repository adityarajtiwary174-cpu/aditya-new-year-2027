export const CONFIG = {
  // ========================================================
  // DEMO / REAL CLIENT TOGGLE
  // true  => Quiz questions ke neeche Demo Hint brackets mein dikhega
  // false => Saare Demo Hints completely hide ho jayenge (Real Order Mode)
  // ========================================================
  isDemo: false,

  // Optional custom MP3/audio link (khali chhodne par built-in Web Audio New Year Music-Box chalega)
  customMusicUrl: '',

  // ========================================================
  // STAGE 1: ROYAL WELCOME PAGE
  // ========================================================
  welcome: {
    goldLine: 'Hello👋 mere kuchhu puchhu, Aditya🤗😙.',
    blackLine:
      'Ye mini surprise website sirf tumhare liye 🫵, niche wale button par click karke apna surprise dekho 👇👇',
    buttonText: 'अपना सरप्राइज देखो ✨',
  },

  // ========================================================
  // STAGE 2: 3-QUESTION INTERACTIVE ROYAL QUIZ
  // ========================================================
  quiz: {
    ribbonHeading: 'सरप्राइज देखने से पहले हमारे इन 3 सवालों का जवाब दो ✨',
    wrongFeedback:
      'अरे नहीं! तुमने जो जवाब चुना है वो गलत है 😅 अब दूसरी बार कोशिश करो!',
    correctFeedback: 'बिल्कुल सही जवाब! 😍✨',
    questions: [
      {
        question: 'Ham sabse phle kaha mile the?',
        options: ['School', 'Iskon', 'Park', 'Online website pe'],
        correctIndex: 0,
        demoHint:
          'Demo Hint: 2025 — रियल ऑर्डर में कोई हिंट नहीं होगा, उन्हें खुद सॉल्व करना होगा',
      },
      {
        question: 'Mai tumse pahli bar kya pahankar milne aayi thi?',
        options: ['Suit', 'Short Kurti', 'Jeans Top', 'School Dress'],
        correctIndex: 3,
        demoHint: 'Demo Hint: Goggles — सिर्फ़ डेमो लिंक में',
      },
      {
        question: 'Hum dono sabse pahli bar sath me kya khaye the?',
        options: ['Pani puri', 'Chocolates', 'Momos', 'Sweets'],
        correctIndex: 1,
        demoHint: 'Demo Hint: School me — सिर्फ़ डेमो लिंक में',
      },
    ],
  },

  // ========================================================
  // STAGE 4 & 5: 2026 CASTLE & GOLDEN STONE-ARCH DOOR
  // ========================================================
  castle2026: {
    catCaption: 'Follow Me! चलो 2026 की प्यारी यादों के महल में चलते हैं 🐾✨',
  },
  door2026: {
    nameplate: 'Hamara 2026 ka Golden Memories',
    instruction: 'इस 2026 गोल्डन मेमोरीज के दरवाज़े पर क्लिक करके इसे खोलो ✨',
  },

  // ========================================================
  // STAGE 6: 3D VINTAGE BROWN DIARY & 6 GOLDEN MEMORIES
  // Photos path: public/photos/1.jpg ... 6.jpg
  // ========================================================
  diary: {
    coverTitle: 'Our 2026 Diary',
    coverSubtitle: 'Tap on the diary to see our Golden Memories 📖✨',
    leftPageYear: '2026',
    leftPageQuote:
      'Har ek pal jo humne saath bitaya, wo meri zindagi ka sabse khoobsurat hissa ban gaya ✨',
    rightPagePrompt: 'Es page par tap karke hamari golden memories dekhiye ✨',
    nextButtonText: 'See Next Memory ✨',
    finalButtonText: 'Close Diary & Go to 2027 ✨',
    memories: [
      {
        photo: '/photos/1.jpg',
        title: 'Hamari dusri pyari mulakat',
        caption:
          'Ye photo📸 us pal ka hai jab mai tumse dusri bar tumhare ghar ke bagal wale park me milne aayi thi 🥰',
      },
      {
        photo: '/photos/2.jpg',
        title: 'Tumhari ye dono cute si aankhe👁️😍',
        caption:
          'Aaye haaye! Aapki ye dono nasili aankhe kahi mujjhe mar na dale🤭, waise ye photo tumne mujhhe khud bheja tha💛',
      },
      {
        photo: '/photos/3.jpg',
        title: 'Tumahari diwali ke time ki photo🎇',
        caption:
          'Ye photo diwali time ka hai or ye photo mujhhe bahut jyada pasand hai😘',
      },
      {
        photo: '/photos/4.jpg',
        title: 'Chatting ke time ki photo',
        caption:
          'Ye photo tum mujhhse baat karte karte insta par hi bheje the',
      },
      {
        photo: '/photos/5.jpg',
        title: 'Tumhara cute sa photo☺️',
        caption:
          'Es photo me bhi tum bahut achhe lag rhe ho 🤗',
      },
      {
        photo: '/photos/6.jpg',
        title: 'Ye Snap wala photo me bhi tum bahut cute lag rhe ho meri jaan😘',
        caption:
          '2026 ki in sabhi sunehri yaadon ko dil mein samet kar, ab chalo milkar 2027 ko aur bhi zyada magical banate hain 👑💛',
      },
    ],
  },

  // ========================================================
  // STAGE 7: CASTLE OF 2027 & GOLDEN DOOR
  // ========================================================
  castle2027: {
    topHeading: 'Welcome to the Castle of 2027',
    doorNameplate: 'Welcome to 2027',
    doorButton: 'Open the Door of 2027 ✨',
  },

  // ========================================================
  // STAGE 8: ROYAL RED-RIBBON ENVELOPE MESSAGE
  // ========================================================
  envelope: {
    ribbonTitle: 'Royal 2027 Blessing 💌',
    paragraph1:
      'A very very very happiest new year🎉✨🎆 to you my prince🤴 Aditya😊.',
    paragraph2:
      'Mahadev ji🔱 kare ki tumhara 2027 ,2026 se bhi jyada khubsurat aur khushiyon se bhara hua☺️ ho aur tum apne life me wo sare achievments🏆 achieve karo jo tum achieve karna chahte aur bhagwaan kare ki hum dono ka ye pyar wala cute sa🥰safar💏💞 yuhi hamare bhudhapa aane tak chalta rhe🤭. Love you meri jaan😘🫶💞.',
    authorLine: 'AUTHOR😎 :- Your cute si jaan, Aditi🤗.',
    autoCloseSeconds: 12,
    nextButtonText: 'आगे बढ़ें ✨',
  },

  // ========================================================
  // STAGE 9 & 10: 2027 HERO & CAKE CUTTING
  // ========================================================
  hero2027: {
    buttonText: '2027 न्यू ईयर का केक इस बटन पर टैप करके इस केक को काटो 🎂✨',
  },
  cake: {
    cutButtonText: 'केक काटो 🔪🎂',
    celebrationText: 'Happy New Year 2027! 🥂🎉✨',
  },

  // ========================================================
  // STAGE 11 & 12: 3D GREETING CARD & 6 ROMANTIC SHAYARIS
  // ========================================================
  greetingCard: {
    coverTitle: 'Happy New Year 2027',
    coverPrompt: 'यहाँ टैप करके अपने ग्रीटिंग कार्ड को खोलिए 💌',
    page1Line1: 'A very happiest New Year to you again my jaan ☺️',
    page1Line2:
      'Ab niche wale button pe tap karke maine jo pyari pyari shayari tumhare liye bahut pyar se likhi hai use padho.',
    page1Button: 'यहाँ पर टैप करके मेरी शायरी पढ़ो। ❤️',
    nextShayariButton: 'अगली शायरी पढ़ो। ✨',
    replayButton: 'सरप्राइज फिर से देखो। 🔄',
    shayaris: [
      'लोग नए साल में माँगते होंगे दौलत और शोहरत,\nमैंने तो 2027 की हर दुआ में सिर्फ़ तुम्हारा साथ माँगा है।\nतुम मिल गए तो लगा जैसे पूरी कायनात मिल गई,\nतुम्हारे आने के बाद ही मैंने असली सुकून पाया है। ✨❤️',
      'तुम्हारी एक हँसी पर मेरी सारी उदासी मिट जाती है,\nतुम्हें सामने देखूँ तो जैसे ज़िंदगी फिर से खिल जाती है।\nसिर्फ़ 2027 ही नहीं, मेरी हर उम्र तुम्हारे नाम है जान,\nतुम्हारे सीने से लगकर मुझे मेरी पूरी जन्नत मिल जाती है। 🌹✨',
      '2026 की सबसे प्यारी बात बस इतनी थी कि तुम मेरे थे,\nऔर 2027 का सबसे बड़ा ख़्वाब ये है कि तुम हमेशा मेरे रहो।\nवक़्त बदलता रहेगा, तारीख़ें और साल भी बदलते रहेंगे,\nबस हर बदलते साल में तुम यूं ही मेरा हाथ थामे रहो। 💫❤️',
      'हज़ारों चेहरे देखे इस दुनिया में, पर दिल तुम पर आकर ठहर गया,\nतुम्हारे प्यार के रंग में मेरा हर दिन और भी निखर गया।\nतुम सिर्फ़ मेरा प्यार नहीं, मेरा गुरूर और मेरा सुकून हो,\nतुम्हें पाकर तो सच में मेरा पूरा नसीब ही सँवर गया। 👑💛',
      'थोड़ा सा लड़ेंगे, थोड़ा सा सताएँगे, फिर प्यार से मनाएँगे,\nहम दोनों मिलकर 2027 को अपनी ज़िंदगी का सबसे हसीन साल बनाएँगे।\nकितनी भी मुश्किलें आएँ या वक़्त चाहे जैसा भी हो,\nमेरा वादा है जान, हम हर पल एक-दूसरे का हाथ थामकर मुस्कुराएँगे। 🤗💛',
      'तुम्हारी हर सुबह खुशियों से खिले, हर शाम सुकून से ढले,\n2027 में तुम्हें वो हर कामयाबी और हर ख़ुशी मिले।\nहैप्पी न्यू ईयर 2027 मेरी जान, मेरे सबसे प्यारे हमसफ़र,\nदुआ है कि हमारी मोहब्बत की ये कहानी यूं ही उम्र भर साथ चले। 🎉❤️✨',
    ],
  },
};
