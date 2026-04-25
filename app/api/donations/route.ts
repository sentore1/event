import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, amount, message } = body;

    const donation = {
      id: Date.now().toString(),
      name,
      email,
      amount: parseFloat(amount),
      message,
      timestamp: new Date().toISOString(),
      status: 'pending',
    };

    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'donations.json');

    let donations = [];
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      donations = JSON.parse(fileContent);
    }

    donations.push(donation);
    fs.writeFileSync(filePath, JSON.stringify(donations, null, 2));

    return NextResponse.json({ success: true, donation });
  } catch (error) {
    console.error('Error saving donation:', error);
    return NextResponse.json({ success: false, error: 'Failed to save donation' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'donations.json');
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json([]);
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const donations = JSON.parse(fileContent);

    return NextResponse.json(donations);
  } catch (error) {
    console.error('Error reading donations:', error);
    return NextResponse.json({ error: 'Failed to read donations' }, { status: 500 });
  }
}
