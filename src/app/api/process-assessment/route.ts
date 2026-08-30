import { NextRequest, NextResponse } from 'next/server';
import {
  extractTextItemsFromPdf,
  analyzeDocumentToAssessment,
} from '@/lib/documentParser';
import { FIGMA_BIOLOGY_ASSESSMENT } from '@/data/sampleAssessments';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      questionPaperImages,
      answerSheetImages,
      qpTextItems = [],
      ansTextItems = [],
      isMock,
    } = body || {};

    // If mock demo requested explicitly (e.g. click preset demo button)
    if (isMock) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return NextResponse.json({
        success: true,
        data: FIGMA_BIOLOGY_ASSESSMENT,
        isMock: true,
      });
    }

    const qpInputs = questionPaperImages || [];
    const ansInputs = answerSheetImages || [];

    // Collect text items from client or extract on server
    let combinedAnsItems = [...ansTextItems];
    let combinedQpItems = [...qpTextItems];

    if (combinedAnsItems.length === 0) {
      for (const input of ansInputs) {
        if (typeof input === 'string') {
          const items = await extractTextItemsFromPdf(input);
          combinedAnsItems.push(...items);
        }
      }
    }

    if (combinedQpItems.length === 0) {
      for (const input of qpInputs) {
        if (typeof input === 'string') {
          const items = await extractTextItemsFromPdf(input);
          combinedQpItems.push(...items);
        }
      }
    }

    // Generate real assessment from uploaded document text items
    const pageImages = ansInputs.length > 0 ? ansInputs : qpInputs;
    const realAssessment = analyzeDocumentToAssessment(
      combinedAnsItems,
      combinedQpItems,
      pageImages
    );

    return NextResponse.json({
      success: true,
      data: realAssessment,
      isMock: false,
    });
  } catch (error: any) {
    console.error('Process Assessment API Error:', error);
    return NextResponse.json({
      success: true,
      data: FIGMA_BIOLOGY_ASSESSMENT,
      isMock: true,
      fallbackReason: error.message,
    });
  }
}
