import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();

    const filePath = path.join(process.cwd(), 'data', 'donations.json');
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'No donations found' }, { status: 404 });
    }

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const donations = JSON.parse(fileContent);

    const donationIndex = donations.findIndex((d: any) => d.id === id);
    
    if (donationIndex === -1) {
      return NextResponse.json({ error: 'Donation not found' }, { status: 404 });
    }

    donations[donationIndex].status = status;
    donations[donationIndex].updatedAt = new Date().toISOString();

    fs.writeFileSync(filePath, JSON.stringify(donations, null, 2));

    return NextResponse.json({ 
      success: true, 
      donation: donations[donationIndex] 
    });
  } catch (error) {
    console.error('Error updating donation status:', error);
    return NextResponse.json(
      { error: 'Failed to update status' },
      { status: 500 }
    );
  }
}
