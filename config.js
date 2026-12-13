// =====================================================================
// CONFIGURATION OF koreanbookshelf.com: this is the only file to edit.
// It is used by every page of the site.
// - amazonTag: the Amazon Associates tracking ID created for THIS site
//   (US store IDs end with -20).
// - For each book:
//     asin  : the Amazon ASIN (used to build the link);
//     link  : optional full link (for example a SiteStripe short link);
//             if filled in, it replaces the generated link;
//     image : optional cover path from the site root, for example "/img/cover.jpg".
//             Only a cover you own or have permission to use, or an image
//             provided by the Amazon Associates API. Never an image copied
//             from Amazon or another site.
// - If asin and link are both empty, the book's button disappears.
// =====================================================================
const CONFIG = {
  amazonTag: "koreanbookshe-20",
  amazonDomain: "https://www.amazon.com",
  contact: "contact@koreanbookshelf.com",
  texts: {
    button: "View on Amazon",
    shortNote: "Affiliate link"
  },
  books: {

    // Page: Hangul & Writing
    "korean-alphabet-writing-workbook": { asin: "1974152626", link: "", image: "" },  // Korean Alphabet with Writing Workbook: Introductory Guide to Hangeul, Vol. 1 – Consonants and Vowels
    "fundamental-writing-practice": { asin: "B075YRYJPG", link: "", image: "" },  // Easy Learning Fundamental Korean Writing Practice Book (Beginner Korean)
    "hangul-writing-workbook-jong": { asin: "B09V6B1YF6", link: "", image: "" },  // Korean Alphabet, Korean Hangul Writing Workbook: Practice Writing Syllables, Numbers and Words
    "one-and-only-korean-workbook": { asin: "B0DZH81KXL", link: "", image: "" },  // The One and Only Korean Workbook: Learn and Perfect the Hangul Alphabet
    "korean-practice-notebook": { asin: "B08XH2JRVZ", link: "", image: "" },  // Korean Practice Notebook: Hangul Workbook for Korean Writing Practice

    // Page: Beginners
    "ttmik-level-1": { asin: "1186701072", link: "", image: "" },  // Talk to Me in Korean Level 1: Includes Audio Download (English and Korean Edition)
    "korean-made-simple": { asin: "1497445825", link: "", image: "" },  // Korean Made Simple: A Beginner's Guide to Learning the Korean Language
    "korean-made-easy-1": { asin: "1951949536", link: "", image: "" },  // Korean Made Easy Level 1: An Easy Step-By-Step Approach to Learn Korean for Beginners
    "only-book-you-need": { asin: "B0GTQDTNJ3", link: "", image: "" },  // The Only Book You Need to Learn Korean: 3 Books in 1
    "korean-for-kpop-fans": { asin: "B0DFCDTD7Y", link: "", image: "" },  // Korean for K-Pop Fans: Master Basics of Hangul, Grammar, and Pronunciation
    "korean-for-dummies": { asin: "1119932734", link: "", image: "" },  // Korean For Dummies

    // Page: Workbooks
    "ttmik-workbook-1": { asin: "8956056889", link: "", image: "" },  // Talk To Me In Korean Workbook Level 1
    "lets-study-korean": { asin: "B077HKZH38", link: "", image: "" },  // Let's Study Korean: Complete Practice Work Book for Grammar, Spelling, Vocabulary
    "language-workbook-beginners": { asin: "1838291644", link: "", image: "" },  // Learn Korean – The Language Workbook for Beginners
    "ttmik-language-workbook": { asin: "1942791577", link: "", image: "" },  // Talk To Me In Korean Language Workbook Level 1 for Beginners

    // Page: Grammar
    "grammar-in-use-beginning": { asin: "8959951986", link: "", image: "" },  // Korean Grammar in Use – Beginning
    "integrated-korean-beginning-1": { asin: "0824876199", link: "", image: "" },  // Integrated Korean: Beginning 1, Third Edition (KLEAR Textbooks in Korean Language)
    "grammar-study-cards": { asin: "0804853266", link: "", image: "" },  // Korean Grammar Language Study Card: Essential Grammar Points for the TOPIK Test
    "grammar-in-use-intermediate": { asin: "892773078X", link: "", image: "" },  // Korean Grammar in Use – Intermediate
    "grammar-in-use-advanced": { asin: "8927731166", link: "", image: "" },  // Korean Grammar in Use – Advanced
    "ttmik-grammar-3": { asin: "B088B629ZL", link: "", image: "" },  // Level 3 Korean Grammar Textbook (Talk To Me In Korean Grammar Textbook)

    // Page: Vocabulary
    "first-500-words": { asin: "B074QVPDJ5", link: "", image: "" },  // My First 500 Korean Words Book 1: Learn 500 Essential Everyday Korean Words through Stories
    "flash-cards-kit": { asin: "0804844828", link: "", image: "" },  // Korean Flash Cards Kit: Learn 1,000 Basic Korean Words and Phrases Quickly and Easily
    "picture-dictionary": { asin: "0804849323", link: "", image: "" },  // Korean Picture Dictionary: Learn 1,500 Korean Words and Phrases
    "first-840-words": { asin: "B0F293Y2W9", link: "", image: "" },  // Your First 840 Words in Korean

    // Page: Reading
    "korean-stories-for-learners": { asin: "0804850038", link: "", image: "" },  // Korean Stories For Language Learners: Traditional Folktales in Korean and English
    "short-stories-beginners": { asin: "1951949250", link: "", image: "" },  // Korean Short Stories for Beginners: 20 Captivating Short Stories to Learn Korean & Grow Your Vocabulary
    "easy-korean-reading-beginners": { asin: "B07J35QFLB", link: "", image: "" },  // Easy Korean Reading: Beginners (English and Korean Edition)
    "short-stories-intermediate": { asin: "1529303052", link: "", image: "" },  // Short Stories in Korean for Intermediate Learners
    "easy-korean-reading-level-1": { asin: "B0BFV49YGH", link: "", image: "" },  // Easy Korean Reading: Level 1 – Book 1

    // Page: TOPIK
    "topik-i-guide": { asin: "892773291X", link: "", image: "" },  // Complete Guide to the TOPIK I – Basic (Free MP3 Download & Lecture Videos)
    "topik-ii-guide": { asin: "8927732928", link: "", image: "" },  // Complete Guide to the TOPIK II – Intermediate/Advanced (Free MP3 Download & Lecture Videos)
    "cracking-topik-ii-writing": { asin: "8927732448", link: "", image: "" },  // Cracking TOPIK II Writing – Strategies and Mock Tests

    // Page: Phrasebooks & Conversation
    "real-life-conversations": { asin: "B076W4BKZK", link: "", image: "" },  // Real-life Korean Conversations for Beginners (English and Korean Edition)
    "lonely-planet-phrasebook": { asin: "1838691537", link: "", image: "" },  // Lonely Planet Korean Phrasebook & Dictionary: Learn Essential Phrases & Vocabulary
    "conversational-korean": { asin: "B0BMB2KLXG", link: "", image: "" },  // Conversational Korean: Everyday Phrases and Vocabulary – Ideal for K-Pop and K-Drama Fans!
    "first-100-sentences": { asin: "B0FR4KKH4W", link: "", image: "" },  // Your First 100 Sentences in Korean

    // Page: Books by Mirinae France
    "word-search-beginner": { asin: "B0CKGL8VNQ", link: "", image: "" },  // Word Search in Korean: Beginner Level – 800 Words – 80 Themed Puzzles
    "my-korean-vocabulary": { asin: "B0BHQYLYGB", link: "", image: "" },  // My Korean Vocabulary: Vocabulary Notebook for Korean Language Learners
    "word-search-verbs-adjectives": { asin: "B0DHH4VKC2", link: "", image: "" },  // Korean Word Search: Level Up Your Korean with 500 Must-Know Verbs and Adjectives
    "word-search-2-in-1": { asin: "B0FVXDTDK8", link: "", image: "" },  // Korean Word Search: The Ultimate Korean Vocabulary Builder – 2 Books in 1
    "my-trip-to-korea": { asin: "B0BQ99L57F", link: "", image: "" },  // My Trip to Korea: My Diary in the Land of the Morning Calm
  }
};

// =====================================================================
// PER-PAGE TRACKING: one Amazon Associates tracking ID per page, so the
// Amazon reports show which pages earn clicks and orders.
// A page missing from this list (the home page, for example) keeps amazonTag.
// =====================================================================
CONFIG.tagsByPage = {
  "/find-your-korean-book/": "kbs-finder-20",
  "/learn-hangul-books/": "kbs-hangul-books-20",
  "/korean-books-for-beginners/": "kbs-beginners-20",
  "/korean-workbooks/": "kbs-workbooks-20",
  "/korean-grammar-books/": "kbs-grammar-20",
  "/korean-vocabulary-books/": "kbs-vocab-books-20",
  "/korean-reading-books/": "kbs-reading-20",
  "/topik-books/": "kbs-topik-20",
  "/korean-phrasebooks/": "kbs-phrasebooks-20",
  "/books-by-mirinae-france/": "kbs-mirinae-20",
  "/how-to-learn-hangul/": "kbs-how-hangul-20",
  "/teach-yourself-korean/": "kbs-self-study-20",
  "/how-to-learn-korean-vocabulary/": "kbs-how-vocab-20"
};
(function () {
  try {
    var p = location.pathname.replace(/index\.html$/, "");
    if (p.slice(-1) !== "/") p += "/";
    var t = CONFIG.tagsByPage[p];
    if (t) CONFIG.amazonTag = t;
  } catch (e) {}
})();
