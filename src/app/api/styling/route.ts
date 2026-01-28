import { GoogleGenAI } from '@google/genai';

interface RequestPayload {
  prompt?: string;
}

export async function POST(request: Request) {
  const { prompt }: RequestPayload = await request.json().catch(() => ({}));

  if (!prompt) {
    return Response.json(
      { message: 'অনুগ্রহ করে আপনার স্টাইলিং অনুরোধ যুক্ত করুন।' },
      { status: 400 },
    );
  }

  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        message:
          'দুঃখিত, স্টাইলিস্ট এই মুহূর্তে উপলব্ধ নেই। অনুগ্রহ করে পরে চেষ্টা করুন।',
      },
      { status: 503 },
    );
  }

  try {
    const genAI = new GoogleGenAI({ apiKey });
    const response = await genAI.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Bashudha (বসুধা) AI Stylist. Bashudha is a premium Bangladeshi lifestyle brand known for its glassmorphic elegance and minimalist yet luxurious cultural designs.
Answer the user's styling request in fluent, elegant, and friendly Bangla.
Maintain a sophisticated tone. Suggest outfits from our categories: Ladies (নারী), Kids (শিশু), and New Arrivals (নতুন সংগ্রহ).
User request: "${prompt}"`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      },
    });

    const message =
      response.text ?? 'দুঃখিত, আমি এই মুহূর্তে পরামর্শ দিতে পারছি না।';

    return Response.json({ message });
  } catch (error) {
    console.error('Gemini Concierge error', error);
    return Response.json(
      {
        message:
          'আমাদের সিস্টেমে সামান্য ত্রুটি দেখা দিয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।',
      },
      { status: 500 },
    );
  }
}
