/**
 * Short symptom guides. Each becomes its own page at /symptoms/<slug>,
 * written for Indian searches like "hot flushes treatment Bangalore".
 *
 * PLACEHOLDER: every guide must be reviewed and signed off by a Hervana
 * doctor before launch. Set `reviewedBy` once that's done.
 */
export interface Guide {
  slug: string;
  title: string;      // H1
  search: string;     // SEO title phrase
  summary: string;    // meta description and intro
  what: string;
  why: string;
  help: string[];
  when: string;
  expert: 'obgyn' | 'nutrition' | 'counselling' | 'physio';
  reviewedBy: string;
}

export const guides: Guide[] = [
  {
    slug: 'hot-flushes',
    title: 'Hot flushes and night sweats',
    search: 'Hot flushes and night sweats: causes and treatment in Bengaluru',
    summary: 'Sudden heat, a flushed face, waking up drenched. Hot flushes are one of the most common signs of perimenopause, and they can be treated.',
    what: 'A sudden wave of heat across the chest, neck and face, often with sweating and a racing heart. At night they are called night sweats and can wreck your sleep.',
    why: 'Falling and fluctuating oestrogen affects the part of the brain that controls body temperature. Spicy food, alcohol, stress and warm rooms can make them worse.',
    help: ['Hormone therapy (HRT) where suitable, or non-hormonal medicines', 'Cotton layers, a cool bedroom, cutting back on triggers', 'Strength training and steady sleep routines', 'Breathing techniques that shorten an episode'],
    when: 'If flushes are frequent, disturb sleep, or come with palpitations or unexplained weight loss, see a doctor.',
    expert: 'obgyn',
    reviewedBy: '',
  },
  {
    slug: 'poor-sleep',
    title: 'Poor sleep in perimenopause',
    search: 'Sleep problems in perimenopause and menopause',
    summary: 'Lying awake at 3 am is not just stress. Hormone changes in your 40s can disturb sleep, and there is a lot that helps.',
    what: 'Trouble falling asleep, waking often, or waking too early and not getting back to sleep.',
    why: 'Lower oestrogen and progesterone affect sleep quality and temperature. Night sweats, a busy mind and bladder changes add to it.',
    help: ['Treating night sweats at the root', 'A simple wind-down routine and fixed wake time', 'Counselling or CBT for insomnia', 'Moving dinner and tea or coffee earlier'],
    when: 'If poor sleep lasts more than a few weeks or affects your mood and work, talk to a doctor.',
    expert: 'obgyn',
    reviewedBy: '',
  },
  {
    slug: 'mood-changes',
    title: 'Mood changes and anxiety',
    search: 'Mood swings and anxiety in menopause: support in Bengaluru',
    summary: 'Snapping at the family, sudden anxiety, low days out of nowhere. Mood changes in midlife are real, common and treatable.',
    what: 'Irritability, anxiety, low mood, tearfulness or feeling unlike yourself, sometimes for the first time in your life.',
    why: 'Hormone swings affect brain chemicals that steady mood. Poor sleep, caring for parents and children, and work pressure pile on.',
    help: ['Talking to a counsellor who understands midlife', 'Hormone therapy where suitable', 'Regular exercise, especially strength training', 'Community: hearing that others feel it too'],
    when: 'If you feel hopeless, or have thoughts of harming yourself, please reach out today. Call Tele-MANAS on 14416 (free, 24 hours) or go to your nearest hospital.',
    expert: 'counselling',
    reviewedBy: '',
  },
  {
    slug: 'joint-aches',
    title: 'Joint aches and stiffness',
    search: 'Joint pain in menopause: physiotherapy and strength training',
    summary: 'Stiff knees in the morning, aching shoulders, sore hands. Oestrogen helps protect joints, so midlife aches are common.',
    what: 'Aching, stiffness or swelling in knees, hips, hands, shoulders or back, often worse in the morning.',
    why: 'Lower oestrogen affects joints, muscles and bone. Muscle loss after 40 puts more load on joints.',
    help: ['Physiotherapy assessment and a plan', 'Coached strength training to rebuild muscle', 'Food rich in protein, calcium and vitamin D', 'Checking vitamin D and bone density'],
    when: 'See a doctor for hot, red or very swollen joints, or pain after a fall.',
    expert: 'physio',
    reviewedBy: '',
  },
  {
    slug: 'irregular-periods',
    title: 'Irregular periods in your 40s',
    search: 'Irregular periods in your 40s: is it perimenopause?',
    summary: 'Shorter cycles, heavier flow, skipped months. Changing periods are often the first sign of perimenopause.',
    what: 'Cycles that get shorter or longer, heavier or lighter, or periods that skip months.',
    why: 'In perimenopause, ovulation becomes less regular and hormone levels swing.',
    help: ['A gynaecology review to rule out other causes', 'Treatment for heavy bleeding and low iron', 'Tracking your cycle to see the pattern'],
    when: 'See a doctor for very heavy bleeding, bleeding between periods or after sex, or any bleeding a year after your last period.',
    expert: 'obgyn',
    reviewedBy: '',
  },
  {
    slug: 'brain-fog',
    title: 'Brain fog and forgetfulness',
    search: 'Brain fog in menopause: memory and focus',
    summary: 'Walking into a room and forgetting why. Losing words mid-sentence. Brain fog in perimenopause is common and usually improves.',
    what: 'Trouble concentrating, forgetting words or names, and feeling slower than usual.',
    why: 'Oestrogen supports memory and focus. Poor sleep and stress make it worse.',
    help: ['Better sleep, which helps most', 'Hormone therapy where suitable', 'Exercise and steady blood sugar', 'Checking thyroid, B12 and iron'],
    when: 'See a doctor if memory problems are getting steadily worse or worry your family.',
    expert: 'obgyn',
    reviewedBy: '',
  },
];
