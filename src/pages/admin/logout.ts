import type { APIRoute } from 'astro';
import { csrfOk, currentAdmin, endSession } from '@/lib/feedback/auth';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, request, redirect }) => {
  const admin = await currentAdmin(cookies);
  if (admin) {
    const form = await request.formData();
    if (!csrfOk(form, admin)) return new Response('Forbidden', { status: 403 });
  }
  await endSession(cookies);
  return redirect('/admin/login', 303);
};

export const GET: APIRoute = ({ redirect }) => redirect('/admin', 303);
