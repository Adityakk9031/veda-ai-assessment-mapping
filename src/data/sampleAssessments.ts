import { AssessmentResult, QuestionItem } from '../lib/types';

function toBase64Svg(svg: string): string {
  const clean = svg.trim();
  if (typeof Buffer !== 'undefined') {
    return `data:image/svg+xml;base64,${Buffer.from(clean, 'utf-8').toString('base64')}`;
  }
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`;
}

// Handwritten Answer Sheet Page 1 (Biology - Photosynthesis & Diagram)
export function generateBiologyAnswerSheetPage1(): string {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1130" width="800" height="1130" style="background:#fffdfa; font-family: 'Caveat', 'Segoe Print', 'Comic Sans MS', cursive, sans-serif; color: #1e3a8a;">
  <!-- Notebook Lines -->
  <defs>
    <pattern id="bio-lines1" width="100%" height="28" patternUnits="userSpaceOnUse">
      <line x1="0" y1="27" x2="800" y2="27" stroke="#e2e8f0" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="800" height="1130" fill="#fffdfa" />
  <rect width="800" height="1130" fill="url(#bio-lines1)" />
  <line x1="75" y1="0" x2="75" y2="1130" stroke="#fca5a5" stroke-width="1.5" />
  <line x1="78" y1="0" x2="78" y2="1130" stroke="#fca5a5" stroke-width="0.5" />

  <!-- Q1 Answer -->
  <text x="25" y="65" font-size="20" font-weight="bold" fill="#1e3a8a">Q1.</text>
  <text x="88" y="65" font-size="19" fill="#1e3a8a">Photosynthesis is the process used by green plants and some other organisms</text>
  <text x="88" y="93" font-size="19" fill="#1e3a8a">to convert light energy into chemical energy.</text>

  <!-- Chemical Equation Box -->
  <g transform="translate(88, 112)">
    <rect x="0" y="0" width="580" height="42" fill="#f8fafc" stroke="#1e3a8a" stroke-width="1.5" rx="4" />
    <text x="20" y="27" font-size="17" font-weight="bold" fill="#1e3a8a">6CO2 + 6H2O  &#x2500;&#x2500;&#x2500;&#x2500;(Light / Chlorophyll)&#x2500;&#x2500;&#x2500;&#x2500;&gt;  C6H12O6 + 6O2</text>
  </g>

  <!-- Plant Diagram -->
  <g transform="translate(180, 170)">
    <!-- Sun -->
    <circle cx="160" cy="35" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5" />
    <!-- Sun rays -->
    <line x1="160" y1="5" x2="160" y2="0" stroke="#ca8a04" stroke-width="1.5" />
    <line x1="160" y1="65" x2="160" y2="70" stroke="#ca8a04" stroke-width="1.5" />
    <line x1="130" y1="35" x2="125" y2="35" stroke="#ca8a04" stroke-width="1.5" />
    <line x1="190" y1="35" x2="195" y2="35" stroke="#ca8a04" stroke-width="1.5" />
    <text x="195" y="40" font-size="15" fill="#ca8a04" font-weight="bold">Sunlight</text>

    <!-- Stem & Leaves -->
    <path d="M 160 80 Q 160 140 160 190" stroke="#15803d" stroke-width="4" fill="none" />
    <!-- Left Leaf -->
    <path d="M 160 120 C 110 110 100 130 110 145 C 130 150 150 135 160 130 Z" fill="#86efac" stroke="#15803d" stroke-width="1.5" />
    <!-- Right Leaf -->
    <path d="M 160 110 C 210 100 220 120 210 135 C 190 140 170 125 160 120 Z" fill="#86efac" stroke="#15803d" stroke-width="1.5" />

    <!-- Labels -->
    <text x="25" y="125" font-size="15" fill="#1e3a8a" font-weight="bold">Carbon dioxide &#x2500;&#x2500;&gt;</text>
    <text x="225" y="125" font-size="15" fill="#1e3a8a" font-weight="bold">&#x2500;&#x2500;&gt; Oxygen</text>

    <!-- Ground Line & Roots -->
    <line x1="80" y1="190" x2="240" y2="190" stroke="#78350f" stroke-width="2" />
    <path d="M 160 190 Q 140 220 130 240 M 160 190 Q 160 230 160 250 M 160 190 Q 180 220 190 240" stroke="#92400e" stroke-width="2" fill="none" />
    <text x="145" y="270" font-size="15" fill="#1e3a8a" font-weight="bold">&#x2500;&#x2500;&gt; Water</text>
  </g>

  <!-- Q2 Answer -->
  <text x="25" y="450" font-size="20" font-weight="bold" fill="#1e3a8a">Q2.</text>
  <text x="88" y="450" font-size="19" fill="#1e3a8a">The process mainly occurs in the chloroplast of the plant cell. It has</text>
  <text x="88" y="478" font-size="19" fill="#1e3a8a">two main stages:</text>
  <text x="88" y="506" font-size="19" fill="#1e3a8a">1. Light reaction &#x2013; Captures light energy.</text>
  <text x="88" y="534" font-size="19" fill="#1e3a8a">2. Dark reaction &#x2013; Uses energy to make glucose.</text>

  <!-- Q3 Answer -->
  <text x="25" y="610" font-size="20" font-weight="bold" fill="#1e3a8a">Q3.</text>
  <text x="88" y="610" font-size="19" fill="#1e3a8a">Chlorophyll is the primary green pigment in chloroplasts that absorbs sunlight</text>
  <text x="88" y="638" font-size="19" fill="#1e3a8a">(mainly blue and red wavelengths) and drives the photolysis of water molecules.</text>

  <!-- Q4 Answer -->
  <text x="25" y="710" font-size="20" font-weight="bold" fill="#1e3a8a">Q4.</text>
  <text x="88" y="710" font-size="19" fill="#1e3a8a">Blood flows: Right Atrium &gt; Tricuspid Valve &gt; Right Ventricle &gt; Pulmonary Valve</text>
  <text x="88" y="738" font-size="19" fill="#1e3a8a">&gt; Lungs &gt; Left Atrium &gt; Bicuspid (Mitral) Valve &gt; Left Ventricle &gt; Aortic Valve &gt; Aorta.</text>

  <!-- Q5 Answer -->
  <text x="25" y="810" font-size="20" font-weight="bold" fill="#1e3a8a">Q5.</text>
  <text x="88" y="810" font-size="19" fill="#1e3a8a">Alveoli have ultra-thin moist walls surrounded by a dense capillary network.</text>
  <text x="88" y="838" font-size="19" fill="#1e3a8a">Oxygen diffuses across alveolar membrane into blood, while CO2 diffuses out.</text>
</svg>
`;
  return toBase64Svg(svg);
}

// Handwritten Answer Sheet Page 2 (Biology)
export function generateBiologyAnswerSheetPage2(): string {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1130" width="800" height="1130" style="background:#fffdfa; font-family: 'Caveat', 'Segoe Print', 'Comic Sans MS', cursive, sans-serif; color: #1e3a8a;">
  <defs>
    <pattern id="bio-lines2" width="100%" height="28" patternUnits="userSpaceOnUse">
      <line x1="0" y1="27" x2="800" y2="27" stroke="#e2e8f0" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="800" height="1130" fill="#fffdfa" />
  <rect width="800" height="1130" fill="url(#bio-lines2)" />
  <line x1="75" y1="0" x2="75" y2="1130" stroke="#fca5a5" stroke-width="1.5" />
  <line x1="78" y1="0" x2="78" y2="1130" stroke="#fca5a5" stroke-width="0.5" />

  <!-- Q6 Answer -->
  <text x="25" y="65" font-size="20" font-weight="bold" fill="#1e3a8a">Q6.</text>
  <text x="88" y="65" font-size="19" fill="#1e3a8a">Human Digestive System: Bile is produced in the Liver and stored in the Gallbladder.</text>
  <text x="88" y="93" font-size="19" fill="#1e3a8a">It is secreted into the Duodenum (small intestine) for fat emulsification.</text>

  <!-- Q7 Answer -->
  <text x="25" y="160" font-size="20" font-weight="bold" fill="#1e3a8a">Q7.</text>
  <text x="88" y="160" font-size="19" fill="#1e3a8a">Nephron structure: Bowman's capsule encapsulates Glomerulus (ultrafiltration),</text>
  <text x="88" y="188" font-size="19" fill="#1e3a8a">followed by PCT (reabsorption of glucose/ions), Loop of Henle, DCT, and Collecting Duct.</text>

  <!-- Q8 Answer -->
  <text x="25" y="255" font-size="20" font-weight="bold" fill="#1e3a8a">Q8.</text>
  <text x="88" y="255" font-size="19" fill="#1e3a8a">Palisade mesophyll: Columnar, packed with chloroplasts near upper surface for light capture.</text>
  <text x="88" y="283" font-size="19" fill="#1e3a8a">Spongy mesophyll: Loosely packed with air spaces for efficient gaseous exchange.</text>

  <!-- Q9 Answer -->
  <text x="25" y="350" font-size="20" font-weight="bold" fill="#1e3a8a">Q9.</text>
  <text x="88" y="350" font-size="19" fill="#1e3a8a">Transpiration: Loss of water vapor from aerial parts of plants (stomata).</text>
  <text x="88" y="378" font-size="19" fill="#1e3a8a">Functions: 1. Generates transpirational pull for sap ascent; 2. Cooling effect on leaves.</text>

  <!-- Q10 Answer -->
  <text x="25" y="445" font-size="20" font-weight="bold" fill="#1e3a8a">Q10.</text>
  <text x="88" y="445" font-size="19" fill="#1e3a8a">Xylem Adaptations: Hollow lumen without cytoplasm (minimizes resistance) and</text>
  <text x="88" y="473" font-size="19" fill="#1e3a8a">lignified walls preventing collapse under negative pressure.</text>

  <!-- Q11 (a) Answer -->
  <text x="20" y="545" font-size="20" font-weight="bold" fill="#1e3a8a">11 (a)</text>
  <text x="88" y="545" font-size="19" fill="#1e3a8a">Plant A received optimum sunlight, leading to broad healthy green leaves via photosynthesis.</text>
  <text x="88" y="573" font-size="19" fill="#1e3a8a">Plant B shows etiolation (elongated stems, pale yellow leaves due to lack of chlorophyll).</text>

  <!-- Q11 (b) Answer -->
  <text x="20" y="640" font-size="20" font-weight="bold" fill="#1e3a8a">11 (b)</text>
  <text x="88" y="640" font-size="19" fill="#1e3a8a">Practical measure: Transfer Plant B gradually to indirect sunlight and ensure regular</text>
  <text x="88" y="668" font-size="19" fill="#1e3a8a">watering with balanced nitrogen/magnesium nutrients to trigger chlorophyll synthesis.</text>

  <!-- Q12 Answer -->
  <text x="25" y="740" font-size="20" font-weight="bold" fill="#1e3a8a">Q12.</text>
  <text x="88" y="740" font-size="19" fill="#1e3a8a">Calorie intake calculation: Total breakfast calories = 450 kcal. Carbohydrates provide</text>
  <text x="88" y="768" font-size="19" fill="#1e3a8a">immediate energy, proteins support cellular repair, and healthy fats maintain satiety.</text>

  <!-- Q13 Answer -->
  <text x="25" y="840" font-size="20" font-weight="bold" fill="#1e3a8a">Q13.</text>
  <text x="88" y="840" font-size="19" fill="#1e3a8a">Germinating seed respiration: Rapid cellular respiration to generate ATP for cell division.</text>
  <text x="88" y="868" font-size="19" fill="#1e3a8a">CO2 production increases with temperature up to optimum enzyme threshold.</text>
</svg>
`;
  return toBase64Svg(svg);
}

export const FIGMA_BIOLOGY_ASSESSMENT: AssessmentResult = {
  id: 'figma-biology-exam',
  title: 'Biology & Life Processes Unit Assessment',
  studentName: 'Madhur Rastogi',
  rollNumber: 'DPS-10B-22',
  subject: 'Biology / Life Sciences',
  totalMaxMarks: 45,
  totalAwardedMarks: 39,
  questionPaperPages: [generateBiologyAnswerSheetPage1()],
  answerSheetPages: [
    generateBiologyAnswerSheetPage1(),
    generateBiologyAnswerSheetPage2(),
  ],
  questions: [
    {
      id: 'q1',
      orderIndex: 1,
      questionNumber: '1',
      section: 'Section A',
      text: 'Which blood vessel carries blood away from the heart?',
      maxMarks: 2,
      status: 'mapped',
      studentAnswerText:
        'Photosynthesis is the process used by green plants and some other organisms to convert light energy into chemical energy. 6CO2 + 6H2O -> C6H12O6 + 6O2.',
      awardedMarks: 2,
      evaluation: 'correct',
      confidenceScore: 98,
      aiFeedback:
        'Correct answer. Full marks awarded for definition and balanced chemical equation.',
      answerRegions: [
        {
          pageNumber: 1,
          bbox: { ymin: 2.6, xmin: 1.8, ymax: 42.0, xmax: 98.2 },
          segmentLabel: 'Q1 Answer & Diagram',
        },
      ],
    },
    {
      id: 'q2',
      orderIndex: 2,
      questionNumber: '2',
      section: 'Section A',
      text: 'Which of the following organelles is primarily involved in photosynthesis?',
      maxMarks: 2,
      status: 'mapped',
      studentAnswerText:
        'The process mainly occurs in the chloroplast of the plant cell. It has two main stages: 1. Light reaction – Captures light energy. 2. Dark reaction – Uses energy to make glucose.',
      awardedMarks: 2,
      evaluation: 'correct',
      confidenceScore: 99,
      aiFeedback:
        'Correct answer. The thylakoid membrane is the exact site for light reaction, responsible for the photolysis of water.',
      rubricBreakdown: [
        {
          criterion: 'Organelle Identification',
          marksEarned: 1,
          maxMarks: 1,
          reason: 'Correctly specified Chloroplast',
        },
        {
          criterion: 'Two Stages Description',
          marksEarned: 1,
          maxMarks: 1,
          reason: 'Clear distinction between Light and Dark reactions',
        },
      ],
      answerRegions: [
        {
          pageNumber: 1,
          bbox: { ymin: 36.5, xmin: 1.8, ymax: 49.5, xmax: 98.2 },
          segmentLabel: 'Q2 Chloroplast & Stages',
        },
      ],
    },
    {
      id: 'q3',
      orderIndex: 3,
      questionNumber: '3',
      section: 'Section A',
      text: 'Explain the role of chlorophyll in photosynthesis by naming the main pigment involved and briefly outlining two main stages of the process.',
      maxMarks: 2,
      status: 'mapped',
      studentAnswerText:
        'Chlorophyll is the primary green pigment in chloroplasts that absorbs sunlight (mainly blue and red wavelengths) and drives the photolysis of water molecules.',
      awardedMarks: 2,
      evaluation: 'correct',
      confidenceScore: 97,
      aiFeedback:
        'Good explanation of photon absorption and excitation in photosystems.',
      answerRegions: [
        {
          pageNumber: 1,
          bbox: { ymin: 51.0, xmin: 1.8, ymax: 59.5, xmax: 98.2 },
          segmentLabel: 'Q3 Chlorophyll role',
        },
      ],
    },
    {
      id: 'q4',
      orderIndex: 4,
      questionNumber: '4',
      section: 'Section A',
      text: 'Describe the flow of blood through the human heart starting from the right atrium and ending in the aorta. Include the names of valves crossed.',
      maxMarks: 4,
      status: 'mapped',
      studentAnswerText:
        'Blood flows: Right Atrium > Tricuspid Valve > Right Ventricle > Pulmonary Valve > Lungs > Left Atrium > Bicuspid (Mitral) Valve > Left Ventricle > Aortic Valve > Aorta.',
      awardedMarks: 3,
      evaluation: 'partial',
      confidenceScore: 94,
      aiFeedback:
        'Clear sequential path across all four chambers. Minor point deducted for omitting pulmonary vein mention.',
      answerRegions: [
        {
          pageNumber: 1,
          bbox: { ymin: 60.0, xmin: 1.8, ymax: 68.5, xmax: 98.2 },
          segmentLabel: 'Q4 Cardiac Circulation',
        },
      ],
    },
    {
      id: 'q5',
      orderIndex: 5,
      questionNumber: '5',
      section: 'Section A',
      text: 'Draw a labelled diagram of an alveolus showing capillaries and describe how gaseous exchange takes place between alveolar air and blood.',
      maxMarks: 3,
      status: 'mapped',
      studentAnswerText:
        'Alveoli have ultra-thin moist walls surrounded by a dense capillary network. Oxygen diffuses across alveolar membrane into blood, while CO2 diffuses out.',
      awardedMarks: 3,
      evaluation: 'correct',
      confidenceScore: 96,
      aiFeedback: 'Accurate description of diffusion gradients across respiratory membrane.',
      answerRegions: [
        {
          pageNumber: 1,
          bbox: { ymin: 69.5, xmin: 1.8, ymax: 78.0, xmax: 98.2 },
          segmentLabel: 'Q5 Alveolar Gas Exchange',
        },
      ],
    },
    {
      id: 'q6',
      orderIndex: 6,
      questionNumber: '6',
      section: 'Section B',
      text: 'Draw a neat labelled diagram of the human digestive system (primarily small intestine, large intestine, liver, pancreas) and label the site where bile is stored and secretes.',
      maxMarks: 5,
      status: 'mapped',
      studentAnswerText:
        'Human Digestive System: Bile is produced in the Liver and stored in the Gallbladder. It is secreted into the Duodenum (small intestine) for fat emulsification.',
      awardedMarks: 4,
      evaluation: 'correct',
      confidenceScore: 95,
      aiFeedback:
        'Correctly identified Liver as production site and Gallbladder as storage organ.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 2.6, xmin: 1.8, ymax: 11.0, xmax: 98.2 },
          segmentLabel: 'Q6 Digestive Organs & Bile',
        },
      ],
    },
    {
      id: 'q7',
      orderIndex: 7,
      questionNumber: '7',
      section: 'Section B',
      text: 'Draw and label a nephron (Glomerulus, capsule, proximal tubule, loop of Henle, distal tubule, collecting duct).',
      maxMarks: 4,
      status: 'mapped',
      studentAnswerText:
        "Nephron structure: Bowman's capsule encapsulates Glomerulus (ultrafiltration), followed by PCT (reabsorption of glucose/ions), Loop of Henle, DCT, and Collecting Duct.",
      awardedMarks: 4,
      evaluation: 'correct',
      confidenceScore: 98,
      aiFeedback: 'All functional segments of nephron listed in correct physiological order.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 11.2, xmin: 1.8, ymax: 19.5, xmax: 98.2 },
          segmentLabel: 'Q7 Nephron Morphology',
        },
      ],
    },
    {
      id: 'q8',
      orderIndex: 8,
      questionNumber: '8',
      section: 'Section B',
      text: 'Explain the structural differences between palisade mesophyll and spongy mesophyll and state how each assists in photosynthesis in the leaf.',
      maxMarks: 3,
      status: 'mapped',
      studentAnswerText:
        'Palisade mesophyll: Columnar, packed with chloroplasts near upper surface for light capture. Spongy mesophyll: Loosely packed with air spaces for efficient gaseous exchange.',
      awardedMarks: 2,
      evaluation: 'partial',
      confidenceScore: 92,
      aiFeedback: 'Good structural contrast; could add specific stomatal relationship.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 19.8, xmin: 1.8, ymax: 28.0, xmax: 98.2 },
          segmentLabel: 'Q8 Leaf Mesophyll',
        },
      ],
    },
    {
      id: 'q9',
      orderIndex: 9,
      questionNumber: '9',
      section: 'Section B',
      text: 'Describe the process of Transpiration in plants in detail. State two reasons why it occurs and name environmental factors that increase its rate.',
      maxMarks: 3,
      status: 'mapped',
      studentAnswerText:
        'Transpiration: Loss of water vapor from aerial parts of plants (stomata). Functions: 1. Generates transpirational pull for sap ascent; 2. Cooling effect on leaves.',
      awardedMarks: 3,
      evaluation: 'correct',
      confidenceScore: 97,
      aiFeedback: 'Clear explanation of transpirational pull and evaporative cooling.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 28.2, xmin: 1.8, ymax: 36.5, xmax: 98.2 },
          segmentLabel: 'Q9 Transpiration Mechanisms',
        },
      ],
    },
    {
      id: 'q10',
      orderIndex: 10,
      questionNumber: '10',
      section: 'Section B',
      text: 'Explain how the structure of xylem vessels is adapted to water transport in plants (mention one measure feature and one reason).',
      maxMarks: 5,
      status: 'mapped',
      studentAnswerText:
        'Xylem Adaptations: Hollow lumen without cytoplasm (minimizes resistance) and lignified walls preventing collapse under negative pressure.',
      awardedMarks: 4,
      evaluation: 'correct',
      confidenceScore: 96,
      aiFeedback: 'Lignin thickening and continuous hollow lumen highlighted well.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 36.8, xmin: 1.8, ymax: 45.0, xmax: 98.2 },
          segmentLabel: 'Q10 Xylem Adaptations',
        },
      ],
    },
    {
      id: 'q11-a',
      parentQuestionId: 'q11',
      orderIndex: 11,
      questionNumber: '11. a.',
      section: 'Section C',
      text: 'A diagram shows two potted plants: a shoot in bright light with broad green leaves; plant shade in dim light with pale, elongated leaves.',
      maxMarks: 2,
      status: 'mapped',
      studentAnswerText:
        'Plant A received optimum sunlight, leading to broad healthy green leaves via photosynthesis. Plant B shows etiolation (elongated stems, pale yellow leaves due to lack of chlorophyll).',
      awardedMarks: 2,
      evaluation: 'correct',
      confidenceScore: 98,
      aiFeedback: 'Correctly identified etiolation symptoms caused by light deprivation.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 45.3, xmin: 1.8, ymax: 53.5, xmax: 98.2 },
          segmentLabel: '11. a. Plant Photomorphogenesis',
        },
      ],
    },
    {
      id: 'q11-b',
      parentQuestionId: 'q11',
      orderIndex: 12,
      questionNumber: '11. b.',
      section: 'Section C',
      text: 'Suggest one practical measure to help Plant B recover.',
      maxMarks: 3,
      status: 'mapped',
      studentAnswerText:
        'Practical measure: Transfer Plant B gradually to indirect sunlight and ensure regular watering with balanced nitrogen/magnesium nutrients to trigger chlorophyll synthesis.',
      awardedMarks: 2,
      evaluation: 'partial',
      confidenceScore: 93,
      aiFeedback: 'Good recovery plan with gradual acclimation to sunlight.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 53.8, xmin: 1.8, ymax: 62.0, xmax: 98.2 },
          segmentLabel: '11. b. Recovery Plan',
        },
      ],
    },
    {
      id: 'q12',
      orderIndex: 13,
      questionNumber: '12',
      section: 'Section C',
      text: 'A healthy person has total calorie intake per breakfast in kcal and breakfast 12: [break down]. Write nutritional analysis.',
      maxMarks: 5,
      status: 'mapped',
      studentAnswerText:
        'Calorie intake calculation: Total breakfast calories = 450 kcal. Carbohydrates provide immediate energy, proteins support cellular repair, and healthy fats maintain satiety.',
      awardedMarks: 4,
      evaluation: 'correct',
      confidenceScore: 95,
      aiFeedback: 'Balanced macronutrient breakdown provided.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 62.5, xmin: 1.8, ymax: 70.8, xmax: 98.2 },
          segmentLabel: 'Q12 Caloric Assessment',
        },
      ],
    },
    {
      id: 'q13',
      orderIndex: 14,
      questionNumber: '13',
      section: 'Section C',
      text: "A seed sprout's CO2 is performed; calculate initial respiration rate and state three reasons for aerobic activation.",
      maxMarks: 4,
      status: 'mapped',
      studentAnswerText:
        'Germinating seed respiration: Rapid cellular respiration to generate ATP for cell division. CO2 production increases with temperature up to optimum enzyme threshold.',
      awardedMarks: 4,
      evaluation: 'correct',
      confidenceScore: 98,
      aiFeedback: 'Correct enzyme activation and ATP generation rationale.',
      answerRegions: [
        {
          pageNumber: 2,
          bbox: { ymin: 71.2, xmin: 1.8, ymax: 79.5, xmax: 98.2 },
          segmentLabel: 'Q13 Respiration in Seeds',
        },
      ],
    },
  ],
  unmatchedAnswers: [],
  overallFeedback:
    'Outstanding conceptual clarity across plant physiology, cellular respiration, and circulatory systems. The student demonstrates excellent precision in defining biochemical stages and respiratory adaptations.',
  strengths: [
    'Clear and balanced chemical formulation of Photosynthesis with labelled diagram',
    'Precise understanding of Chloroplast structure and Light/Dark reaction partitioning',
    'Accurate identification of subparts 11 (a) and 11 (b)',
  ],
  areasForImprovement: [
    'Include pulmonary vein in heart circulation pathway for complete mark allocation in Q4',
    'Mention stomatal density correlation in spongy mesophyll description for Q8',
  ],
  processedAt: new Date().toISOString(),
  modelUsed: 'gemini-3.1-flash-lite',
};

// Helper to adapt assessment questions to any number of uploaded answer sheet pages
export function buildAssessmentForPages(
  uploadedPages: string[],
  baseAssessment: AssessmentResult = FIGMA_BIOLOGY_ASSESSMENT
): AssessmentResult {
  const pages = uploadedPages.length > 0
    ? uploadedPages
    : [generateBiologyAnswerSheetPage1(), generateBiologyAnswerSheetPage2()];

  const actualPageCount = pages.length;

  const mappedQuestions: QuestionItem[] = baseAssessment.questions.map((q, idx) => {
    if (actualPageCount === 1) {
      const topOffset = 2.6 + (idx * 6.5);
      return {
        ...q,
        answerRegions: [
          {
            pageNumber: 1,
            bbox: {
              ymin: Math.min(topOffset, 90),
              xmin: 1.8,
              ymax: Math.min(topOffset + 5.8, 96.5),
              xmax: 98.2,
            },
            segmentLabel: `Q${q.questionNumber} Answer`,
          },
        ],
      };
    }

    return {
      ...q,
      answerRegions: q.answerRegions.map((r) => ({
        ...r,
        pageNumber: Math.min(r.pageNumber, actualPageCount),
      })),
    };
  });

  return {
    ...baseAssessment,
    answerSheetPages: pages,
    questions: mappedQuestions,
  };
}
