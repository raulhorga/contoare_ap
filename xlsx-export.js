/* Self-contained Office Open XML exporter. No CDN and no server connection required. */
'use strict';
(function(){
 const enc=new TextEncoder();
 const xml=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
 const le16=(a,v)=>a.push(v&255,(v>>>8)&255);
 const le32=(a,v)=>a.push(v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255);
 const crcTable=Array.from({length:256},(_,n)=>{let c=n;for(let j=0;j<8;j++)c=c&1?(0xedb88320^(c>>>1)):c>>>1;return c>>>0;});
 const crc32=bytes=>{let c=0xffffffff;for(let i=0;i<bytes.length;i++)c=crcTable[(c^bytes[i])&255]^(c>>>8);return (c^0xffffffff)>>>0;};
 function zipFiles(files){
  const parts=[],central=[];let offset=0;
  for(const [name,content] of files){
   const n=enc.encode(name),data=enc.encode(content),crc=crc32(data),local=[];
   le32(local,0x04034b50);le16(local,20);le16(local,0x0800);le16(local,0);le16(local,0);le16(local,0);le32(local,crc);le32(local,data.length);le32(local,data.length);le16(local,n.length);le16(local,0);
   parts.push(new Uint8Array(local),n,data);
   const c=[];le32(c,0x02014b50);le16(c,20);le16(c,20);le16(c,0x0800);le16(c,0);le16(c,0);le16(c,0);le32(c,crc);le32(c,data.length);le32(c,data.length);le16(c,n.length);le16(c,0);le16(c,0);le16(c,0);le16(c,0);le32(c,0);le32(c,offset);central.push(new Uint8Array(c),n);
   offset+=local.length+n.length+data.length;
  }
  const centralSize=central.reduce((s,x)=>s+x.length,0),tail=[];
  le32(tail,0x06054b50);le16(tail,0);le16(tail,0);le16(tail,files.length);le16(tail,files.length);le32(tail,centralSize);le32(tail,offset);le16(tail,0);
  return new Blob([...parts,...central,new Uint8Array(tail)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
 }
 const columnName=n=>{let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;};
 function makeSheet(head,rows,meterCols){
  const widths=head.map((v,i)=>`<col min="${i+1}" max="${i+1}" width="${i===0?17:meterCols.has(i)?16:Math.min(33,Math.max(14,String(v).length+4))}" customWidth="1"/>`).join('');
  const all=[head,...rows],body=all.map((row,r)=>`<row r="${r+1}" ht="${r===0?40:29}" customHeight="1">`+head.map((_,c)=>{
   const value=row[c]??'',ref=columnName(c)+(r+1),isHeader=r===0,isConsumption=meterCols.has(c),style=isHeader?(isConsumption?2:1):(isConsumption?4:(r%2===0?5:3));
   if(value===''||value===null)return `<c r="${ref}" s="${style}"/>`;
   if(!isHeader&&c!==0&&typeof value==='number'&&Number.isFinite(value))return `<c r="${ref}" s="${style}"><v>${value}</v></c>`;
   return `<c r="${ref}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${xml(value)}</t></is></c>`;
  }).join('')+'</row>').join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane xSplit="1" ySplit="1" topLeftCell="B2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="23"/><cols>${widths}</cols><sheetData>${body}</sheetData><autoFilter ref="A1:${columnName(head.length-1)}${all.length}"/><pageMargins left="0.25" right="0.25" top="0.5" bottom="0.5" header="0.2" footer="0.2"/></worksheet>`;
 }
 window.downloadLedgerXlsx=function(head,rows,meterCols,filename){
  const sheet=makeSheet(head,rows,new Set(meterCols));
  const files=[
   ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
   ['_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
   ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="Registru" sheetId="1" r:id="rId1"/></sheets></workbook>'],
   ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
   ['xl/styles.xml','<?xml version="1.0" encoding="UTF-8"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Aptos"/><color rgb="FF25334A"/></font><font><b/><sz val="10"/><name val="Aptos"/><color rgb="FFFFFFFF"/></font><font><b/><sz val="10"/><name val="Aptos"/><color rgb="FF175C43"/></font></fonts><fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF243C61"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD4F2E1"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F6FC"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEAF7EF"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFDDE5EC"/></left><right style="thin"><color rgb="FFDDE5EC"/></right><top style="thin"><color rgb="FFDDE5EC"/></top><bottom style="thin"><color rgb="FFDDE5EC"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="center" horizontal="center"/></xf><xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="center" horizontal="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0"/><xf numFmtId="0" fontId="2" fillId="5" borderId="1" xfId="0"/><xf numFmtId="0" fontId="0" fillId="4" borderId="1" xfId="0"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
   ['xl/worksheets/sheet1.xml',sheet]
  ];
  const blob=zipFiles(files),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),12000);
 };
})();
