import type { LessonSrc } from '../../types'

// Original lesson. One idea per scene, every term defined before use.
// English-version students take Bangla 2nd Paper too, so the English text explains in English
// and keeps the Bangla examples as they are.

export const lesson: LessonSrc = {
  key: 'bangla-102-ch04-lesson-01',
  title: { bn: 'সন্ধি: দুটি ধ্বনি মিলে এক', en: 'Sandhi: when two sounds join' },
  scenes: [
    {
      type: 'text',
      title: { bn: 'সন্ধি কী?', en: 'What is sandhi?' },
      bullets: [
        { bn: 'পাশাপাশি দুটি ধ্বনি মিলে যাওয়াকে সন্ধি বলে। যেমন: বিদ্যা + আলয় = বিদ্যালয়।', en: 'Sandhi is when two sounds that sit side by side merge. Example: বিদ্যা + আলয় = বিদ্যালয়.' },
        { bn: 'প্রথম শব্দের শেষ ধ্বনি আর দ্বিতীয় শব্দের প্রথম ধ্বনি মিলেই পরিবর্তন হয়।', en: 'The change happens where the last sound of the first word meets the first sound of the second.' },
        { bn: 'সন্ধির ফলে উচ্চারণ সহজ হয়, শব্দ ছোট ও শ্রুতিমধুর হয়।', en: 'Sandhi makes words easier to say, shorter and nicer to hear.' },
      ],
      narration: {
        bn: 'আচ্ছা, বিদ্যালয় শব্দটা খেয়াল করো। এটা আসলে দুটো শব্দ, বিদ্যা আর আলয়। বিদ্যার শেষে আ, আলয়ের শুরুতেও আ। দুটো আ পাশাপাশি বললে মুখে আটকে যায়, তাই মিলে একটা আ হয়ে গেছে। পাশাপাশি দুটো ধ্বনির এই মিলে যাওয়াকেই বলে সন্ধি। এতে কথা বলা সহজ হয়, আর শব্দটাও শুনতে সুন্দর লাগে।',
        en: 'Look at the word বিদ্যালয়. It is really two words, বিদ্যা and আলয়. বিদ্যা ends in an "aa" sound and আলয় starts with one. Saying two "aa" sounds back to back is clumsy, so they merge into one. This merging of two neighbouring sounds is called sandhi. It makes words easier to say and nicer to hear.',
      },
    },
    {
      type: 'text',
      title: { bn: 'সন্ধি তিন রকম', en: 'Three kinds of sandhi' },
      bullets: [
        { bn: 'স্বরসন্ধি: স্বরের সাথে স্বরের মিলন। হিম + আলয় = হিমালয়।', en: 'Vowel sandhi (স্বরসন্ধি): a vowel joins a vowel. হিম + আলয় = হিমালয়.' },
        { bn: 'ব্যঞ্জনসন্ধি: ব্যঞ্জনের সাথে স্বর বা ব্যঞ্জনের মিলন। দিক্ + অন্ত = দিগন্ত।', en: 'Consonant sandhi (ব্যঞ্জনসন্ধি): a consonant joins a vowel or consonant. দিক্ + অন্ত = দিগন্ত.' },
        { bn: 'বিসর্গসন্ধি: বিসর্গের (ঃ) সাথে স্বর বা ব্যঞ্জনের মিলন। মনঃ + যোগ = মনোযোগ।', en: 'Visarga sandhi (বিসর্গসন্ধি): a visarga (ঃ) joins a vowel or consonant. মনঃ + যোগ = মনোযোগ.' },
      ],
      narration: {
        bn: 'কোন দুটো ধ্বনি মিলছে, তা দেখেই সন্ধি চেনা যায়। দুটোই স্বর হলে স্বরসন্ধি, যেমন হিম আর আলয় মিলে হিমালয়। একটা ব্যঞ্জন থাকলে ব্যঞ্জনসন্ধি, যেমন দিক্ আর অন্ত মিলে দিগন্ত। আর প্রথম শব্দের শেষে বিসর্গ থাকলে বিসর্গসন্ধি, যেমন মনঃ আর যোগ মিলে মনোযোগ। তাহলে প্রশ্ন দেখলেই আগে খোঁজো, মিলনের জায়গায় কী আছে।',
        en: 'You can tell the kind of sandhi from the two sounds that meet. Two vowels: vowel sandhi, like হিম and আলয় making হিমালয়. A consonant involved: consonant sandhi, like দিক্ and অন্ত making দিগন্ত. A visarga at the end of the first word: visarga sandhi, like মনঃ and যোগ making মনোযোগ. So in any question, first look at what sits at the join.',
      },
    },
    {
      type: 'question',
      title: { bn: 'নিজেকে যাচাই করো', en: 'Check yourself' },
      question: {
        stem: { bn: '"দিগন্ত" কোন ধরনের সন্ধি?', en: 'What kind of sandhi is "দিগন্ত"?' },
        options: [{ bn: 'স্বরসন্ধি', en: 'Vowel sandhi' }, { bn: 'ব্যঞ্জনসন্ধি', en: 'Consonant sandhi' }, { bn: 'বিসর্গসন্ধি', en: 'Visarga sandhi' }, { bn: 'খাঁটি বাংলা সন্ধি', en: 'Pure Bangla sandhi' }],
        answer: 1,
        explanation: { bn: 'দিক্ + অন্ত: প্রথম শব্দের শেষে ব্যঞ্জন ক্, তাই ব্যঞ্জনসন্ধি।', en: 'দিক্ + অন্ত: the first word ends in the consonant ক্, so it is consonant sandhi.' },
      },
      narration: { bn: 'দেখো তো পারো কিনা। দিগন্ত কোন সন্ধি?', en: 'Let us see. What kind of sandhi is দিগন্ত?' },
    },
    {
      type: 'text',
      title: { bn: 'স্বরসন্ধি ১: একই রকম স্বর মিলে দীর্ঘ', en: 'Vowel sandhi 1: like vowels become long' },
      bullets: [
        { bn: 'অ/আ + অ/আ = আ (া)। নর + অধম = নরাধম, বিদ্যা + আলয় = বিদ্যালয়।', en: 'অ/আ + অ/আ = আ (া). নর + অধম = নরাধম, বিদ্যা + আলয় = বিদ্যালয়.' },
        { bn: 'ই/ঈ + ই/ঈ = ঈ (ী)। অতি + ইত = অতীত, রবি + ইন্দ্র = রবীন্দ্র।', en: 'ই/ঈ + ই/ঈ = ঈ (ী). অতি + ইত = অতীত, রবি + ইন্দ্র = রবীন্দ্র.' },
        { bn: 'উ/ঊ + উ/ঊ = ঊ (ূ)। মরু + উদ্যান = মরূদ্যান।', en: 'উ/ঊ + উ/ঊ = ঊ (ূ). মরু + উদ্যান = মরূদ্যান.' },
      ],
      narration: {
        bn: 'স্বরসন্ধির সবচেয়ে সহজ নিয়মটা দিয়ে শুরু করি। একই রকম দুটো স্বর মিললে একটা লম্বা স্বর হয়। অ আর অ মিলে আ, যেমন নর আর অধম মিলে নরাধম। ই আর ই মিলে দীর্ঘ ঈ, যেমন রবি আর ইন্দ্র মিলে রবীন্দ্র। উ আর উ মিলে দীর্ঘ ঊ, যেমন মরু আর উদ্যান মিলে মরূদ্যান। মানে, একই স্বর দুবার এলে একবার, কিন্তু লম্বা করে।',
        en: 'Let us start with the easiest vowel rule. When two similar vowels meet, they become one long vowel. অ and অ make আ, as in নর + অধম = নরাধম. ই and ই make a long ঈ, as in রবি + ইন্দ্র = রবীন্দ্র. উ and উ make a long ঊ, as in মরু + উদ্যান = মরূদ্যান. In short, the same vowel twice becomes one, said long.',
      },
    },
    {
      type: 'text',
      title: { bn: 'স্বরসন্ধি ২: অ/আ এর পরে অন্য স্বর', en: 'Vowel sandhi 2: অ/আ before another vowel' },
      bullets: [
        { bn: 'অ/আ + ই/ঈ = এ (ে)। শুভ + ইচ্ছা = শুভেচ্ছা, নর + ইন্দ্র = নরেন্দ্র।', en: 'অ/আ + ই/ঈ = এ (ে). শুভ + ইচ্ছা = শুভেচ্ছা, নর + ইন্দ্র = নরেন্দ্র.' },
        { bn: 'অ/আ + উ/ঊ = ও (ো)। সূর্য + উদয় = সূর্যোদয়।', en: 'অ/আ + উ/ঊ = ও (ো). সূর্য + উদয় = সূর্যোদয়.' },
        { bn: 'অ/আ + এ/ঐ = ঐ (ৈ)। জন + এক = জনৈক।', en: 'অ/আ + এ/ঐ = ঐ (ৈ). জন + এক = জনৈক.' },
      ],
      narration: {
        bn: 'এবার অ বা আ-এর পরে যদি অন্য স্বর আসে। অ আর ই মিলে হয় এ। তাই শুভ আর ইচ্ছা মিলে শুভেচ্ছা। অ আর উ মিলে হয় ও। তাই সূর্য আর উদয় মিলে সূর্যোদয়। আর অ আর এ মিলে হয় ঐ, যেমন জন আর এক মিলে জনৈক। এই তিনটা একসাথে মনে রাখো: ই থেকে এ, উ থেকে ও, এ থেকে ঐ।',
        en: 'Now, what if a different vowel comes after অ or আ? অ and ই make এ, so শুভ + ইচ্ছা = শুভেচ্ছা. অ and উ make ও, so সূর্য + উদয় = সূর্যোদয়. And অ and এ make ঐ, as in জন + এক = জনৈক. Remember the three together: ই becomes এ, উ becomes ও, এ becomes ঐ.',
      },
    },
    {
      type: 'question',
      title: { bn: 'নিজেকে যাচাই করো', en: 'Check yourself' },
      question: {
        stem: { bn: '"সূর্যোদয়" এর সঠিক সন্ধিবিচ্ছেদ কোনটি?', en: 'Which is the correct split of "সূর্যোদয়"?' },
        options: [{ bn: 'সূর্য + দয়', en: 'সূর্য + দয়' }, { bn: 'সূর্যো + দয়', en: 'সূর্যো + দয়' }, { bn: 'সূর্য + উদয়', en: 'সূর্য + উদয়' }, { bn: 'সূর্য + ওদয়', en: 'সূর্য + ওদয়' }],
        answer: 2,
        explanation: { bn: 'অ + উ = ও। সূর্য (শেষে অ) + উদয় = সূর্যোদয়।', en: 'অ + উ = ও. সূর্য (ending in অ) + উদয় = সূর্যোদয়.' },
      },
      narration: { bn: 'সূর্যোদয় ভাঙলে কী পাবে?', en: 'How does সূর্যোদয় split?' },
    },
    {
      type: 'text',
      title: { bn: 'ব্যঞ্জনসন্ধির কয়েকটি নিয়ম', en: 'A few consonant sandhi rules' },
      bullets: [
        { bn: 'ক্/চ্/ট্/ত্/প্ এর পরে স্বর বা কোমল ব্যঞ্জন এলে সেটি নরম হয় (গ্/জ্/ড্/দ্/ব্)। দিক্ + অন্ত = দিগন্ত, বাক্ + দান = বাগ্দান।', en: 'ক্/চ্/ট্/ত্/প্ before a vowel or soft consonant turns soft (গ্/জ্/ড্/দ্/ব্). দিক্ + অন্ত = দিগন্ত, বাক্ + দান = বাগ্দান.' },
        { bn: 'ত্/দ্ এর পরে ল এলে ল্ল হয়। উৎ + লাস = উল্লাস।', en: 'ত্/দ্ before ল becomes ল্ল. উৎ + লাস = উল্লাস.' },
        { bn: 'ম্ এর পরে বর্গীয় বর্ণ এলে সেই বর্গের নাসিক্য হয়, অন্য কিছু এলে অনুস্বার (ং)। সম্ + চয় = সঞ্চয়, সম্ + সার = সংসার।', en: 'ম্ before a consonant of a group becomes that group\'s nasal; before others it becomes ং. সম্ + চয় = সঞ্চয়, সম্ + সার = সংসার.' },
      ],
      narration: {
        bn: 'ব্যঞ্জনসন্ধিতে মূল কথা হলো, পাশের ধ্বনির সাথে মিল রাখতে ব্যঞ্জনটা একটু বদলে যায়। দিক্ বললে শেষে কঠিন ক্, কিন্তু পরে অ এলে মুখ নিজেই নরম করে গ্ বলে, তাই দিগন্ত। উৎ আর লাস একসাথে বললে ত্ গিয়ে ল হয়ে যায়, তাই উল্লাস। আর সম্-এর ম্, পরে চ এলে ঞ, পরে স এলে অনুস্বার। তাই সঞ্চয় আর সংসার। জোরে বলে দেখো, নিয়মগুলো কানেই ধরা পড়বে।',
        en: 'The main idea of consonant sandhi is that a consonant shifts a little to match its neighbour. দিক্ ends in a hard ক্, but before অ your mouth softens it to গ্, giving দিগন্ত. Say উৎ and লাস together and the ত্ turns into ল, giving উল্লাস. And the ম্ in সম্ becomes ঞ before চ and ং before স: সঞ্চয় and সংসার. Say them out loud and you will hear the rules.',
      },
    },
    {
      type: 'text',
      title: { bn: 'বিসর্গসন্ধি আর নিপাতনে সিদ্ধ সন্ধি', en: 'Visarga sandhi and irregular sandhi' },
      bullets: [
        { bn: 'অ-কারের পরে বিসর্গ আর তারপর কোমল ব্যঞ্জন এলে বিসর্গ ও-কার হয়। মনঃ + যোগ = মনোযোগ, তপঃ + বন = তপোবন।', en: 'অ + ঃ before a soft consonant becomes ো. মনঃ + যোগ = মনোযোগ, তপঃ + বন = তপোবন.' },
        { bn: 'ই/উ-কারের পরে বিসর্গ, তারপর কোমল ব্যঞ্জন এলে বিসর্গ র হয়। দুঃ + গতি = দুর্গতি। নিঃ + রোগ = নীরোগ।', en: 'ি/ু + ঃ before a soft consonant becomes র. দুঃ + গতি = দুর্গতি. নিঃ + রোগ = নীরোগ.' },
        { bn: 'কিছু সন্ধি কোনো নিয়ম মানে না। এদের বলে নিপাতনে সিদ্ধ। গো + অক্ষ = গবাক্ষ, বৃহৎ + পতি = বৃহস্পতি, অন্য + অন্য = অন্যান্য।', en: 'Some sandhis follow no rule; they are called নিপাতনে সিদ্ধ (irregular). গো + অক্ষ = গবাক্ষ, বৃহৎ + পতি = বৃহস্পতি, অন্য + অন্য = অন্যান্য.' },
      ],
      narration: {
        bn: 'বিসর্গসন্ধিতে বিসর্গ সাধারণত বদলে ও-কার বা র হয়ে যায়। মনঃ আর যোগ মিলে মনোযোগ, এখানে বিসর্গ হলো ও-কার। দুঃ আর গতি মিলে দুর্গতি, এখানে বিসর্গ হলো র। আর কিছু শব্দ আছে যারা কোনো নিয়মই মানে না, যেমন গবাক্ষ, বৃহস্পতি, অন্যান্য। এদের বলে নিপাতনে সিদ্ধ সন্ধি। এগুলো পরীক্ষায় খুব আসে, তাই আলাদা করে মুখস্থ রাখো।',
        en: 'In visarga sandhi the visarga usually turns into ো or র. মনঃ + যোগ gives মনোযোগ, where the visarga becomes ো. দুঃ + গতি gives দুর্গতি, where it becomes র. Then there are words that follow no rule at all, like গবাক্ষ, বৃহস্পতি and অন্যান্য. These are called নিপাতনে সিদ্ধ. They come up in exams a lot, so learn them as a separate list.',
      },
    },
    {
      type: 'question',
      title: { bn: 'নিজেকে যাচাই করো', en: 'Check yourself' },
      question: {
        stem: { bn: 'কোনটি নিপাতনে সিদ্ধ সন্ধি?', en: 'Which is an irregular (নিপাতনে সিদ্ধ) sandhi?' },
        options: [{ bn: 'হিমালয়', en: 'হিমালয়' }, { bn: 'গবাক্ষ', en: 'গবাক্ষ' }, { bn: 'মনোযোগ', en: 'মনোযোগ' }, { bn: 'সংসার', en: 'সংসার' }],
        answer: 1,
        explanation: { bn: 'গো + অক্ষ নিয়ম মানলে হতো "গবক্ষ" জাতীয় কিছু; প্রচলিত রূপ গবাক্ষ, তাই এটি নিপাতনে সিদ্ধ। বাকিগুলো নিয়ম মেনে হয়েছে।', en: 'By the rules, গো + অক্ষ would not give গবাক্ষ; the accepted form breaks the rule, so it is irregular. The others follow rules.' },
      },
      narration: { bn: 'শেষ প্রশ্ন। কোনটা নিয়ম মানে না?', en: 'Last question. Which one breaks the rules?' },
    },
  ],
}
