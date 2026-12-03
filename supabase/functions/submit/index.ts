// Supabase Edge Function: handles waitlist, partner, contact, application (with resume upload), and newsletter forms.
// Deploy with: supabase functions deploy submit --no-verify-jwt
// Required secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
// Optional secrets: ALLOWED_ORIGIN (default https://carenidaan.ai), RESEND_API_KEY, MAIL_FROM, TEAM_NOTIFY_EMAIL

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ALLOWED_ORIGIN = Deno.env.get('ALLOWED_ORIGIN') || 'https://carenidaan.ai';
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;

function corsHeaders(origin: string | null) {
  const allow = origin && (origin === ALLOWED_ORIGIN || origin.startsWith('http://localhost:')) ? origin : ALLOWED_ORIGIN;
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function json(status: number, body: Record<string, unknown>, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
  });
}

async function sendEmail(to: string, subject: string, text: string) {
  const apiKey = Deno.env.get('RESEND_API_KEY');
  const from = Deno.env.get('MAIL_FROM') || 'CareOS <hello@carenidaan.ai>';
  if (!apiKey || !to) return;
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject, text }),
  });
}

const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

Deno.serve(async (req) => {
  const origin = req.headers.get('Origin');
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' }, origin);

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  let fields: Record<string, string> = {};
  let resumeFile: File | null = null;

  const ct = req.headers.get('Content-Type') || '';
  if (ct.includes('multipart/form-data')) {
    const fd = await req.formData();
    for (const [k, v] of fd.entries()) {
      if (v instanceof File) {
        if (k === 'resume' && v.size > 0) resumeFile = v;
      } else {
        fields[k] = v.trim();
      }
    }
  } else {
    fields = await req.json();
  }

  // Honeypot check
  if (s(fields.company_website) !== '') {
    return json(200, { ok: true }, origin);
  }

  const formType = s(fields.form_type);
  const lang = s(fields.lang) || 'en';
  const email = s(fields.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json(400, { error: 'Valid email is required' }, origin);
  }

  try {
    if (formType === 'waitlist') {
      const row = {
        name: s(fields.name),
        email,
        phone: s(fields.phone) || null,
        city: s(fields.city),
        role: s(fields.role),
        preferred_language: s(fields.preferred_language) || lang,
        updates: fields.updates === 'yes',
        lang,
      };
      if (!row.name || !row.city || !row.role) return json(400, { error: 'Missing required fields' }, origin);
      const { error } = await supabase.from('waitlist').insert(row);
      if (error) throw error;
      await sendEmail(
        email,
        'You are on the CareOS early access list',
        `Hi ${row.name},\n\nThank you for joining the CareOS early access list for ${row.city}. We will write when a pilot opens near you.\n\nCareOS does not replace a doctor. In an emergency, call 112.\n\n— The Carenidaan.ai team`,
      );
      return json(200, { ok: true }, origin);
    }

    if (formType === 'partner') {
      const row = {
        org: s(fields.org),
        partner_type: s(fields.partner_type),
        name: s(fields.name),
        role: s(fields.role),
        email,
        phone: s(fields.phone) || null,
        city: s(fields.city),
        message: s(fields.message),
        lang,
      };
      if (!row.org || !row.name || !row.city || !row.message) return json(400, { error: 'Missing required fields' }, origin);
      const { error } = await supabase.from('partners').insert(row);
      if (error) throw error;
      await sendEmail(
        email,
        'We received your CareOS partnership request',
        `Hi ${row.name},\n\nThank you for writing from ${row.org}. Our partnerships team will review your note and reply by email.\n\n— The Carenidaan.ai team`,
      );
      return json(200, { ok: true }, origin);
    }

    if (formType === 'contact') {
      const row = {
        topic: s(fields.topic),
        name: s(fields.name),
        email,
        phone: s(fields.phone) || null,
        message: s(fields.message),
        lang,
      };
      if (!row.name || !row.message) return json(400, { error: 'Missing required fields' }, origin);
      const { error } = await supabase.from('contacts').insert(row);
      if (error) throw error;
      await sendEmail(
        email,
        'Copy of your message to Carenidaan.ai',
        `Hi ${row.name},\n\nThank you for getting in touch about "${row.topic}". We have received your message and will reply by email.\n\n— The Carenidaan.ai team`,
      );
      return json(200, { ok: true }, origin);
    }

    if (formType === 'application') {
      if (!resumeFile) return json(400, { error: 'Resume file is required' }, origin);
      if (!ALLOWED_EXT.test(resumeFile.name) || resumeFile.size > MAX_RESUME_BYTES) {
        return json(400, { error: 'Resume must be PDF/DOC/DOCX up to 5 MB' }, origin);
      }
      const roleSlug = s(fields.role_slug);
      const role = s(fields.role);
      const name = s(fields.name);
      const note = s(fields.note);
      if (!roleSlug || !name || !note) return json(400, { error: 'Missing required fields' }, origin);

      const safeName = resumeFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const resumePath = `${roleSlug}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
      const { error: upErr } = await supabase.storage.from('resumes').upload(resumePath, resumeFile, {
        contentType: resumeFile.type || 'application/octet-stream',
        upsert: false,
      });
      if (upErr) throw upErr;

      const { error } = await supabase.from('applications').insert({
        role_slug: roleSlug,
        role,
        name,
        email,
        phone: s(fields.phone) || null,
        city: s(fields.city) || null,
        link: s(fields.link) || null,
        note,
        resume_path: resumePath,
        lang,
      });
      if (error) throw error;

      // Auto-reply to applicant
      await sendEmail(
        email,
        `Application received: ${role} at Carenidaan.ai`,
        `Hi ${name},\n\nThank you for applying for ${role} at Carenidaan.ai. We have received your application and resume.\n\nWe review every application and will reply by email regardless of the outcome.\n\n— Careers at Carenidaan.ai`,
      );
      return json(200, { ok: true }, origin);
    }

    if (formType === 'newsletter') {
      const { error } = await supabase.from('newsletter').upsert({ email, lang }, { onConflict: 'email' });
      if (error) throw error;
      await sendEmail(
        email,
        'Subscribed to Carenidaan.ai updates',
        'Thank you for subscribing to CareOS product updates. You will only hear from us when something real ships.',
      );
      return json(200, { ok: true }, origin);
    }

    return json(400, { error: 'Unknown form_type' }, origin);
  } catch (err) {
    console.error(err);
    return json(500, { error: 'Server error' }, origin);
  }
});
