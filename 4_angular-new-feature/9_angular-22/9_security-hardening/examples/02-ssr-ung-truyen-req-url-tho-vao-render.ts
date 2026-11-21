// server.ts — pattern dễ dính SSRF backslash URL trước v22
// Attacker GET //evil.com/ hoặc /\evil.com/ khiến HttpClient relative + PlatformLocation.hostname trỏ nhầm origin
import { renderApplication } from '@angular/platform-server';

app.get('*', async (req, res) => {
  // Nên sanitize leading slashes trước khi đưa vào Angular
  let url = req.url;
  if (url.startsWith('//') || url.startsWith('/\\') || url.startsWith('\\')) {
    url = '/' + url.replace(/^[/\\]+/, '');
  }
  const html = await renderApplication(bootstrap, { document: template, url });
  res.send(html);
});
