(() => {
  const translations = {
    en: {
      skip:"Skip to content",navHome:"Home",navAbout:"About",navFilms:"Films",navMusic:"Music",navCreative:"Creative",navContact:"Contact",
      aboutKicker:"THE HOUSE",aboutTitle:"Ideas become<br>experiences.",aboutText:"RED SCORPION is an independent creative production house bringing together storytelling, original music and visual imagination. We build memorable worlds with a distinctly cinematic spirit.",aboutNote:"One vision. Many ways to tell a story.",
      filmsKicker:"RED SCORPION FILMS",filmEyebrow:"FEATURE FILM • IN PRODUCTION",filmArtworkAlt:"Atmospheric artwork for The Ghost of Fourteen Lamps",filmArtEyebrow:"AN ORIGINAL FEATURE FILM",filmTitlePoster:"THE GHOST<br>OF FOURTEEN LAMPS",filmArtTagline:"THE LEGEND RETURNS",filmTitle:"THE GHOST OF<br><em>FOURTEEN LAMPS</em>",filmCredit:"REDSCORPION PRODUCTION HOUSE PRESENT",filmDescription:"A mysterious palace. Fourteen lamps. A love story caught between the living and the unseen. An atmospheric Hindi feature blending horror, romance, comedy, mystery, science fiction and suspense.",genreHorror:"HORROR",genreRomance:"ROMANCE",genreMystery:"MYSTERY",genreSuspense:"SUSPENSE",filmStatus:"Currently in production",teaserHeading:"OFFICIAL FILM TEASER",teaserTitle:"The Ghost of Fourteen Lamps — Official Teaser",
      musicKicker:"RED SCORPION MUSIC",musicEyebrow:"ORIGINAL MUSIC • OUT NOW",musicHeading:"Every song<br>has a story.",musicDescription:"Listen to original releases from RED SCORPION MUSIC. Choose a track and watch the official music video on YouTube.",watchVideo:"WATCH MUSIC VIDEO",visitMusicChannel:"VISIT RED SCORPION MUSIC CHANNEL",
      creativeKicker:"THE CREATIVE SPACE",creativeTitle:"Beyond the<br>frame.",creativeText:"Exploring new visual languages through imagination, technology and the art of making.",visualWorlds:"Visual storytelling",visualText:"Atmosphere, worlds and cinematic imagery.",motion:"Motion & video",motionText:"Short-form films, music visuals and experiments.",concept:"Creative concepts",conceptText:"Ideas shaped into distinctive experiences.",
      contactEyebrow:"HAVE A STORY TO TELL?",contactTitle:"Let's create<br>something unforgettable.",contactNote:"For collaborations, music and film enquiries.",footerLine:"Independent stories. Lasting impressions.",socialMusic:"YouTube Music",socialOfficial:"YouTube Official",socialWhatsApp:"WhatsApp Channel",rights:"ALL RIGHTS RESERVED."
    },
    bn: {
      skip:"মূল বিষয়ে যান",navHome:"হোম",navAbout:"আমাদের কথা",navFilms:"চলচ্চিত্র",navMusic:"সংগীত",navCreative:"সৃজনশীল কাজ",navContact:"যোগাযোগ",
      aboutKicker:"আমাদের পরিচয়",aboutTitle:"ভাবনা থেকে তৈরি হয়<br>অনুভব।",aboutText:"RED SCORPION একটি স্বাধীন ক্রিয়েটিভ প্রোডাকশন হাউস। গল্প বলা, মৌলিক সংগীত এবং ভিজ্যুয়াল কল্পনাকে একসঙ্গে নিয়ে আমরা সিনেম্যাটিক আবহে স্মরণীয় জগৎ তৈরি করি।",aboutNote:"একটি ভাবনা। গল্প বলার অনেক পথ।",
      filmsKicker:"RED SCORPION FILMS",filmEyebrow:"ফিচার ফিল্ম • নির্মাণাধীন",filmArtworkAlt:"চৌদ্দ দীওঁ কে ভূত চলচ্চিত্রের আবহময় পোস্টার",filmArtEyebrow:"একটি মৌলিক পূর্ণদৈর্ঘ্য চলচ্চিত্র",filmTitlePoster:"চৌদ্দ দীওঁ<br>কে ভূত",filmArtTagline:"ফিরে আসছে সেই কিংবদন্তি",filmTitle:"চৌদ্দ দীওঁ<br><em>কে ভূত</em>",filmCredit:"REDSCORPION PRODUCTION HOUSE PRESENT",filmDescription:"এক রহস্যময় রাজপ্রাসাদ। চৌদ্দটি প্রদীপ। জীবিত ও অদৃশ্য জগতের মাঝখানে আটকে পড়া এক প্রেমের গল্প। হরর, রোমান্স, কমেডি, রহস্য, সায়েন্স ফিকশন ও সাসপেন্সের মিশেলে একটি হিন্দি চলচ্চিত্র।",genreHorror:"ভৌতিক",genreRomance:"রোমান্স",genreMystery:"রহস্য",genreSuspense:"সাসপেন্স",filmStatus:"বর্তমানে নির্মাণাধীন",teaserHeading:"অফিসিয়াল ফিল্ম টিজার",teaserTitle:"চৌদ্দ দীওঁ কে ভূত — অফিসিয়াল টিজার",
      musicKicker:"RED SCORPION MUSIC",musicEyebrow:"মৌলিক সংগীত • প্রকাশিত",musicHeading:"প্রতিটি গানের<br>আছে গল্প।",musicDescription:"RED SCORPION MUSIC-এর মৌলিক গান শুনুন। পছন্দের গানটি বেছে YouTube-এ অফিসিয়াল মিউজিক ভিডিও দেখুন।",watchVideo:"মিউজিক ভিডিও দেখুন",visitMusicChannel:"RED SCORPION MUSIC চ্যানেল দেখুন",
      creativeKicker:"সৃজনশীল পরিসর",creativeTitle:"ফ্রেমের<br>বাইরেও।",creativeText:"কল্পনা, প্রযুক্তি এবং নির্মাণশিল্পের মাধ্যমে নতুন ভিজ্যুয়াল ভাষার অনুসন্ধান।",visualWorlds:"ভিজ্যুয়াল গল্প বলা",visualText:"আবহ, জগৎ এবং সিনেম্যাটিক দৃশ্যকল্প।",motion:"মোশন ও ভিডিও",motionText:"স্বল্পদৈর্ঘ্য চলচ্চিত্র, মিউজিক ভিজ্যুয়াল ও পরীক্ষা-নিরীক্ষা।",concept:"সৃজনশীল ভাবনা",conceptText:"ভাবনাকে স্বতন্ত্র অভিজ্ঞতায় রূপ দেওয়া।",
      contactEyebrow:"আপনার কি কোনো গল্প আছে?",contactTitle:"চলুন তৈরি করি<br>অসাধারণ কিছু।",contactNote:"সহযোগিতা, সংগীত ও চলচ্চিত্র সংক্রান্ত যোগাযোগের জন্য।",footerLine:"স্বাধীন গল্প। দীর্ঘস্থায়ী ছাপ।",socialMusic:"YouTube Music",socialOfficial:"YouTube Official",socialWhatsApp:"WhatsApp Channel",rights:"সর্বস্বত্ব সংরক্ষিত।"
    },
    hi: {
      skip:"मुख्य सामग्री पर जाएँ",navHome:"होम",navAbout:"परिचय",navFilms:"फ़िल्में",navMusic:"संगीत",navCreative:"रचनात्मक कार्य",navContact:"संपर्क",
      aboutKicker:"हमारा परिचय",aboutTitle:"विचार बनते हैं<br>अनुभव।",aboutText:"RED SCORPION एक स्वतंत्र क्रिएटिव प्रोडक्शन हाउस है, जहाँ कहानी, मौलिक संगीत और दृश्य कल्पना एक साथ आते हैं। हम विशिष्ट सिनेमाई अंदाज़ में यादगार दुनिया रचते हैं।",aboutNote:"एक दृष्टि। कहानी कहने के अनेक रास्ते।",
      filmsKicker:"RED SCORPION FILMS",filmEyebrow:"फ़ीचर फ़िल्म • निर्माणाधीन",filmArtworkAlt:"चौदह दीयों के भूत फ़िल्म का सिनेमाई पोस्टर",filmArtEyebrow:"एक मौलिक फ़ीचर फ़िल्म",filmTitlePoster:"चौदह<br>दीयों के भूत",filmArtTagline:"किंवदंती की वापसी",filmTitle:"चौदह दीयों<br><em>के भूत</em>",filmCredit:"REDSCORPION PRODUCTION HOUSE PRESENT",filmDescription:"एक रहस्यमयी महल। चौदह दीपक। जीवित और अदृश्य दुनिया के बीच उलझी एक प्रेम कहानी। हॉरर, रोमांस, कॉमेडी, रहस्य, साइंस फ़िक्शन और सस्पेंस से बनी एक हिंदी फ़ीचर फ़िल्म।",genreHorror:"हॉरर",genreRomance:"रोमांस",genreMystery:"रहस्य",genreSuspense:"सस्पेंस",filmStatus:"वर्तमान में निर्माणाधीन",teaserHeading:"आधिकारिक फ़िल्म टीज़र",teaserTitle:"चौदह दीयों के भूत — आधिकारिक टीज़र",
      musicKicker:"RED SCORPION MUSIC",musicEyebrow:"मौलिक संगीत • रिलीज़ हो चुका",musicHeading:"हर गीत की<br>एक कहानी है।",musicDescription:"RED SCORPION MUSIC के मौलिक गीत सुनें। कोई ट्रैक चुनें और YouTube पर उसका आधिकारिक म्यूज़िक वीडियो देखें।",watchVideo:"म्यूज़िक वीडियो देखें",visitMusicChannel:"RED SCORPION MUSIC चैनल देखें",
      creativeKicker:"रचनात्मक दुनिया",creativeTitle:"फ्रेम के<br>पार।",creativeText:"कल्पना, तकनीक और निर्माण-कला के ज़रिए नई दृश्य भाषाओं की खोज।",visualWorlds:"दृश्य कहानी",visualText:"माहौल, दुनिया और सिनेमाई चित्र।",motion:"मोशन और वीडियो",motionText:"लघु फ़िल्में, संगीत वीडियो और नए प्रयोग।",concept:"रचनात्मक विचार",conceptText:"विचारों को विशिष्ट अनुभवों में ढालना।",
      contactEyebrow:"क्या आपके पास कोई कहानी है?",contactTitle:"आइए कुछ<br>यादगार बनाएँ।",contactNote:"सहयोग, संगीत और फ़िल्म संबंधी पूछताछ के लिए।",footerLine:"स्वतंत्र कहानियाँ। स्थायी प्रभाव।",socialMusic:"YouTube Music",socialOfficial:"YouTube Official",socialWhatsApp:"WhatsApp चैनल",rights:"सर्वाधिकार सुरक्षित।"
    }
  };

  const languageNames = { en:"বাংলা", bn:"हिन्दी", hi:"English" };
  const toggle = document.getElementById("languageToggle");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  let language = "en";

  function applyLanguage(next) {
    language = translations[next] ? next : "en";
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translations[language][element.dataset.i18n];
      if (typeof value === "string") element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const value = translations[language][element.dataset.i18nAriaLabel];
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      const value = translations[language][element.dataset.i18nTitle];
      if (typeof value === "string") element.setAttribute("title", value);
    });
    if (toggle) {
      toggle.textContent = languageNames[language];
      toggle.setAttribute("aria-label", language === "en" ? "Switch to Bengali" : language === "bn" ? "हिन्दी भाषा में बदलें" : "Switch to English");
    }
    try { localStorage.setItem("redScorpionLanguage", language); } catch (_) {}
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = language === "en" ? "bn" : language === "bn" ? "hi" : "en";
      applyLanguage(next);
    });
  }
  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  try {
    const saved = localStorage.getItem("redScorpionLanguage");
    if (saved && translations[saved]) language = saved;
  } catch (_) {}
  applyLanguage(language);
})();
