import http from 'node:http';
import { readFile } from 'node:fs/promises';
const types = new Map([['/','text/html; charset=utf-8'],['/index.html','text/html; charset=utf-8'],['/app.mjs','text/javascript; charset=utf-8'],['/automation.mjs','text/javascript; charset=utf-8'],['/data/feedback.json','application/json; charset=utf-8']]);
const port = Number(process.env.PORT || 8765);
http.createServer(async (req,res) => {
  const route = new URL(req.url,'http://localhost').pathname;
  if (!types.has(route) || req.method !== 'GET') { res.writeHead(404).end('Not found'); return; }
  try {
    const body = await readFile(new URL('.'+(route==='/'?'/index.html':route),import.meta.url));
    res.writeHead(200,{'Content-Type':types.get(route),'Cache-Control':'no-store'}).end(body);
  } catch { res.writeHead(500).end('File unavailable'); }
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
