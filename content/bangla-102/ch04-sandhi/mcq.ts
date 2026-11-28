import type { Bi, McqSrc } from '../../types'

// 15 original MCQs: 12 single-answer, 3 multiple-completion (বহুপদী সমাপ্তিসূচক).
// Options are Bangla words in both versions; stems and explanations are translated.

const same = (s: string): Bi => ({ bn: s, en: s })
const o4 = (a: string, b: string, c: string, d: string): [Bi, Bi, Bi, Bi] => [same(a), same(b), same(c), same(d)]
const MC_OPTS: [Bi, Bi, Bi, Bi] = [
  { bn: 'i ও ii', en: 'i and ii' }, { bn: 'i ও iii', en: 'i and iii' },
  { bn: 'ii ও iii', en: 'ii and iii' }, { bn: 'i, ii ও iii', en: 'i, ii and iii' },
]
const TYPES: [Bi, Bi, Bi, Bi] = [
  { bn: 'স্বরসন্ধি', en: 'Vowel sandhi' }, { bn: 'ব্যঞ্জনসন্ধি', en: 'Consonant sandhi' },
  { bn: 'বিসর্গসন্ধি', en: 'Visarga sandhi' }, { bn: 'নিপাতনে সিদ্ধ', en: 'Irregular (নিপাতনে সিদ্ধ)' },
]

export const mcqs: McqSrc[] = [
  {
    key: 'q01', subtype: 'single', difficulty: 1, tags: ['definition'],
    stem: { bn: 'সন্ধির প্রধান উদ্দেশ্য কী?', en: 'What is the main purpose of sandhi?' },
    options: [{ bn: 'শব্দের অর্থ বদলানো', en: 'To change the meaning' }, { bn: 'উচ্চারণ সহজ ও শ্রুতিমধুর করা', en: 'To make speech easier and pleasant' }, { bn: 'নতুন বর্ণ তৈরি করা', en: 'To create new letters' }, { bn: 'বাক্য ছোট করা', en: 'To shorten sentences' }], answer: 1,
    explanation: { bn: 'সন্ধিতে ধ্বনি মিলে উচ্চারণ সহজ হয় এবং শব্দ শুনতে সুন্দর লাগে।', en: 'Sounds merge so that words are easier to say and sound pleasant.' },
  },
  {
    key: 'q02', subtype: 'single', difficulty: 1, tags: ['vowel'],
    stem: { bn: '"হিমালয়" এর সন্ধিবিচ্ছেদ কোনটি?', en: 'Split "হিমালয়".' },
    options: o4('হিম + লয়', 'হিমা + আলয়', 'হিম + আলয়', 'হি + মালয়'), answer: 2,
    explanation: { bn: 'অ + আ = আ। হিম + আলয় = হিমালয়।', en: 'অ + আ = আ. হিম + আলয় = হিমালয়.' },
  },
  {
    key: 'q03', subtype: 'single', difficulty: 1, tags: ['vowel'],
    stem: { bn: '"শুভ + ইচ্ছা" মিলে কী হয়?', en: 'What does "শুভ + ইচ্ছা" make?' },
    options: o4('শুভিচ্ছা', 'শুভেচ্ছা', 'শুভীচ্ছা', 'শুভৈচ্ছা'), answer: 1,
    explanation: { bn: 'অ + ই = এ। তাই শুভেচ্ছা।', en: 'অ + ই = এ, so শুভেচ্ছা.' },
  },
  {
    key: 'q04', subtype: 'single', difficulty: 2, tags: ['vowel'],
    stem: { bn: '"রবীন্দ্র" শব্দে কোন দুটি স্বর মিলেছে?', en: 'Which two vowels join in "রবীন্দ্র"?' },
    options: o4('অ + ই', 'ই + ই', 'ই + এ', 'আ + ই'), answer: 1,
    explanation: { bn: 'রবি (শেষে ই) + ইন্দ্র (শুরুতে ই) = ঈ। রবীন্দ্র।', en: 'রবি (ends in ই) + ইন্দ্র (starts with ই) = ঈ. রবীন্দ্র.' },
  },
  {
    key: 'q05', subtype: 'single', difficulty: 2, tags: ['vowel'],
    stem: { bn: '"জনৈক" এর সন্ধিবিচ্ছেদ কোনটি?', en: 'Split "জনৈক".' },
    options: o4('জন + নৈক', 'জনৈ + ক', 'জন + এক', 'জনা + ঐক'), answer: 2,
    explanation: { bn: 'অ + এ = ঐ। জন + এক = জনৈক।', en: 'অ + এ = ঐ. জন + এক = জনৈক.' },
  },
  {
    key: 'q06', subtype: 'single', difficulty: 2, tags: ['vowel', 'ya-phala'],
    stem: { bn: '"অত্যন্ত" শব্দটি কোন নিয়মে গঠিত?', en: 'Which rule forms "অত্যন্ত"?' },
    options: o4('ই + অ = য-ফলা', 'অ + অ = আ', 'উ + অ = ব-ফলা', 'এ + অ = অয়'), answer: 0,
    explanation: { bn: 'অতি + অন্ত: ই এর পরে অন্য স্বর এলে ই হয় য-ফলা (্য)। অত্যন্ত।', en: 'অতি + অন্ত: ই before a different vowel becomes য-ফলা (্য). অত্যন্ত.' },
  },
  {
    key: 'q07', subtype: 'single', difficulty: 3, tags: ['vowel', 'ay-av'],
    stem: { bn: '"নয়ন" এর সন্ধিবিচ্ছেদ কোনটি?', en: 'Split "নয়ন".' },
    options: o4('নয় + অন', 'নে + অন', 'ন + য়ন', 'নৈ + অন'), answer: 1,
    explanation: { bn: 'এ + অ = অয়। নে + অন = নয়ন। (একইভাবে পো + অন = পবন।)', en: 'এ + অ = অয়. নে + অন = নয়ন. (Likewise পো + অন = পবন.)' },
  },
  {
    key: 'q08', subtype: 'single', difficulty: 2, tags: ['consonant'],
    stem: { bn: '"উল্লাস" এর সন্ধিবিচ্ছেদ কোনটি?', en: 'Split "উল্লাস".' },
    options: o4('উল্ + লাস', 'উৎ + লাস', 'উ + ল্লাস', 'উদ্ + আস'), answer: 1,
    explanation: { bn: 'ত্ এর পরে ল এলে ত্ হয় ল্। উৎ + লাস = উল্লাস।', en: 'ত্ before ল becomes ল্. উৎ + লাস = উল্লাস.' },
  },
  {
    key: 'q09', subtype: 'single', difficulty: 3, tags: ['consonant'],
    stem: { bn: '"সঞ্চয়" শব্দে ম্ কেন ঞ হয়েছে?', en: 'Why does ম্ become ঞ in "সঞ্চয়"?' },
    options: [
      { bn: 'পরে স আছে বলে', en: 'Because স follows' },
      { bn: 'পরে চ-বর্গের বর্ণ আছে বলে', en: 'Because a চ-group letter follows' },
      { bn: 'এটি নিপাতনে সিদ্ধ', en: 'It is irregular' },
      { bn: 'পরে স্বরবর্ণ আছে বলে', en: 'Because a vowel follows' },
    ], answer: 1,
    explanation: { bn: 'ম্ এর পরে বর্গীয় বর্ণ এলে সেই বর্গের নাসিক্য হয়। চ এর বর্গের নাসিক্য ঞ।', en: 'Before a letter of a group, ম্ becomes that group\'s nasal. The nasal of the চ group is ঞ.' },
  },
  {
    key: 'q10', subtype: 'single', difficulty: 2, tags: ['visarga'],
    stem: { bn: '"মনোযোগ" কোন সন্ধির উদাহরণ?', en: '"মনোযোগ" is an example of which sandhi?' },
    options: TYPES, answer: 2,
    explanation: { bn: 'মনঃ + যোগ: বিসর্গ ও-কার হয়েছে, তাই বিসর্গসন্ধি।', en: 'মনঃ + যোগ: the visarga became ো, so it is visarga sandhi.' },
  },
  {
    key: 'q11', subtype: 'single', difficulty: 3, tags: ['visarga'],
    stem: { bn: '"দুর্গতি" এর সন্ধিবিচ্ছেদ কোনটি?', en: 'Split "দুর্গতি".' },
    options: o4('দুর্ + গতি', 'দু + গতি', 'দুঃ + গতি', 'দূর + গতি'), answer: 2,
    explanation: { bn: 'উ-কারের পরে বিসর্গ, তারপর কোমল ব্যঞ্জন গ: বিসর্গ হয় র। দুঃ + গতি = দুর্গতি।', en: 'ু + ঃ before the soft consonant গ: the visarga becomes র. দুঃ + গতি = দুর্গতি.' },
  },
  {
    key: 'q12', subtype: 'single', difficulty: 3, tags: ['irregular'],
    stem: { bn: '"বৃহস্পতি" কোন ধরনের সন্ধি?', en: 'What kind of sandhi is "বৃহস্পতি"?' },
    options: TYPES, answer: 3,
    explanation: { bn: 'বৃহৎ + পতি কোনো নিয়মে বৃহস্পতি হয় না, তাই এটি নিপাতনে সিদ্ধ।', en: 'No rule turns বৃহৎ + পতি into বৃহস্পতি, so it is irregular.' },
  },
  {
    key: 'q13', subtype: 'multi_completion', difficulty: 2, tags: ['vowel'],
    stem: {
      bn: 'স্বরসন্ধির উদাহরণ—\n\ni. বিদ্যালয়\n\nii. সূর্যোদয়\n\niii. দিগন্ত\n\nনিচের কোনটি সঠিক?',
      en: 'Examples of vowel sandhi:\n\ni. বিদ্যালয়\n\nii. সূর্যোদয়\n\niii. দিগন্ত\n\nWhich is correct?',
    },
    options: MC_OPTS, answer: 0,
    explanation: { bn: 'দিগন্ত (দিক্ + অন্ত) ব্যঞ্জনসন্ধি। বাকি দুটি স্বরসন্ধি।', en: 'দিগন্ত (দিক্ + অন্ত) is consonant sandhi. The other two are vowel sandhi.' },
  },
  {
    key: 'q14', subtype: 'multi_completion', difficulty: 3, tags: ['irregular'],
    stem: {
      bn: 'নিপাতনে সিদ্ধ সন্ধি—\n\ni. গবাক্ষ\n\nii. অন্যান্য\n\niii. নরাধম\n\nনিচের কোনটি সঠিক?',
      en: 'Irregular (নিপাতনে সিদ্ধ) sandhi:\n\ni. গবাক্ষ\n\nii. অন্যান্য\n\niii. নরাধম\n\nWhich is correct?',
    },
    options: MC_OPTS, answer: 0,
    explanation: { bn: 'নরাধম (নর + অধম) নিয়ম মেনে অ + অ = আ। গবাক্ষ ও অন্যান্য নিপাতনে সিদ্ধ।', en: 'নরাধম (নর + অধম) follows অ + অ = আ. গবাক্ষ and অন্যান্য are irregular.' },
  },
  {
    key: 'q15', subtype: 'multi_completion', difficulty: 3, tags: ['visarga'],
    stem: {
      bn: 'বিসর্গ ও-কার হয়েছে—\n\ni. তপোবন\n\nii. মনোযোগ\n\niii. নীরোগ\n\nনিচের কোনটি সঠিক?',
      en: 'The visarga has become ো in:\n\ni. তপোবন\n\nii. মনোযোগ\n\niii. নীরোগ\n\nWhich is correct?',
    },
    options: MC_OPTS, answer: 0,
    explanation: { bn: 'তপঃ + বন ও মনঃ + যোগে বিসর্গ ও-কার। নিঃ + রোগে বিসর্গ লোপ পেয়ে ই দীর্ঘ (ঈ) হয়েছে।', en: 'In তপঃ + বন and মনঃ + যোগ the visarga becomes ো. In নিঃ + রোগ the visarga drops and ই becomes long ঈ.' },
  },
]
