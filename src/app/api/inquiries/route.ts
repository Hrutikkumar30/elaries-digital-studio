import { NextResponse } from 'next/server';
import { createServerSupabase, isSupabaseConfigured } from '@/lib/supabase/server';
import { inquirySchema } from '@/lib/validations/inquiry';

export async function POST(request: Request) {
  try {
    if (!isSupabaseConfigured) {
      return NextResponse.json(
        { error: 'Supabase is not configured on the server.' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabase();
    const { error } = await supabase.from('inquiries').insert({
      ...parsed.data,
      company: parsed.data.company || null,
      budget_range: parsed.data.budget_range || null,
      project_timeline: parsed.data.project_timeline || null,
      message: parsed.data.message?.trim() || 'No message provided',
      status: 'new',
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}

