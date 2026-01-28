export async function getStylingAdvice(prompt: string): Promise<string> {
  if (!prompt.trim()) {
    return '';
  }

  try {
    const response = await fetch('/api/styling', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const fallback =
        'দুঃখিত, স্টাইলিস্ট এই মুহূর্তে উপলব্ধ নেই। অনুগ্রহ করে পরে চেষ্টা করুন।';
      return fallback;
    }

    const payload = (await response.json()) as { message?: string };
    return payload.message ?? 'দুঃখিত, আমি এই মুহূর্তে পরামর্শ দিতে পারছি না।';
  } catch (error) {
    console.error('Styling advice error', error);
    return 'আমাদের সিস্টেমে সামান্য ত্রুটি দেখা দিয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।';
  }
}
