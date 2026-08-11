import{PDFDocument}from"pdf-lib";
export async function optimizePdf(bytes:Uint8Array,removeMetadata:boolean){const pdf=await PDFDocument.load(bytes,{updateMetadata:false});if(removeMetadata){pdf.setTitle("");pdf.setAuthor("");pdf.setSubject("");pdf.setKeywords([]);pdf.setProducer("VCM Suite PDF Optimizer");pdf.setCreator("VCM Suite")}return pdf.save({useObjectStreams:true,addDefaultPage:false,updateFieldAppearances:false})}
export function percentChange(before:number,after:number){if(before<=0)return 0;return Math.round((before-after)/before*100)}
