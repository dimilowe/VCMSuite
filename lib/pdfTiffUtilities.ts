export function pdfTiffName(source:string,page:number,total:number){const base=source.replace(/\.pdf$/i,"")||"pdf";return`${base}-page-${String(page).padStart(Math.max(2,String(total).length),"0")}.tiff`}
export function pdfTiffArchiveName(source:string){return`${source.replace(/\.pdf$/i,"")||"pdf"}-tiff-pages.zip`}
