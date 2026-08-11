import { NextRequest, NextResponse } from "next/server";
import { extractPdfText } from "@/lib/pdfTextExtraction";
export const runtime="nodejs";
export async function POST(request:NextRequest){try{const form=await request.formData();const file=form.get("file");if(!(file instanceof File))return NextResponse.json({error:"Choose a PDF file."},{status:400});if(file.size>50*1024*1024)return NextResponse.json({error:"PDF must be 50 MB or smaller."},{status:413});const result=await extractPdfText(new Uint8Array(await file.arrayBuffer()));return NextResponse.json(result,{headers:{"Cache-Control":"no-store"}});}catch{return NextResponse.json({error:"Text could not be extracted. The PDF may be encrypted, damaged, or image-only."},{status:400});}}
