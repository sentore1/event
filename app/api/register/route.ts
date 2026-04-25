import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userId = `USER-${Date.now()}`;
    
    const userData = {
      user_id: userId,
      name: body.name,
      email: body.email,
      phone: body.phone,
      amount: body.amount,
    };

    const { data, error } = await supabase
      .from('registrations')
      .insert([userData])
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, userId, data });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ success: false, error: "Registration failed" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('registrations')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ error: "Failed to fetch registrations" }, { status: 500 });
  }
}
