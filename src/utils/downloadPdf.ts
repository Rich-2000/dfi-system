/**
 * downloadPdf — generates a styled PDF in the browser and triggers a download.
 * Uses a hidden iframe + window.print() so no external library is needed.
 */

export interface PdfDoc {
  filename: string;
  title: string;
  subtitle?: string;
  meta?: string;
  body?: string;
}

export function downloadPdf(doc: PdfDoc): void {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escHtml(doc.title)}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Poppins:wght@700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; color: #14213a; background: #fff; }
  .cover { min-height: 100vh; display: flex; flex-direction: column; }
  .stripe { height: 3px; background: linear-gradient(90deg,#1aa852,#d6ad55,#149146); }
  .header { background: #061331; color: #fff; padding: 40px 56px 32px; }
  .badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(20,168,82,.15); border: 1px solid rgba(20,168,82,.4); color: #22c55e; font-size: 10px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; padding: 5px 14px; border-radius: 999px; margin-bottom: 20px; }
  .header h1 { font-family: 'Poppins',sans-serif; font-size: 28px; font-weight: 800; line-height: 1.15; margin-bottom: 8px; }
  .sub { font-size: 13px; color: rgba(255,255,255,.6); }
  .body { flex: 1; padding: 40px 56px; }
  .meta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid rgba(10,31,77,.08); }
  .pill { background: rgba(10,31,77,.05); border-radius: 8px; padding: 6px 14px; font-size: 12px; font-weight: 600; color: rgba(10,31,77,.65); }
  .notice { background: #f8fafc; border: 1px solid rgba(10,31,77,.08); border-radius: 12px; padding: 24px 28px; }
  .notice p { font-size: 13.5px; line-height: 1.75; color: rgba(10,31,77,.7); margin-bottom: 12px; }
  .notice p:last-child { margin-bottom: 0; }
  .footer { padding: 24px 56px; border-top: 1px solid rgba(10,31,77,.06); display: flex; justify-content: space-between; }
  .footer span { font-size: 11px; color: rgba(10,31,77,.4); }
  @media print { body { -webkit-print-color-adjust:exact; print-color-adjust:exact; } }
</style>
</head>
<body>
<div class="cover">
  <div class="stripe"></div>
  <div class="header">
    <div class="badge">Department of Factories Inspectorate &middot; Republic of Ghana</div>
    <h1>${escHtml(doc.title)}</h1>
    ${doc.subtitle ? `<p class="sub">${escHtml(doc.subtitle)}</p>` : ''}
  </div>
  <div class="body">
    ${doc.meta ? `<div class="meta-row">${doc.meta.split('\xB7').map(m => `<span class="pill">${escHtml(m.trim())}</span>`).join('')}</div>` : ''}
    <div class="notice">
      ${doc.body
        ? `<p>${escHtml(doc.body)}</p>`
        : `<p>This document has been issued by the Department of Factories Inspectorate (DFI), Ministry of Employment and Labour Relations, Republic of Ghana.</p>
           <p>For the full digital version including tables, charts and annexures, visit <strong>www.dfi.gov.gh</strong> or contact the DFI Publications Unit at <strong>publications@dfi.gov.gh</strong>.</p>
           <p>Unauthorised reproduction or distribution without prior written consent from DFI is prohibited.</p>`}
    </div>
  </div>
  <div class="footer">
    <span>Department of Factories Inspectorate, Ghana</span>
    <span>Generated ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
  </div>
</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'position:fixed;top:-9999px;left:-9999px;width:0;height:0;border:none;';
  document.body.appendChild(iframe);
  iframe.onload = () => {
    const win = iframe.contentWindow;
    if (!win) { document.body.removeChild(iframe); URL.revokeObjectURL(url); return; }
    setTimeout(() => {
      win.focus();
      win.print();
      setTimeout(() => { document.body.removeChild(iframe); URL.revokeObjectURL(url); }, 1500);
    }, 700);
  };
  iframe.src = url;
}

function escHtml(s: string): string {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
