import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { organizationName, contactName, email, phone, message } = body;

    const partner = {
      id: Date.now().toString(),
      organizationName,
      contactName,
      email,
      phone,
      message,
      timestamp: new Date().toISOString(),
      status: 'pending',
    };

    const dataDir = path.join(process.cwd(), 'data');
    const filePath = path.join(dataDir, 'partners.json');

    let partners = [];
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      partners = JSON.parse(fileContent);
    }

    partners.push(partner);
    fs.writeFileSync(filePath, JSON.stringify(partners, null, 2));

    return NextResponse.json({ success: true, partner });
  } catch (error) {
    console.error('Error saving partner:', error);
    return NextResponse.json({ success: false, error: 'Failed to save partner' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'partners.json');
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json([]);
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const partners = JSON.parse(fileContent);

    return NextResponse.json(partners);
  } catch (error) {
    console.error('Error reading partners:', error);
    return NextResponse.json({ error: 'Failed to read partners' }, { status: 500 });
  }
}
