// Sections follow the ten chapter drawers. Each row holds BN, EN and ordered references.
// CQ references use the printed question number and a/b/c/d. The first item is the example.
const ch3CQ = [
  [
    ["সংখ্যা পদ্ধতি", "Number system", ["40a", "94a", "144a", "148a"]],
    ["অঙ্ক", "Digit", ["99a"]],
    ["সংখ্যা পদ্ধতির ভিত্তি", "Radix", ["15b", "83a", "90a", "108a", "123a", "141a", "143a", "148b", "152a", "156a", "180b", "185a", "204a", "129a", "44a"]],
    ["র‍্যাডিক্স পয়েন্ট", "Radix point", ["5a", "21a", "52a", "164a", "189a", "193a", "202a", "81a"]],
    ["সর্বাধিক গুরুত্বপূর্ণ বিট", "Most significant bit", ["7a", "107a"]],
    ["স্থানীয় মান", "Place value", ["137a"]],
    ["ভিত্তি ও অবস্থান থেকে স্থানীয় মান", "Evaluate positional weights", ["13b", "47b", "112b", "154b"]],
    ["পজিশনাল সংখ্যা পদ্ধতি", "Positional notation", ["46a", "165a", "216a"]],
    ["কেন এটি পজিশনাল", "Explain positional notation", ["94b"]],
    ["নন-পজিশনাল সংখ্যা পদ্ধতি", "Non-positional notation", ["146a", "182a"]],
    ["বড় সংখ্যায় নন-পজিশনাল পদ্ধতির সীমা", "Scaling non-positional notation", ["58b"]],
    ["পজিশনাল ও নন-পজিশনাল তুলনা", "Compare positional and non-positional systems", ["152b"]],
    ["বিট", "Bit", ["32a", "37a", "51a", "56a"]],
    ["নিবল", "Nibble", ["201a"]],
    ["বাইট", "Byte", ["183a"]],
    ["অন্য অধ্যায় · ক্লাউড কম্পিউটিং", "Cross-topic · Cloud computing", ["54a"]],
    ["অন্য অধ্যায় · 802.15 ও ছবি আদান-প্রদান", "Cross-topic · 802.15 image transfer", ["54b"]],
    ["অন্য অধ্যায় · টেলিমেডিসিন", "Cross-topic · Telemedicine", ["86a"]],
    ["অন্য অধ্যায় · সিনক্রোনাস ট্রান্সমিশন", "Cross-topic · Synchronous transmission", ["86b", "204b"]],
    ["অন্য অধ্যায় · মডুলেশন", "Cross-topic · Modulation", ["142a"]],
    ["অন্য অধ্যায় · ব্লুটুথ", "Cross-topic · Bluetooth", ["23a"]],
    ["অন্য অধ্যায় · রাউটার ও গেটওয়ে", "Cross-topic · Router and gateway", ["23b"]]
  ],
  [
    ["বাইনারি সংখ্যা পদ্ধতি", "Binary notation", ["59a", "113a"]],
    ["কম্পিউটারে বাইনারির সুবিধা", "Why computers use binary", ["26d", "63b", "211b"]],
    ["অঙ্ক দেখে সম্ভাব্য ভিত্তি যাচাই", "Check digit validity in a base", ["26b", "88b", "135b", "139b"]],
    ["অক্টাল অঙ্কে তিন বিট", "Three bits per octal digit", ["101b"]],
    ["তিন ভিত্তির অঙ্ক ও স্থানীয় মান", "Base 3 notation", ["77b", "133b"]],
    ["চার ভিত্তির অঙ্ক ও স্থানীয় মান", "Base 4 notation", ["150b"]],
    ["পাঁচ ভিত্তির অঙ্ক ও স্থানীয় মান", "Base 5 notation", ["215b"]]
  ],
  [
    ["পূর্ণসংখ্যার ভিত্তি পরিবর্তন", "Convert integers between bases", ["7c", "42c", "51c", "139c", "144c", "150c", "183c", "61d"]],
    ["ভগ্নাংশের ভিত্তি পরিবর্তন", "Convert fractional values", ["30c", "216c"]],
    ["অপ্রচলিত ভিত্তিতে ভাগশেষ পদ্ধতি", "Repeated division for a custom base", ["52c", "189c", "175b"]],
    ["অপ্রচলিত ভিত্তিতে ভগ্নাংশের ক্রমিক গুণ", "Repeated multiplication for a custom base", ["116c"]],
    ["একই ভিত্তিতে এনে মান তুলনা বা ক্রম নির্ণয়", "Compare or rank in a common base", ["15d", "40d", "57d", "67d", "79c", "112c", "192d", "81c"]],
    ["ভগ্নাংশসহ মান তুলনা", "Compare fractional values", ["88d", "148c"]],
    ["সমান মান থেকে ছকের ভিত্তি যাচাই", "Check bases using equivalent values", ["211c"]],
    ["স্থানীয় মান দিয়ে অজানা ভিত্তির সমীকরণ", "Solve for the base using place values", ["1c", "21c", "146c", "196c"]],
    ["অজানা ভিত্তির দ্বিঘাত সমীকরণ", "Solve a quadratic for the base", ["48c"]],
    ["সমীকরণের অজানা যোগপদ অন্য ভিত্তিতে প্রকাশ", "Find a missing addend in another base", ["13c", "126c", "198c"]],
    ["একই ভিত্তিতে এনে অনুপাত", "Convert and find a ratio", ["69d"]],
    ["পূর্ণমান ও পাস নম্বর দিয়ে দাবি যাচাই", "Check scores against grading thresholds", ["11d", "171d"]],
    ["ছকে অবৈধ অক্টাল অঙ্ক শনাক্ত", "Spot the invalid octal entry", ["71c"]],
    ["স্থানীয় মান দিয়ে দশমিকে রূপান্তর", "Find decimal equivalents by place value", ["59c", "77c", "90c", "94c", "98c", "108c", "115c", "131c", "133c", "143c", "156c", "185c", "202c", "24c", "44c"]],
    ["পূর্ণসংখ্যা হেক্সাডেসিমেলে প্রকাশ", "Convert an integer to hexadecimal", ["15c", "19c", "56c", "97c", "102c", "177c", "129c", "154c"]],
    ["পূর্ণসংখ্যা বাইনারিতে প্রকাশ", "Convert an integer to binary", ["83c", "107c", "206c", "201c"]],
    ["সর্বোচ্চ মানের দাবি যাচাই", "Verify a maximum value", ["81d"]],
    ["পূর্ণসংখ্যা অক্টালে প্রকাশ", "Convert an integer to octal", ["69c", "152c", "181c", "73c"]]
  ],
  [
    ["ক্যারি দিয়ে পরবর্তী সংখ্যা", "Find the successor with carry", ["19b", "30b", "131b", "177b", "213b", "74b"]],
    ["ভিত্তি ও ব্যবধান দেখে ধারা পূরণ", "Complete a sequence using base and step", ["141b"]],
    ["যোগ-বিয়োগের সমতা ভিন্ন ভিত্তিতে যাচাই", "Verify arithmetic identities across bases", ["1b", "9b", "28b", "33b", "48b", "52b", "59b", "65b", "90b", "108b", "123b", "132b", "143b", "144b", "174b", "181b", "182b", "202b", "206b", "208b", "214b", "129b", "116b"]],
    ["হেক্সাডেসিমেল যোগে ক্যারি", "Hexadecimal addition with carry", ["201b"]],
    ["ভিন্ন ভিত্তির পূর্ণসংখ্যা যোগ ও ফল রূপান্তর", "Add integers across bases and convert the sum", ["5c", "19d", "26c", "34c", "46c", "57c", "121c", "165c", "208c", "61c"]],
    ["পয়েন্ট মিলিয়ে ভগ্নাংশ যোগ", "Align radix points and add fractions", ["3c", "36c", "63c", "65c", "112d", "127d", "137c", "148d", "161c", "164c", "180c"]],
    ["যোগফল বাইনারিতে প্রকাশ ও ব্যবহারের কারণ", "Add in binary and justify its use", ["139d"]],
    ["যোগফলের সঙ্গে আরেকটি মান তুলনা", "Compare a sum with a third value", ["56d"]],
    ["যোগফল পাঁচ ভিত্তিতে প্রকাশ", "Convert a sum to base 5", ["213c"]],
    ["ছাড় বাদ দিয়ে মোট বিল", "Calculate a discounted total", ["10c", "110c"]],
    ["বাইনারি যোগ ও ভাগ দিয়ে গড়", "Binary sum and division for the mean", ["104d"]],
    ["পিথাগোরাসের সূত্রে দূরত্ব ও রূপান্তর", "Convert lengths and apply Pythagoras", ["135c"]],
    ["ছেদ বাদ দিয়ে সেটের সংযোগ নির্ণয়", "Inclusion and exclusion for a union", ["169c"]],
    ["সাধারণ ব্যবধান ও ফলের ভিত্তি পরিবর্তন", "Find and convert a difference", ["94d", "97d", "98d", "102d"]],
    ["ধার নিয়ে সরাসরি বাইনারি বিয়োগ", "Binary subtraction with borrowing", ["76c", "154d"]],
    ["ভগ্নাংশ বিয়োগ করে দশমিকে প্রকাশ", "Subtract fractions and convert to decimal", ["214c"]],
    ["যোগফল হেক্সাডেসিমেলে প্রকাশ", "Express the sum in hexadecimal", ["17c", "28c", "175c", "187c"]],
    ["মোট মূল্য দশমিকে নির্ণয়", "Find the decimal total", ["38c", "158c", "205c"]],
    ["বাইনারি যোগে ক্যারি দেখানো", "Explain binary carries", ["34b", "110b", "24b"]],
    ["ভিন্ন ভিত্তির যোগের সমতা যাচাই", "Verify mixed-base sums", ["3b", "164b"]],
    ["যোগফল অক্টালে প্রকাশ", "Express a sum in octal", ["32c", "79d", "193c"]]
  ],
  [
    ["সাইন বিট", "Sign bit", ["10a", "127a", "161a", "187a"]],
    ["চিহ্নযুক্ত সংখ্যা", "Signed number", ["42a", "126a", "171a"]],
    ["সাইন বিটের প্রয়োজন", "Purpose of a sign bit", ["119c"]],
    ["বিট সংখ্যা থেকে মানের সীমা", "Range from bit width", ["10b"]],
    ["ধনাত্মক মানের চিহ্নযুক্ত উপস্থাপন", "Signed representation of positive values", ["192c"]],
    ["একের পরিপূরক", "Ones’ complement", ["119a"]],
    ["দুইয়ের পরিপূরক", "Two’s complement", ["15a", "27a", "93a", "112a"]],
    ["নিগেশন", "Negation", ["150a", "177a", "179a"]],
    ["দুইয়ের পরিপূরক গঠনের নিয়ম", "Form a two’s complement", ["79b", "107b"]],
    ["ঋণাত্মক সংখ্যা আট বিটে প্রকাশ", "Encode a negative value in eight bits", ["119b"]],
    ["পরিপূরকে চিহ্ন বদল", "Sign reversal by complementation", ["69b"]],
    ["যোগ দিয়ে বিয়োগের প্রয়োজন ও পদ্ধতি", "Why subtraction uses addition", ["20b", "87b", "134b", "61b"]],
    ["পরিপূরক যোগে ব্যবধান নির্ণয়", "Find a difference by complement addition", ["3d", "5d", "7d", "11c", "17d", "28d", "30d", "32d", "34d", "36d", "40c", "42d", "46d", "48d", "52d", "59d", "63d", "65d", "67c", "77d", "83d", "86c", "88c", "90d", "104c", "107d", "108d", "115d", "127c", "131d", "133d", "137d", "141d", "143d", "144d", "146d", "150d", "156d", "164d", "165d", "171c", "180d", "185d", "189d", "193d", "202d", "216d", "71d", "44d", "116d", "201d"]],
    ["ছোট থেকে বড় বিয়োগে ঋণাত্মক ফল", "Recover a negative difference without carry", ["13d", "198d", "24d"]],
    ["বড় মানের জন্য রেজিস্টারের বিট বাড়িয়ে বিয়োগ", "Widen the register before subtraction", ["38d", "121d", "123d", "152d", "158d", "161d", "177d", "181d", "205d", "206d", "211d", "73d"]],
    ["দুই ঋণাত্মক পদের যোগ", "Add two negative operands", ["21d", "126d", "135d", "183d"]],
    ["ঋণাত্মক সংখ্যা থেকে ঋণাত্মক বিয়োগ", "Subtract a negative from a negative", ["196d"]],
    ["পরিপূরকে পার্থক্য বের করে ভগ্নাংশ যোগ", "Find a signed difference then add a fraction", ["1d"]],
    ["ধারার অনুপস্থিত পদ বের করে বিয়োগ", "Recover a sequence term before subtraction", ["51d"]],
    ["ছাড় বা খরচ হিসাব করে অবশিষ্ট নির্ণয়", "Subtract after adjusting costs", ["10d", "110d", "208d"]],
    ["দুই যোগফলের ব্যবধান", "Difference of two totals", ["187d"]],
    ["পরিসীমা থেকে বাহু বের করে বিয়োগ", "Derive sides from perimeter before subtraction", ["129d"]],
    ["সেটের সংযোগ থেকে বাদ পড়া সদস্য", "Subtract the union from the total", ["169d"]],
    ["সর্বোচ্চ ও সর্বনিম্ন বেছে বিয়োগ", "Subtract the minimum from the maximum", ["175d"]]
  ],
  [
    ["কম্পিউটার কোড", "Computer code", ["57a", "77a", "79a", "87a", "133a", "135a", "205a", "208a", "24a", "74a"]],
    ["আলফানিউমেরিক কোড", "Alphanumeric code", ["175a"]],
    ["ASCII পরিচয়", "Define ASCII", ["1a", "20a", "34a", "38a", "104a", "131a", "158a", "196a", "198a", "61a"]],
    ["ASCII-র বৈশিষ্ট্য ও প্রয়োগ", "ASCII properties and use", ["42b", "127b", "44b"]],
    ["অক্ষরের সাংকেতিক মান", "Character code points", ["5b", "161b", "169b"]],
    ["EBCDIC পরিচয় ও পূর্ণরূপ", "Define or expand EBCDIC", ["3a", "33a", "139a", "169a", "180a", "206a", "214a"]],
    ["ASCII ও EBCDIC তুলনা", "Compare ASCII and EBCDIC", ["126b"]],
    ["ইউনিকোডের পূর্বের প্রচলিত কোড", "Common code before Unicode", ["83b"]],
    ["ইউনিকোড পরিচয়", "Define Unicode", ["11a", "17a", "28a", "30a", "63a", "65a", "67a", "85a", "121a", "145a", "154a"]],
    ["UTF-এর পূর্ণরূপ", "Expand UTF", ["13a"]],
    ["বহুভাষার জন্য ইউনিকোড নির্বাচন", "Choose Unicode for multilingual text", ["119d", "32b", "51b", "56b", "91b", "183b", "185b", "187b", "71b", "60b"]],
    ["ইউনিকোড কেন আলফানিউমেরিক", "Unicode as an alphanumeric code", ["36b"]],
    ["১৬ বিট কোড ও ধারণক্ষমতা", "16-bit encoding capacity", ["193b"]],
    ["ASCII ও ইউনিকোড তুলনা", "Compare ASCII and Unicode", ["92d", "137b"]],
    ["BCD পরিচয়", "Define BCD", ["48a", "69a", "88a", "100a", "101a", "211a", "71a"]],
    ["চার বিটে দশমিক অঙ্কের কোড", "Four-bit decimal digit encoding", ["17b", "40b", "146b"]],
    ["BCD কেন স্বতন্ত্র সংখ্যা পদ্ধতি নয়", "Why BCD is a code", ["99b", "115b"]],
    ["BCD ও বাইনারির বিট তুলনা", "Compare BCD and binary bit counts", ["123c", "39b", "46b", "97b", "158b", "165b", "189b", "216b"]],
    ["BCD ডিকোড করে ভিন্ন ভিত্তির সঙ্গে যোগ", "Decode BCD before addition", ["141c"]],
    ["BCD ও বাইনারির মানের পার্থক্য", "Subtract decoded BCD and binary values", ["213d"]]
  ],
  [
    ["বুলিয়ান বীজগণিত ও স্বতঃসিদ্ধ", "Boolean algebra and postulates", ["84a", "197a", "209a", "212a", "217a", "81b", "95a"]],
    ["বুলিয়ান ধ্রুবক", "Boolean constants", ["4a", "75b", "80a"]],
    ["বুলিয়ান ও প্রোগ্রামিং চলকের তুলনা", "Boolean and programming variables", ["22b"]],
    ["সাধারণ ও বুলিয়ান বীজগণিত", "Ordinary and Boolean algebra", ["130b"]],
    ["দ্বৈতনীতি ও দ্বৈত সমীকরণ", "Duality and dual expressions", ["6b", "9a", "43b", "176a", "198b"]],
    ["সত্যক সারণির সংজ্ঞা", "Truth table definition", ["25a", "64a", "109a", "159a", "195a", "117a"]],
    ["বাইনারি ও বুলিয়ান যোগের পার্থক্য", "Binary versus Boolean addition", ["7b", "11b", "14b", "29b", "57b", "85b", "93b", "118b", "121b", "147b", "156b", "171b", "176b", "195b", "200b", "207b", "191b"]],
    ["মৌলিক বুলিয়ান সূত্র যাচাই", "Verify elementary Boolean laws", ["25b", "31b", "49b", "66b", "67b", "100b", "145b", "149b", "155b", "160b", "203b", "205b", "217b", "186b"]],
    ["দ্বিগুণ পূরক সূত্র", "Double complementation", ["172b", "12b"]],
    ["শোষণ সূত্র", "Absorption law", ["173a"]],
    ["বণ্টন সূত্রের বীজগাণিতিক প্রমাণ", "Prove distributivity algebraically", ["168b", "184b"]],
    ["কনসেনসাস সূত্র প্রমাণ", "Prove the consensus theorem", ["192b"]],
    ["ডি-মরগ্যানের উপপাদ্য", "De Morgan’s laws", ["82a"]],
    ["ডি-মরগ্যানের সূত্রের ব্যাখ্যা বা প্রমাণ", "Explain or prove De Morgan’s laws", ["194b", "157b", "53b"]],
    ["তিন চলকের ডি-মরগ্যান সূত্র", "Three-variable De Morgan identities", ["104b"]],
    ["দুই পাশের সত্যক সারণি দিয়ে প্রমাণ", "Prove equality with two truth columns", ["8c", "16b", "50b", "114b", "190b", "212b"]],
    ["XNOR-এর সমীকরণ প্রমাণ", "Prove the XNOR identity", ["117b"]],
    ["রাশি থেকে সত্যক সারণি", "Truth table from an expression", ["4c", "14c", "18c", "20c", "39c", "49c", "50c", "82c", "100c", "149c", "159c", "160c"]],
    ["বুলিয়ান সূত্রে রাশি সরলীকরণ", "Reduce an expression algebraically", ["35c", "138c", "151c", "62b", "166b"]],
    ["সরলীকরণের পর সত্যক সারণি", "Simplify before tabulation", ["132c"]],
    ["সরলীকরণ করে বর্তনী আঁকা", "Simplify and draw the circuit", ["20d", "159d"]],
    ["সত্যক সারণির ১ থেকে SOP ও সরলীকরণ", "Derive and simplify SOP from true rows", ["25c"]],
    ["সমতুল্য রাশির গেইট সংখ্যা তুলনা", "Compare gate counts of equivalent forms", ["82d"]]
  ],
  [
    ["লজিক গেইট", "Logic gate", ["14a", "26a", "91a", "103a", "118a", "124a", "134a", "149a"]],
    ["মৌলিক গেইট", "Basic gates", ["22a", "98a", "200a", "58a"]],
    ["সার্বজনীন গেইটের সংজ্ঞা", "Define a universal gate", ["16a", "19a", "68a", "72a", "105a", "114a", "120a", "128a", "140a", "153a", "199a"]],
    ["মৌলিক গেইট তৈরি করে সার্বজনীনতা প্রমাণ", "Prove universality by constructing basic gates", ["33c", "151d", "167c", "199c", "212d", "2b", "55b", "98b", "111b", "167b", "197b"]],
    ["NAND বা NOR দিয়ে নির্দিষ্ট গেইট তৈরি", "Synthesize a gate using NAND or NOR", ["16d", "85d", "89d", "145d", "155d", "41d", "8b", "18b", "21b", "64b", "140b", "153b", "162b", "58d"]],
    ["একাধিক ইনপুটে প্রয়োজনীয় গেইট সংখ্যা", "Count gates for multiple inputs", ["37b", "70b", "136b", "209b"]],
    ["সব ইনপুট এক করে NOT", "Tie inputs to make an inverter", ["35b", "78b", "159b", "178b"]],
    ["ইনপুটের বিপরীত আউটপুট", "Explain logical inversion", ["89b", "199b", "41b"]],
    ["যৌক্তিক যোগের প্রতীক", "OR as logical addition", ["102b"]],
    ["গেইটের চিত্র ও সত্যক সারণি", "Gate symbols and truth tables", ["16c", "101c", "122b"]],
    ["সারণি বা প্রতীক থেকে গেইট শনাক্ত", "Identify a gate by symbol or table", ["85c", "145c", "155c", "58c", "60c", "95c"]],
    ["XOR ও OR-এর আউটপুটের পার্থক্য", "Distinguish XOR from OR", ["96b", "109b"]],
    ["মৌলিক গেইটে XOR", "Build XOR from basic gates", ["103b", "196b", "170b"]],
    ["মৌলিক গেইটে XNOR", "Build XNOR from basic gates", ["179b"]],
    ["বিজোড় সংখ্যক ১ শনাক্ত", "Detect odd parity", ["124b"]],
    ["একটি ইনপুট স্থির রেখে ফল", "Evaluate with a fixed input", ["142b"]],
    ["চিত্র থেকে বুলিয়ান রাশি লেখা", "Read a Boolean expression from a circuit", ["43c"]],
    ["সার্কিটের রাশি বের করে সরলীকরণ", "Trace and simplify a circuit", ["2c", "29c", "62c", "70c", "84c", "87c", "89c", "93c", "114c", "124c", "134c", "147c", "166c", "174c", "195c", "197c", "200d", "212c"]],
    ["সার্কিট থেকে আউটপুটের সত্যক সারণি", "Tabulate a circuit output", ["9c", "37c", "55c", "66c", "78c", "99c", "168c", "184c", "215c", "186c", "207c", "74c"]],
    ["সরল করে একক সমতুল্য গেইট", "Reduce to one equivalent gate", ["43d", "128d", "41c"]],
    ["গেইট বদলে কাঙ্ক্ষিত রাশি", "Modify gates to reach a target", ["99d", "124d"]],
    ["সমীকরণ ও বর্তনীর সমতুল্যতা যাচাই", "Check expression and circuit equivalence", ["75d"]],
    ["রাশি থেকে লজিক বর্তনী", "Draw logic from an expression", ["75c", "103c"]],
    ["সমতুল্য বর্তনী মৌলিক গেইটে", "Rebuild with basic gates", ["80c", "176c"]],
    ["সারণি থেকে SOP ও বর্তনী", "Truth table to SOP circuit", ["47c", "182c"]],
    ["রাশি বা সার্কিট শুধু NAND দিয়ে বাস্তবায়ন", "Implement a function using only NAND", ["9d", "18d", "39d", "49d", "62d", "66d", "80d", "84d", "100d", "103d", "114d", "132d", "142c", "149d", "160d", "166d", "217d", "186d", "191d"]],
    ["রাশি বা সার্কিট শুধু NOR দিয়ে বাস্তবায়ন", "Implement a function using only NOR", ["4d", "14d", "29d", "37d", "50d", "78d", "87d", "134d", "162d", "168d", "176d", "182d", "188d", "215d", "207d", "74d"]],
    ["সারণি থেকে সরল SOP ও NAND বর্তনী", "Truth table to reduced NAND circuit", ["45c"]],
    ["XOR বা XNOR শুধু NAND দিয়ে", "XOR or XNOR using only NAND", ["33d", "35d", "138d", "199d"]],
    ["XOR বা XNOR শুধু NOR দিয়ে", "XOR or XNOR using only NOR", ["25d", "125c", "60d"]],
    ["NAND ও NOR দিয়ে আলাদাভাবে Sum", "Separate NAND and NOR designs for Sum", ["111c"]],
    ["ওয়েভফর্ম থেকে প্রতি ধাপের আউটপুট", "Evaluate output over waveform intervals", ["172c", "170c", "12c"]],
    ["NOR বাদ দিয়ে সমতুল্য বর্তনী", "Equivalent circuit without NOR", ["172d", "12d"]],
    ["দুই সুইচ দিয়ে আলো নিয়ন্ত্রণ", "Two-way light control", ["210d", "191c"]],
    ["সুইচের সংযোগ দেখে গেইট শনাক্ত", "Infer logic from a switch circuit", ["96c", "204c"]],
    ["সিরিজ থেকে সমান্তরাল সংযোগ", "Change series to parallel switching", ["96d", "204d"]],
    ["বিটভিত্তিক গুণ থেকে গেইট", "Identify bitwise multiplication", ["76d"]],
    ["ডিজিটাল সংকেত ও ০–১ স্তর", "Digital signals and binary levels", ["80b", "163b", "188b", "95b"]],
    ["ডিজিটাল ডিভাইস", "Digital device", ["186a"]],
    ["সারণি থেকে XOR চিনে NOR দিয়ে তৈরি", "Recognize XOR and synthesize with NOR", ["118c"]],
    ["শর্ট সার্কিট থেকে NOR শনাক্ত", "Recognize a NOR shunt circuit", ["188c"]],
    ["ভিন্ন ইনপুটে দরজা খোলার সারণি", "Door opens for different inputs", ["91c"]],
    ["সমান ইনপুটে দরজা খোলার সারণি", "Door opens for equal inputs", ["91d"]],
    ["তিন সুইচের সংখ্যাগরিষ্ঠ ভোটের বর্তনী", "Three-switch majority circuit", ["210c"]],
    ["একটি আউটপুট সরল করে অন্যটির সারণি", "Reduce one output and tabulate another", ["157c"]],
    ["NOR দিয়ে XOR তৈরি", "Build XOR with NOR", ["95d"]]
  ],
  [
    ["এনকোডার পরিচয়", "Define encoder", ["6a", "31a", "36a", "43a", "96a", "102a", "115a", "155a", "41a", "60a"]],
    ["ডিকোডার পরিচয়", "Define decoder", ["2a", "4b", "29a", "92a", "12a"]],
    ["ডিকোডারের প্রয়োজন ও কাজ", "Explain decoding", ["38b", "68b", "72b", "84b", "105b"]],
    ["ইনপুট ও আউটপুট থেকে এনকোডারের সারণি ও বর্তনী", "Encoder dimensions, table and circuit", ["23c", "64c", "92c", "118d", "45b"]],
    ["ডিকোডারের সারণি ও আউটপুট বর্তনী", "Decoder table and output circuit", ["47d", "54c", "64d", "162c"]],
    ["ইনপুট-আউটপুট উল্টে NOR ডিকোডার", "Reverse the block and build a NOR decoder", ["23d"]],
    ["অ্যাডার", "Adder", ["18a", "47a", "49a", "66a", "106a", "130a", "132a", "160a", "167a", "181a", "192a", "73a", "207a"]],
    ["বাইনারি অ্যাডার", "Binary adder", ["151a"]],
    ["ক্যারি বিট", "Carry bit", ["75a", "213a"]],
    ["হাফ অ্যাডারের Sum ও Carry বর্তনী", "Half adder sum and carry", ["6c", "31c", "72c", "101d", "109c", "128c", "130c", "140c", "153c", "178c", "120b"]],
    ["মৌলিক গেইটে ফুল অ্যাডার", "Full adder with basic gates", ["68c", "105c", "142d", "178d", "194d", "214d", "76b", "122c"]],
    ["ফুল অ্যাডারের সত্যক সারণি ও সমীকরণ", "Full adder table and equations", ["27d", "113d"]],
    ["Carry কলাম থেকে মৌলিক গেইটে বর্তনী", "Build carry logic from its truth column", ["125d"]],
    ["ক্যারি ইন অনুযায়ী হাফ বা ফুল অ্যাডার নির্বাচন", "Choose an adder by carry-in", ["55d", "120c"]],
    ["দুই হাফ অ্যাডার ও OR দিয়ে ফুল অ্যাডার", "Build a full adder from two half adders and OR", ["8d", "72d", "111d", "120d", "140d", "153d", "167d", "190d", "197d", "200c", "203d", "45d", "117d", "53d", "122d"]],
    ["বহু বিটের যোগে অ্যাডার সংযোগ", "Chain adders for multi-bit addition", ["22d", "31d", "86d", "179d"]],
    ["সার্বজনীন গেইটে হাফ অ্যাডার", "Half adder with universal gates", ["130d"]],
    ["শুধু NAND দিয়ে হাফ অ্যাডার", "NAND-only half adder", ["68d", "105d", "109d", "147d", "173c", "194c", "117c", "170d"]],
    ["শুধু NOR দিয়ে হাফ অ্যাডার", "NOR-only half adder", ["22c", "184d", "190c", "203c", "53c"]],
    ["শুধু NAND দিয়ে ফুল অ্যাডার", "NAND-only full adder", ["6d", "157d"]],
    ["শুধু NOR দিয়ে ফুল অ্যাডার", "NOR-only full adder", ["2d", "173d", "179c"]],
    ["Sum ও Carry ভিন্ন গেইটে", "Different gate families for sum and carry", ["174d"]],
    ["অ্যাডারের আউটপুটের যৌক্তিক যোগ", "OR the adder outputs", ["163d"]],
    ["পরপর দুই হাফ অ্যাডারের সত্যক সারণি", "Truth table of cascaded half adders", ["209c"]],
    ["পরপর দুই হাফ অ্যাডারের সমীকরণ ও বর্তনী", "Cascaded half adder equations and circuit", ["209d"]],
    ["বাইনারি যোগে XOR-এর ভূমিকা", "Role of XOR in binary addition", ["70d", "210b"]],
    ["গেইটের অবস্থান বদলে যোগের উপযোগিতা", "Test addition after swapping gates", ["93d"]],
    ["বিয়োগের জন্য গাণিতিক বর্তনী", "Arithmetic circuit for subtraction", ["136d"]],
    ["ফুল অ্যাডারের Sum শুধু NOR দিয়ে", "Full adder sum with NOR only", ["163c"]]
  ],
  [
    ["ফ্লিপ-ফ্লপ", "Flip-flop", ["55a", "111a", "125a", "172a", "203a", "210a", "157a", "116a"]],
    ["রেজিস্টার", "Register", ["50a", "62a", "89a", "97a", "110a", "147a", "166a", "122a", "191a"]],
    ["রেজিস্টারের প্রয়োজন", "Purpose of a register", ["82b"]],
    ["বিটপ্রতি ফ্লিপ-ফ্লপের সংখ্যা", "Flip-flops per register bit", ["92b", "106b"]],
    ["রেজিস্টার ও মেমোরির পার্থক্য", "Register versus memory", ["27b", "113b", "138b"]],
    ["ভোলাটাইল ও নন-ভোলাটাইল মেমোরি", "Volatile and nonvolatile memory", ["151b"]],
    ["ডেটা সংরক্ষণে রেজিস্টারের বর্তনী", "Register circuit for storing data", ["106c", "217c"]],
    ["শিফট রেজিস্টারের কার্যক্রম", "Trace a shift register", ["195d"]],
    ["বিয়োগফল সংরক্ষণের বর্তনী", "Store a difference in a register", ["136c"]],
    ["কাউন্টার", "Counter", ["8a", "35a", "39a", "76a", "78a", "136a", "138a", "162a", "163a", "174a", "184a", "45a", "170a"]],
    ["কাউন্টারের মড সংখ্যা", "Counter modulus", ["70a", "168a", "178a", "188a", "190a", "194a", "215a", "53a"]],
    ["কাউন্টার ও রেজিস্টারের সম্পর্ক", "Counter and register relationship", ["125b", "173b"]],
    ["বিট থেকে গণনার সীমা", "Counting range from bit width", ["128b", "73b"]],
    ["ফ্লিপ-ফ্লপ সংযোগ দেখে কাউন্টার ব্যাখ্যা", "Trace a counter from flip-flop wiring", ["27c", "113c"]],
    ["T ফ্লিপ-ফ্লপে দশমিক কাউন্টার ও রিসেট", "Decade counter and reset with T flip-flops", ["106d"]],
    ["ক্লক পালস থেকে কাউন্টারের আউটপুট", "Counter outputs at given clock pulses", ["54d"]]
  ]
];
const ch3MCQ = [
  [
    ["ভিত্তি ও প্রচলিত পদ্ধতি", "Bases of common systems", ["tpmcq_231", "tpmcq_245", "bmcq_raj24_q11"]],
    ["পজিশনাল ও নন-পজিশনাল", "Positional classification", ["tpmcq_244", "bmcq_ctg25_q15"]],
    ["ষাটভিত্তিক গণনা", "Sexagesimal counting", ["bmcq_mym25_q7", "bmcq_syl25_q1", "bmcq_bar25_q4"]],
    ["শূন্যের ইতিহাস", "History of zero", ["bmcq_mym24_q14"]]
  ],
  [
    ["অঙ্কের বৈধতা", "Digit validity", ["tpmcq_253"]],
    ["বাইট ও নিবল", "Bytes and nibbles", ["bmcq_din25_q1", "bmcq_bar25_q17"]]
  ],
  [
    ["হেক্সা থেকে সমতুল্য মান", "Hexadecimal equivalents", ["bmcq_dhaka25_q4", "bmcq_bar25_q5", "tpmcq_251"]],
    ["বাইনারি পূর্ণসংখ্যার রূপান্তর", "Binary integer conversion", ["tpmcq_178", "bmcq_din25_q22", "bmcq_mym24_q6"]],
    ["ভগ্নাংশে বিট গুচ্ছ", "Group fractional bits", ["bmcq_mym25_q5", "bmcq_dhaka24_q25", "tpmcq_174"]],
    ["দশমিক ভগ্নাংশ থেকে অক্টাল", "Decimal fraction to octal", ["bmcq_cum_city_q25"]],
    ["পার্থক্য থেকে অজানা সংখ্যা", "Recover an operand from a difference", ["tpmcq_191_192", "bmcq_raj25_q18_19"]]
  ],
  [
    ["হেক্সা ধারার ব্যবধান", "Hexadecimal progressions", ["bmcq_jes25_q6", "tpmcq_232", "tpmcq_172", "tpmcq_199"]],
    ["ধারার পদ বেস ১২-তে", "Sequence term in base 12", ["bmcq_mirpur_cantt_q8"]],
    ["পরবর্তী সংখ্যা ও ক্যারি", "Successor and carry", ["tpmcq_246", "tpmcq_247", "bmcq_bcic_q6", "bmcq_cum_city_q13"]],
    ["পূর্ববর্তী সংখ্যা", "Predecessor", ["bmcq_dhaka24_q6"]],
    ["আগের ও পরের পদের গড়", "Mean of adjacent terms", ["bmcq_milestone_q16"]],
    ["মিশ্র ভিত্তির যোগ", "Mixed-base addition", ["tpmcq_206", "bmcq_milestone_q15", "bmcq_mirpur_cantt_q7"]],
    ["ভগ্নাংশে ধার নিয়ে বিয়োগ", "Fractional borrowing", ["bmcq_syl25_q2", "bmcq_raj24_q12", "bmcq_shahid_anwar_q6", "bmcq_bcic_q5"]]
  ],
  [
    ["চিহ্ন বিট", "Sign bit", ["tpmcq_228"]],
    ["দুইয়ের পরিপূরক গঠন", "Form two’s complement", ["tpmcq_173", "tpmcq_201", "bmcq_cum25_q22", "bmcq_ctg_city_q13"]],
    ["বিট উল্টানো", "Bit inversion", ["bmcq_dhaka25_q14"]],
    ["চিহ্নযুক্ত মান উদ্ধার", "Decode a signed value", ["bmcq_cum_cadet_q11"]]
  ],
  [
    ["ইউনিকোডের ধারণক্ষমতা", "Unicode capacity", ["tpmcq_227", "bmcq_jes25_q4"]],
    ["বহুভাষার কোড নির্বাচন", "Multilingual encoding", ["bmcq_dhaka25_q6", "bmcq_dhaka24_q24"]],
    ["ইউনিকোডের প্রথম সংস্করণ", "First Unicode release", ["bmcq_raj25_q24"]],
    ["প্যারিটি ও ডেটা বিট", "Parity and data bits", ["tpmcq_230", "tpmcq_248"]],
    ["ASCII অক্ষর ও নিয়ন্ত্রণ কোডের সংখ্যা", "ASCII capacity and control codes", ["tpmcq_233", "bmcq_ctg25_q25"]],
    ["ইংরেজি বর্ণের কোড", "English character code", ["tpmcq_239"]],
    ["ASCII মান নির্ণয়", "Find an ASCII value", ["bmcq_mirpur_cantt_q11"]],
    ["কোডের বিট সংখ্যা", "Code width", ["bmcq_bar25_q3", "bmcq_raj24_q13"]],
    ["EBCDIC মান", "EBCDIC value", ["bmcq_bcic_q4"]],
    ["BCD থেকে দশমিক", "Decode BCD", ["bmcq_shahid_anwar_q5"]]
  ],
  [
    ["মৌলিক উপপাদ্য শনাক্ত", "Identify basic laws", ["tpmcq_218_p2", "tpmcq_237_p2"]],
    ["সরলীকরণের ক্রম", "Order of simplification", ["bmcq_mym24_q23_p2"]],
    ["শোষণ ও পূরক সূত্র", "Absorption and complement laws", ["bmcq_dhaka24_q2_p2", "bmcq_cum24_q16_p2", "bmcq_bar24_q2_p2", "tpmcq_213_p2", "bmcq_cum25_q23_p2"]],
    ["আউটপুট ১ হওয়ার শর্ত", "Conditions for a true output", ["tpmcq_184_p2"]],
    ["ডি-মরগ্যান সূত্রে সরলীকরণ", "De Morgan reduction", ["bmcq_din25_q25_p2", "bmcq_syl25_q5_p2", "bmcq_din25_q23_p2", "bmcq_ctg24_q18_p2"]]
  ],
  [
    ["ইনপুট থেকে গেইটের আউটপুট", "Evaluate gate states", ["tpmcq_175_p2", "tpmcq_229_p2", "tpmcq_222_p2"]],
    ["XOR ও XNOR প্যারিটি", "XOR and XNOR parity", ["tpmcq_187_p2", "tpmcq_195_p2", "tpmcq_225_p2", "tpmcq_254_p2"]],
    ["রাশি থেকে XNOR শনাক্ত", "Identify XNOR expressions", ["tpmcq_223_p2", "bmcq_jes25_q8_p2", "bmcq_syl25_q3_p2"]],
    ["পূরক রাশির সমতুল্য গেইট", "Equivalent gates for complemented terms", ["tpmcq_242_p2", "tpmcq_256_p2", "bmcq_bar25_q1_p2", "bmcq_bar24_q10_p2"]],
    ["XOR যুক্ত রাশি সরলীকরণ", "Reduce XOR expressions", ["bmcq_mym25_q9_p2", "bmcq_raj25_q5_p2", "bmcq_jes24_q8_p2"]],
    ["দুই সুইচের XOR", "Two-way XOR switching", ["bmcq_dhaka25_q21_p2"]],
    ["সমান্তরাল সুইচ", "Parallel switching", ["bmcq_raj25_q20_p2", "tpmcq_188_p2"]],
    ["গেইটের কাজ শনাক্ত", "Identify gate operation", ["bmcq_cum25_q21_p2", "tpmcq_234_p2"]],
    ["মৌলিক ও সার্বজনীন গেইট", "Basic and universal gates", ["bmcq_mym24_q5_p2", "bmcq_raj24_q14_p2", "bmcq_ctg24_q13_p2", "tpmcq_207_p2"]],
    ["আউটপুটে NOT সংযোগ", "Invert a gate output", ["bmcq_cum24_q11_p2", "tpmcq_204_p2", "tpmcq_250_p2"]]
  ],
  [
    ["এনকোডার শনাক্ত", "Identify an encoder", ["tpmcq_189_p2", "bmcq_bar25_q6_p2", "tpmcq_238_p2", "tpmcq_249_p2"]],
    ["হাফ অ্যাডারের গেইট", "Half adder gates", ["tpmcq_210_p2", "bmcq_cum25_q20_p2"]],
    ["অ্যাডার শনাক্ত", "Identify an adder", ["tpmcq_214_p2", "bmcq_jes24_q16_p2", "bmcq_ctg25_q19_p2"]],
    ["ডিকোডারের লাইন সংখ্যা", "Decoder line counts", ["bmcq_cum24_q15_p2", "tpmcq_219_p2"]],
    ["ফুল অ্যাডারের ক্যারি", "Full adder carry", ["tpmcq_258_p2"]],
    ["ডিকোডারের প্রয়োগ", "Decoder application", ["bmcq_bar24_q23_p2"]]
  ],
  [
    ["ডেটা সংরক্ষণ ও রেজিস্টার", "Storage and registers", ["tpmcq_208_p2", "tpmcq_241_p2", "bmcq_syl24_q4_p2"]],
    ["শিফট রেজিস্টার", "Shift register", ["bmcq_dhaka25_q11_p2"]],
    ["গণনার বর্তনী", "Counting circuit", ["bmcq_jes25_q7_p2"]],
    ["কাউন্টারের ফ্লিপ-ফ্লপ সংখ্যা", "Flip-flop count", ["bmcq_ctg24_q6_p2"]]
  ]
];

// Use the reader's existing images, zoom, highlights and language pack.
function renderChapterBank() {
  const en = isEN();
  const tr = (bn, english) => en ? english : bn;
  const num = n => en ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  function element(parent, tag, cls, label) {
    const item = document.createElement(tag);
    item.className = cls;
    if (label) item.textContent = label;
    parent.append(item);
    return item;
  }
  function source(parent, id, mcq) {
    const key = mcq ? id : 'tpcq_' + id.slice(0,-1);
    const ref = HIGHLIGHTS[key];
    const title = (en && window.CH3_EN?.hlTitles?.[key]) || ref.title;
    const part = mcq ? '' : tr('কখগঘ','abcd')['abcd'.indexOf(id.slice(-1))];
    const label = mcq ? title.replace(/\s*\(PDF[^)]*\)$/i,'') :
      '#' + num(id.slice(0,-1)) + '(' + part + ')';
    const button = element(parent,'button','r-link' + (mcq ? ' mcq' : ''),label);
    button.type = 'button';
    button.dataset.ref = key;
    button.dataset.part = id;
    button.title = title;
    button.setAttribute('aria-label',mcq ? title : label + ' · ' + title);
    button.onclick = () => openRef(key,button);
    if (ref.continuation) {
      const [page,box] = ref.continuation;
      const more = element(parent,'button','r-link',tr('পরের পাতা','Next page') + ' ' + num(page));
      more.type = 'button';
      more.setAttribute('aria-label',label+' · '+more.textContent);
      more.onclick = () => {
        if (document.getElementById('pdfPane').classList.contains('hidden'))
          togglePane(document.getElementById('paneBtn'),more);
        state.lastRefKey = null;
        loadPage(ref.book,page,[box],(box.top+box.height/2)/100,title+' · '+num(page));
      };
    }
  }
  // Crop the original page in CSS so circuit labels and tables stay intact.
  function preview(item, id, mcq, open) {
    const key = mcq ? id : 'tpcq_' + id.slice(0,-1);
    const ref = HIGHLIGHTS[key];
    const details = element(item,'details','bank-preview');
    details.dataset.group = 'scan-' + id;
    const label = tr('মূল প্রশ্ন দেখুন','View original question');
    element(details,'summary','',label);
    details.ontoggle = () => {
      if (!details.open || details.childElementCount > 1) return;
      const parts = ref.boxes.map(box => [ref.img,box]);
      if (ref.continuation) {
        const [page,box] = ref.continuation;
        parts.push([ref.img.replace(/_\d+\.webp$/, '_'+page+'.webp'),box]);
      }
      for (const [url,box] of parts) {
        const frame = element(details,'div','scan-frame');
        const img = element(frame,'img','');
        img.alt = label + ' · ' + ((en && window.CH3_EN?.hlTitles?.[key]) || ref.title);
        img.style.width = (10000/box.width)+'%';
        img.style.transform = 'translate(-'+box.left+'%,-'+box.top+'%)';
        img.onload = () => {
          frame.style.aspectRatio = (img.naturalWidth*box.width)+' / '+(img.naturalHeight*box.height);
        };
        img.src = url;
      }
    };
    details.open = open.has(details.dataset.group);
  }
  document.querySelectorAll('.pattern-bank').forEach((bank,index) => {
    const open = new Set([...bank.querySelectorAll('details[open]')].map(d => d.dataset.group));
    bank.replaceChildren();
    const cq = ch3CQ[index], mcq = ch3MCQ[index];
    const size = groups => num(groups.reduce((n,row) => n + row[2].length,0));
    bank.closest('.q-drawer').querySelector('.qd-badge').textContent =
      size(cq)+tr(' উপপ্রশ্ন',' CQ parts')+' · '+size(mcq)+tr(' MCQ সূত্র',' MCQ refs');
    element(bank,'p','bank-hint',tr('নম্বর চাপলে মূল প্রশ্ন ও চিত্র খুলবে। বন্ধনীতে নির্দিষ্ট অংশ দেখানো হয়েছে।','Select a reference for the original Bengali scan and figures. Letters identify the relevant part.'));
    for (const [mc,groups] of [[false,cq],[true,mcq]]) {
      const sections = mc ? [groups] : [
        groups.filter(g => g[2].some(id => /[cd]$/.test(id))),
        groups.filter(g => g[2].every(id => /[ab]$/.test(id)))
      ];
      sections.forEach((rows,section) => {
        if (!rows.length) return;
        const name = mc ? 'MCQ' : section ? tr('ক ও খ · ধারণা ও ব্যাখ্যা','a & b · Concepts') : tr('প্রয়োগ ও বিশ্লেষণসহ প্রশ্ন','Application and analysis');
        const group = element(bank,'details','subcat-blk');
        group.dataset.group = (mc ? 'mc' : 'cq')+section;
        group.open = open.has(group.dataset.group) || (!bank.dataset.ready && !mc && section===0);
        element(group,'summary','subcat-head',name+' · '+num(rows.length)+tr(' প্যাটার্ন',' patterns'));
        for (const [bn,eng,ids] of rows) {
          const item = element(group,'div','cq-item');
          const head = element(item,'div','cq-head');
          element(head,'span','cq-stem',tr(bn,eng));
          source(element(head,'span','cq-refs'),ids[0],mc);
          preview(item,ids[0],mc,open);
          if (ids.length>1) {
            const similar = element(item,'details','sim-line');
            similar.dataset.group = ids[0];
            similar.open = open.has(ids[0]);
            element(similar,'summary','sim-lbl',tr('অনুরূপ প্রশ্ন','Similar questions')+' ('+num(ids.length-1)+')');
            const links = element(similar,'div','bank-links');
            ids.slice(1).forEach(id => source(element(links,'span',''),id,mc));
          }
        }
      });
    }
    bank.dataset.ready = '1';
  });
}
renderChapterBank();
