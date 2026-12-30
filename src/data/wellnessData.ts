import type { CyclePhase } from '../types/rituchakra';
import { DEFAULT_CHECKLIST } from '../utils/storage';

export const phaseNames: Record<CyclePhase, string> = {
  menstrual: 'Menstrual', follicular: 'Follicular', ovulatory: 'Ovulatory', luteal: 'Luteal',
};

export const phaseMessages: Record<CyclePhase, string> = {
  menstrual: 'Rest gently today — warmth, hydration, and light stretching can help.',
  follicular: 'A fresh chapter — follow your curiosity and build momentum gently.',
  ovulatory: 'Your energy may feel brighter. Make space for connection and movement.',
  luteal: 'Slow down and care for your needs. Small comforts count.',
};

export const foodTips: Record<CyclePhase, { eat: string[]; limit: string[]; drinks: string[] }> = {
  menstrual: { eat: ['Spinach, lentils, chickpeas', 'Pumpkin seeds, dates, beetroot', 'Ginger, turmeric, walnuts'], limit: ['Excess caffeine', 'Very salty snacks', 'Heavy fried foods'], drinks: ['Warm water', 'Ginger-lemon tea', 'Peppermint tea'] },
  follicular: { eat: ['Colorful vegetables', 'Lentils and whole grains', 'Yogurt and berries'], limit: ['Highly processed snacks', 'Excess added sugar'], drinks: ['Water with citrus', 'Green tea', 'Light herbal tea'] },
  ovulatory: { eat: ['Leafy greens', 'Citrus and berries', 'Walnuts and flaxseed'], limit: ['Excess caffeine', 'Very salty packaged foods'], drinks: ['Water', 'Peppermint tea', 'Ginger-lemon tea'] },
  luteal: { eat: ['Bananas and pumpkin seeds', 'Oats and chickpeas', 'Dark chocolate (70%+)'], limit: ['Excess caffeine', 'High-sugar foods', 'Very salty snacks'], drinks: ['Chamomile tea', 'Warm milk with turmeric', 'Ajwain water'] },
};

export interface MenstrualFoodGroup {
  id: string;
  title: string;
  description: string;
  image: string;
  items: { name: string; detail?: string }[];
  tip?: string;
}

export const menstrualFoodGroups: MenstrualFoodGroup[] = [
  {
    id: 'iron-rich',
    title: 'Iron-rich foods',
    description: 'Nourishing sources of dietary iron during your period.',
    image: '/images/food/iron-rich.svg',
    items: [
      { name: 'Spinach & leafy greens', detail: 'methi, amaranth, kale' },
      { name: 'Lentils & legumes', detail: 'moong dal, masoor dal, chickpeas, kidney beans' },
      { name: 'Beetroot', detail: 'juice, grated salad, or lightly cooked' },
      { name: 'Dates & raisins', detail: 'quick, natural energy' },
      { name: 'Jaggery (gur)', detail: 'with roasted peanuts or chana' },
      { name: 'Pumpkin seeds & sesame seeds' },
      { name: 'Eggs or lean chicken/fish', detail: 'for non-vegetarian users' },
    ],
    tip: 'Pair plant-based iron with lemon, orange, or amla to help your body absorb it.',
  },
  {
    id: 'cramp-comfort',
    title: 'Cramp-fighting & anti-inflammatory',
    description: 'Comforting ingredients to work into meals and snacks.',
    image: '/images/food/anti-inflammatory.svg',
    items: [
      { name: 'Ginger', detail: 'freshly grated in tea or warm meals' },
      { name: 'Turmeric', detail: 'haldi milk or golden milk before bed' },
      { name: 'Bananas', detail: 'potassium supports fluid balance and muscle function' },
      { name: 'Walnuts & flaxseeds', detail: 'sources of omega-3 fats' },
      { name: 'Dark chocolate', detail: '70%+ cocoa' },
      { name: 'Almonds & cashews', detail: 'healthy fats and magnesium' },
      { name: 'Curd / yogurt', detail: 'probiotics for gentle digestion' },
    ],
  },
  {
    id: 'hydrating',
    title: 'Hydrating fruits & vegetables',
    description: 'Fresh produce and steady-energy foods for everyday comfort.',
    image: '/images/food/hydrating.svg',
    items: [
      { name: 'Cucumber & watermelon', detail: 'water-rich choices' },
      { name: 'Papaya & oranges', detail: 'light, vitamin-rich fruits' },
      { name: 'Sweet potato & oats', detail: 'steady energy' },
    ],
  },
  {
    id: 'warm-drinks',
    title: 'Warm & soothing drinks',
    description: 'Sip slowly and choose what feels soothing to you.',
    image: '/images/food/warm-drinks.svg',
    items: [
      { name: 'Warm water', detail: 'sipped throughout the day' },
      { name: 'Ginger-lemon tea' },
      { name: 'Chamomile tea', detail: 'a calming choice before sleep' },
      { name: 'Peppermint tea', detail: 'may ease bloating and stomach discomfort' },
      { name: 'Ajwain (carom) or jeera (cumin) water', detail: 'traditional comfort for gas and cramps' },
    ],
  },
  {
    id: 'limit',
    title: 'Limit or avoid',
    description: 'Some people find these can worsen cramps, bloating, or discomfort.',
    image: '/images/food/limit.svg',
    items: [
      { name: 'Excess caffeine', detail: 'strong coffee and energy drinks may increase anxiety and tighten blood vessels' },
      { name: 'Very salty or packaged snacks', detail: 'chips, instant noodles, pickles; may increase water retention and bloating' },
      { name: 'Heavy, deep-fried foods', detail: 'can be harder to digest and may trigger sluggishness' },
      { name: 'High-sugar desserts & sodas', detail: 'can cause quick energy spikes followed by mood crashes' },
      { name: 'Very cold or icy drinks', detail: 'some people find warm liquids more soothing during cramps' },
    ],
  },
];

export const yogaPoses = [
  { id: 'child', name: "Child's Pose", sanskrit: 'Balasana', benefit: 'Softens lower-back tension and invites rest.', duration: 60, steps: ['Kneel with knees comfortably apart.', 'Fold forward and rest your forehead on a cushion.', 'Reach arms forward or relax them beside you; breathe slowly.'] },
  { id: 'cat-cow', name: 'Cat-Cow Stretch', sanskrit: 'Marjaryasana–Bitilasana', benefit: 'Gently eases pelvic and spine stiffness.', duration: 60, steps: ['Come to hands and knees with wrists under shoulders.', 'Inhale, soften your belly and lift your gaze.', 'Exhale, round your back gently; repeat at your pace.'] },
  { id: 'legs-wall', name: 'Legs Up the Wall', sanskrit: 'Viparita Karani', benefit: 'A restorative pause for tired or heavy legs.', duration: 120, steps: ['Sit close beside a wall, then lower onto your back.', 'Rest your legs up the wall, knees softly relaxed.', 'Stay for a few easy breaths; come down slowly.'] },
  { id: 'twist', name: 'Supine Spinal Twist', sanskrit: 'Supta Matsyendrasana', benefit: 'Releases lower-back tightness with gentle rotation.', duration: 60, steps: ['Lie on your back and draw one knee toward your chest.', 'Guide the knee across your body without forcing it.', 'Keep both shoulders relaxed; repeat on the other side.'] },
  { id: 'butterfly', name: 'Butterfly Pose', sanskrit: 'Baddha Konasana', benefit: 'Encourages a relaxed, comfortable hip opening.', duration: 60, steps: ['Sit tall with the soles of your feet together.', 'Hold your ankles and let your knees relax outward.', 'Stay upright or lean forward slightly if comfortable.'] },
];

export const sleepPositions = [
  { id: 'fetal', name: 'Fetal Position', benefit: 'May ease pressure across the abdomen.', pillow: 'Use a supportive pillow under your head; keep knees gently bent.', bestFor: 'Cramps, comfort' },
  { id: 'supine-knees', name: 'Supine with Pillow Under Knees', benefit: 'Can help the lower back feel more supported.', pillow: 'Place one pillow beneath both knees while lying on your back.', bestFor: 'Back ache, tension' },
  { id: 'side-pillow', name: 'Side-Lying with Pillow Between Knees', benefit: 'Supports a more neutral hip and spine position.', pillow: 'Keep a pillow between knees and ankles to align the legs.', bestFor: 'Pelvic comfort, rest' },
  { id: 'elevated', name: 'Slightly Elevated Upper Body', benefit: 'A gentle incline may feel more comfortable with bloating.', pillow: 'Support the upper back with a wedge or stacked pillows.', bestFor: 'Bloating, nausea' },
];

export const remedies = [
  { title: 'Heat Therapy', description: 'Rest a comfortably warm (not hot) pack on your lower abdomen or back for 15 minutes.' },
  { title: 'Gentle Self-Massage', description: 'Use warm sesame or coconut oil for soft, circular lower-abdomen massage.' },
  { title: 'Rest & Hydration', description: 'Sip water and choose a quiet, comfortable rest break.' },
];

export const defaultComfortChecklist = DEFAULT_CHECKLIST;
export const moods = ['Happy', 'Calm', 'Tired', 'Irritable', 'Anxious', 'Emotional', 'Energetic', 'Low'];
export const symptoms = ['Cramps', 'Bloating', 'Backache', 'Headache', 'Acne', 'Cravings', 'Breast tenderness', 'Nausea'];
export const defaultMeds = ['Iron', 'Magnesium', 'Painkiller', 'Multivitamin'];
