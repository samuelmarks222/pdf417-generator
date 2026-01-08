import { NextRequest, NextResponse } from 'next/server';
import bwipjs from 'bwip-js';
import sharp from 'sharp';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { STATE, NUMBER, FIRSTNAME, LASTNAME, MIDDLENAME, ADDRESS, CITY, ZIP, CLASS, SEX, DOB, DOI, DOE, DD, ICN, RESTRICTIONS, ENDORSEMENT, HEIGHT, WEIGHT, EYE, HAIR, RACE, SUFFIX, IIN, format = 'png' } = data;

    // AAMVA Encoding Logic
    const iin = IIN || "636000";
    
    const aamvaString = `@\n\x1e\rANSI ${iin}0102DL00410278ZN03220005DLDAA${LASTNAME},${FIRSTNAME},${MIDDLENAME}\nDAF${SUFFIX}\nDAG${ADDRESS}\nDAI${CITY}\nDAJ${STATE}\nDAK${ZIP}\nDAQ${NUMBER}\nDAR${CLASS}\nDAS${RESTRICTIONS}\nDAT${ENDORSEMENT}\nDBA${DOE}\nDBB${DOB}\nDBC${SEX}\nDBD${DOI}\nDAU${HEIGHT}\nDAW${WEIGHT}\nDAY${EYE}\nDAZ${HAIR}\nDCF${DD}\nDCGUSA\nDCK${ICN}\n`;

    let buffer = await bwipjs.toBuffer({
      bcid: 'pdf417',
      text: aamvaString,
      scale: 3,
      height: 10,
      includetext: false,
      textxalign: 'center',
    });

    let contentType = 'image/png';
    if (format === 'jpg' || format === 'jpeg') {
      buffer = await sharp(buffer).jpeg().toBuffer();
      contentType = 'image/jpeg';
    }

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': contentType,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate barcode' }, { status: 500 });
  }
}
