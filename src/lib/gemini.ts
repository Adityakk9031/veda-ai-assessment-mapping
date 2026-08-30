import { AssessmentResult, GeminiModelOption, QuestionItem, UnmatchedAnswer } from './types';

export const DEFAULT_GEMINI_MODEL: GeminiModelOption = 'gemini-3.1-flash-lite';

export async function processAssessmentWithGemini({
  questionPaperImages,
  answerSheetImages,
  apiKey,
  model = DEFAULT_GEMINI_MODEL,
}: {
  questionPaperImages: string[];
  answerSheetImages: string[];
  apiKey: string;
  model?: GeminiModelOption;
}): Promise<AssessmentResult> {
  if (!apiKey) {
    throw new Error('Gemini API key is required. Please configure your API key in Settings.');
  }

  const systemPrompt = `
You are an expert AI Examiner and Educational Assessment Specialist for VedaAI.
Your task is to analyze two sets of images:
1. Question Paper pages (in printed format)
2. Student's handwritten Answer Sheet pages (multi-page submission)

You must execute these 4 core steps with high precision:
Step 1: QUESTION EXTRACTION
- Extract EVERY question from the question paper in its exact printed order.
- CRITICAL: Treat labelled sub-parts as separate individual question entries. For example, "11 (a)" and "11 (b)" must be TWO distinct entries with their respective question text and marks.
- Preserve the exact original question numbering (e.g., "1", "2", "3", "11 (a)", "11 (b)").
- Identify the maximum marks for each question/subpart.

Step 2: ANSWER EXTRACTION & OCR
- Transcribe the student's handwritten answers across all answer sheet pages.

Step 3: ANSWER MAPPING & BOUNDING BOX DETECTION
- Map each extracted question to its corresponding handwritten answer on the answer sheet.
- Provide normalized bounding box coordinates for each answer region in the format [ymin, xmin, ymax, xmax] on a scale of 0 to 100 (percentage of page height and width).
  - ymin: top percentage (0-100)
  - xmin: left percentage (0-100)
  - ymax: bottom percentage (0-100)
  - xmax: right percentage (0-100)
- MULTI-PAGE ANSWERS: If an answer spans across multiple pages (e.g. starts at the bottom of Page 1 and finishes on Page 2), return multiple bounding box regions in the 'answerRegions' array, specifying the pageNumber for each.
- OUT-OF-ORDER ANSWERS: If the student answered questions out of printed sequence (e.g. answered Q4 before Q2), mark status as "out_of_order" and explain in 'outOfOrderNote', but keep the question item in its correct printed order in the questions list.
- UNANSWERED QUESTIONS: If a question in the paper has NO answer written anywhere in the answer sheet, set status to "unanswered", evaluation to "unanswered", awardedMarks to 0, and leave 'answerRegions' empty [].
- UNMATCHED / EXTRA ANSWERS: If the student wrote answers, notes, or rough work that do not match any question in the paper, list them under 'unmatchedAnswers' with their pageNumber and bounding box.

Step 4: AI GRADING & FEEDBACK
- Evaluate the student's answer against the question requirements.
- Award marks fairly up to maxMarks.
- Set evaluation: "correct" (full or nearly full marks), "partial" (some step marks), "incorrect" (wrong answer/concept), or "unanswered" (0 marks).
- Provide constructive, clear AI feedback explaining what was correct and what mistakes were made.
- Provide a rubric breakdown where applicable (e.g. formula, calculation, final units).

You must respond ONLY with a valid JSON object strictly matching this schema:
{
  "title": "Assessment Name / Subject",
  "studentName": "Student Name (if visible, else 'Student')",
  "rollNumber": "Roll Number (if visible, else 'N/A')",
  "subject": "Subject Name",
  "totalMaxMarks": number,
  "totalAwardedMarks": number,
  "overallFeedback": "Summary of overall student performance",
  "strengths": ["string", "string"],
  "areasForImprovement": ["string", "string"],
  "questions": [
    {
      "id": "q1",
      "orderIndex": 1,
      "questionNumber": "1",
      "section": "Section A",
      "text": "Full question text",
      "maxMarks": 2,
      "status": "mapped" | "out_of_order" | "unanswered",
      "outOfOrderNote": "string or null",
      "studentAnswerText": "Transcribed student answer",
      "awardedMarks": 2,
      "evaluation": "correct" | "partial" | "incorrect" | "unanswered",
      "aiFeedback": "Constructive AI feedback",
      "confidenceScore": 95,
      "rubricBreakdown": [
        {
          "criterion": "Formula & Definition",
          "marksEarned": 1,
          "maxMarks": 1,
          "reason": "Correct statement of formula"
        },
        {
          "criterion": "Calculation & Unit",
          "marksEarned": 1,
          "maxMarks": 1,
          "reason": "Accurate calculation with SI units"
        }
      ],
      "answerRegions": [
        {
          "pageNumber": 1,
          "bbox": { "ymin": 12, "xmin": 8, "ymax": 28, "xmax": 92 },
          "segmentLabel": "Main Answer"
        }
      ]
    }
  ],
  "unmatchedAnswers": [
    {
      "id": "unmatched-1",
      "pageNumber": 2,
      "bbox": { "ymin": 80, "xmin": 10, "ymax": 95, "xmax": 90 },
      "transcribedText": "Rough work or extra answer not corresponding to any question",
      "notes": "Unmatched rough calculation"
    }
  ]
}
`;

  // Format parts for Gemini Multimodal API
  const contents: any[] = [{ text: systemPrompt }];

  questionPaperImages.forEach((imgBase64, idx) => {
    const cleanBase64 = imgBase64.replace(/^data:image\/\w+;base64,/, '');
    contents.push({ text: `Question Paper - Page ${idx + 1}:` });
    contents.push({
      inline_data: {
        mime_type: 'image/jpeg',
        data: cleanBase64,
      },
    });
  });

  answerSheetImages.forEach((imgBase64, idx) => {
    const cleanBase64 = imgBase64.replace(/^data:image\/\w+;base64,/, '');
    contents.push({ text: `Student Handwritten Answer Sheet - Page ${idx + 1}:` });
    contents.push({
      inline_data: {
        mime_type: 'image/jpeg',
        data: cleanBase64,
      },
    });
  });

  const apiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(apiEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: contents }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.1,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API Error (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!rawText) {
    throw new Error('No response received from Gemini model.');
  }

  const parsed = JSON.parse(rawText);

  return {
    id: 'assessment-' + Date.now(),
    title: parsed.title || 'Assessment Evaluation',
    studentName: parsed.studentName || 'Student',
    rollNumber: parsed.rollNumber || 'N/A',
    subject: parsed.subject || 'General Assessment',
    totalMaxMarks: parsed.totalMaxMarks || parsed.questions.reduce((acc: number, q: any) => acc + (q.maxMarks || 0), 0),
    totalAwardedMarks: parsed.totalAwardedMarks || parsed.questions.reduce((acc: number, q: any) => acc + (q.awardedMarks || 0), 0),
    questionPaperPages: questionPaperImages,
    answerSheetPages: answerSheetImages,
    questions: parsed.questions || [],
    unmatchedAnswers: parsed.unmatchedAnswers || [],
    overallFeedback: parsed.overallFeedback || 'Assessment evaluated successfully.',
    strengths: parsed.strengths || [],
    areasForImprovement: parsed.areasForImprovement || [],
    processedAt: new Date().toISOString(),
    modelUsed: model,
  };
}
