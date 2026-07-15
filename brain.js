/**
 * brain.js — Backend do Segundo Cérebro
 * 
 * Gerencia o banco SQLite com claims, retratações, fronteiras.
 * Fornece API REST + Server-Sent Events para tempo real.
 * 
 * Uso: require('./brain') → { db, api, initDB }
 */

const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'obsidian', 'data', 'brain.db');
const GRAPH_PATH = path.join(__dirname, 'obsidian', 'data', 'graph.json');

let db;

function initDB() {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');

    db.exec(`
        CREATE TABLE IF NOT EXISTS objectives (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'ativa',
            icon TEXT DEFAULT '📌',
            color TEXT DEFAULT '#6b7280',
            created_at TEXT DEFAULT (datetime('now')),
            updated_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS frontiers (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'ativa',
            icon TEXT DEFAULT '📌',
            color TEXT DEFAULT '#3b82f6',
            created_at TEXT DEFAULT (datetime('now')),
            updated_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS claims (
            id TEXT PRIMARY KEY,
            text TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'confirmed',
            frontier_id TEXT REFERENCES frontiers(id),
            detail TEXT,
            date TEXT,
            retraction_id TEXT,
            created_at TEXT DEFAULT (datetime('now')),
            updated_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS retractions (
            id TEXT PRIMARY KEY,
            claim_text TEXT NOT NULL,
            reason TEXT NOT NULL,
            claim_id TEXT,
            date TEXT,
            created_at TEXT DEFAULT (datetime('now'))
        );

        CREATE TABLE IF NOT EXISTS connections (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            from_id TEXT NOT NULL,
            to_id TEXT NOT NULL,
            type TEXT DEFAULT 'drives',
            label TEXT
        );

        CREATE TABLE IF NOT EXISTS next_steps (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            priority INTEGER NOT NULL,
            action TEXT NOT NULL,
            frontier_id TEXT,
            effort TEXT
        );
    `);

    // Seed from graph.json if tables are empty
    const count = db.prepare('SELECT COUNT(*) as c FROM claims').get().c;
    if (count === 0 && fs.existsSync(GRAPH_PATH)) {
        seedFromJSON();
    }

    return db;
}

function seedFromJSON() {
    const data = JSON.parse(fs.readFileSync(GRAPH_PATH, 'utf-8'));
    
    const insObj = db.prepare('INSERT OR IGNORE INTO objectives (id,title,status,icon,color) VALUES (?,?,?,?,?)');
    const insFr = db.prepare('INSERT OR IGNORE INTO frontiers (id,title,status,icon,color) VALUES (?,?,?,?,?)');
    const insCl = db.prepare('INSERT OR IGNORE INTO claims (id,text,status,frontier_id,detail,date,retraction_id) VALUES (?,?,?,?,?,?,?)');
    const insRe = db.prepare('INSERT OR IGNORE INTO retractions (id,claim_text,reason,claim_id,date) VALUES (?,?,?,?,?)');
    const insCo = db.prepare('INSERT OR IGNORE INTO connections (from_id,to_id,type,label) VALUES (?,?,?,?)');
    const insNs = db.prepare('INSERT OR IGNORE INTO next_steps (priority,action,frontier_id,effort) VALUES (?,?,?,?)');

    const tx = db.transaction(() => {
        (data.objectives || []).forEach(o => insObj.run(o.id, o.title, o.status, o.icon, o.color));
        (data.frontiers || []).forEach(f => insFr.run(f.id, f.title, f.status, f.icon, f.color));
        (data.claims || []).forEach(c => insCl.run(c.id, c.text, c.status, c.frontier, c.detail || null, c.date || null, c.retraction || null));
        (data.retractions || []).forEach(r => insRe.run(r.id, r.claim, r.reason, r.claimId || null, r.date || null));
        (data.connections || []).forEach(c => insCo.run(c.from, c.to, c.type, c.label || null));
        (data.next_steps || []).forEach(n => insNs.run(n.priority, n.action, n.frontier, n.effort));
    });
    tx();
    console.log(`  📦 Banco SQLite seed: ${data.claims.length} claims, ${data.retractions.length} retratações`);
}

// SSE clients
let sseClients = [];

function broadcast(event, data) {
    const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    sseClients = sseClients.filter(res => {
        try { res.write(msg); return true; } catch { return false; }
    });
}

// API handler
function api(req, res, url) {
    const p = url.pathname;

    // SSE endpoint
    if (p === '/api/brain/events') {
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
            'Access-Control-Allow-Origin': '*'
        });
        res.write(`data: ${JSON.stringify({ type: 'connected' })}\n\n`);
        sseClients.push(res);
        req.on('close', () => { sseClients = sseClients.filter(c => c !== res); });
        return true;
    }

    // GET all data (for graph)
    if (p === '/api/brain/graph' && req.method === 'GET') {
        const data = {
            objectives: db.prepare('SELECT * FROM objectives').all(),
            frontiers: db.prepare('SELECT * FROM frontiers').all(),
            claims: db.prepare('SELECT * FROM claims').all(),
            retractions: db.prepare('SELECT * FROM retractions').all(),
            connections: db.prepare('SELECT * FROM connections').all(),
            next_steps: db.prepare('SELECT * FROM next_steps ORDER BY priority').all(),
            stats: {
                claims_total: db.prepare('SELECT COUNT(*) as c FROM claims').get().c,
                claims_confirmed: db.prepare("SELECT COUNT(*) as c FROM claims WHERE status='confirmed'").get().c,
                claims_retracted: db.prepare("SELECT COUNT(*) as c FROM claims WHERE status='retracted'").get().c,
                retractions_total: db.prepare('SELECT COUNT(*) as c FROM retractions').get().c,
            }
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
        return true;
    }

    // POST new claim
    if (p === '/api/brain/claims' && req.method === 'POST') {
        let body = '';
        req.on('data', d => body += d);
        req.on('end', () => {
            const c = JSON.parse(body);
            db.prepare('INSERT INTO claims (id,text,status,frontier_id,detail,date) VALUES (?,?,?,?,?,?)')
                .run(c.id, c.text, c.status || 'confirmed', c.frontier_id, c.detail || null, c.date || new Date().toISOString().slice(0, 10));
            broadcast('claim_added', c);
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: true, id: c.id }));
        });
        return true;
    }

    // POST retraction
    if (p === '/api/brain/retractions' && req.method === 'POST') {
        let body = '';
        req.on('data', d => body += d);
        req.on('end', () => {
            const r = JSON.parse(body);
            db.prepare('INSERT INTO retractions (id,claim_text,reason,claim_id,date) VALUES (?,?,?,?,?)')
                .run(r.id, r.claim_text, r.reason, r.claim_id || null, r.date || new Date().toISOString().slice(0, 10));
            if (r.claim_id) {
                db.prepare("UPDATE claims SET status='retracted', retraction_id=?, updated_at=datetime('now') WHERE id=?")
                    .run(r.id, r.claim_id);
            }
            broadcast('retraction_added', r);
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: true, id: r.id }));
        });
        return true;
    }

    // PATCH claim status
    if (p.startsWith('/api/brain/claims/') && req.method === 'PATCH') {
        const id = p.split('/').pop();
        let body = '';
        req.on('data', d => body += d);
        req.on('end', () => {
            const update = JSON.parse(body);
            const allowedFields = ['text', 'status', 'frontier_id', 'detail', 'date', 'retraction_id'];
            const safeKeys = Object.keys(update).filter(k => allowedFields.includes(k));
            if (safeKeys.length === 0) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'No valid fields' }));
                return;
            }
            const fields = safeKeys.map(k => `${k}=?`).join(',');
            const values = safeKeys.map(k => update[k]);
            db.prepare(`UPDATE claims SET ${fields}, updated_at=datetime('now') WHERE id=?`).run(...values, id);
            broadcast('claim_updated', { id, ...update });
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: true }));
        });
        return true;
    }

    // GET claim markdown documentation
    if (p.match(/^\/api\/brain\/claims\/(C-\d+)\/doc$/) && req.method === 'GET') {
        const id = p.match(/^\/api\/brain\/claims\/(C-\d+)\/doc$/)[1];
        const fs = require('fs');
        const path = require('path');
        const brainDir = path.join(__dirname, 'obsidian', 'brain');
        let docs = [];
        
        function scan(dir) {
            if (!fs.existsSync(dir)) return;
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
                    scan(full);
                } else if (entry.isFile() && entry.name.endsWith('.md') && !['REGISTRY.md', 'CLAIMS.md'].includes(entry.name)) {
                    const content = fs.readFileSync(full, 'utf8');
                    // simple naive check
                    if (content.includes(id)) {
                        docs.push({ path: full.replace(brainDir, '').replace(/\\/g, '/'), content: content });
                    }
                }
            }
        }
        scan(brainDir);
        
        // Ordenação inteligente: penaliza arquivos de índice (TIMELINE, STATE) e premia o documento principal
        docs.sort((a, b) => {
            const nameA = a.path.split('/').pop().toLowerCase();
            const nameB = b.path.split('/').pop().toLowerCase();
            const indexes = ['timeline.md', 'state.md', 'roadmap.md', 'readme.md'];
            const isIdxA = indexes.includes(nameA);
            const isIdxB = indexes.includes(nameB);
            
            if (isIdxA && !isIdxB) return 1;
            if (!isIdxA && isIdxB) return -1;
            
            // Premia arquivos que tem o ID num header (ex: # C-010 ou # C-001, C-002)
            const regex = new RegExp(`^#+.*(?:^|[^0-9])${id}(?![0-9])`, 'm');
            const hA = regex.test(a.content);
            const hB = regex.test(b.content);
            if (hA && !hB) return -1;
            if (!hA && hB) return 1;
            
            return 0;
        });
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(docs));
        return true;
    }

    // GET proposals
    if (p === '/api/brain/proposals' && req.method === 'GET') {
        const fs = require('fs');
        const path = require('path');
        const propsDir = path.join(__dirname, 'obsidian', 'brain', 'propostas');
        let proposals = [];
        if(fs.existsSync(propsDir)) {
            const dirs = fs.readdirSync(propsDir, {withFileTypes: true});
            for(const d of dirs) {
                if(d.isDirectory() && !d.name.startsWith('.')) {
                    const jsonPath = path.join(propsDir, d.name, 'proposal.json');
                    if(fs.existsSync(jsonPath)) {
                        try {
                            const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
                            proposals.push({ dir: d.name, ...data });
                        } catch(e) {}
                    }
                }
            }
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(proposals));
        return true;
    }

    // POST archive proposal
    if (p === '/api/brain/proposals/archive' && req.method === 'POST') {
        const fs = require('fs');
        const path = require('path');
        let body = '';
        req.on('data', d => body += d);
        req.on('end', () => {
            const { dir, status } = JSON.parse(body); // status: approved | rejected
            const propsDir = path.join(__dirname, 'obsidian', 'brain', 'propostas');
            const targetDir = path.join(propsDir, dir);
            if(fs.existsSync(targetDir)) {
                const jsonPath = path.join(targetDir, 'proposal.json');
                if(fs.existsSync(jsonPath)) {
                    fs.renameSync(jsonPath, path.join(targetDir, `${status}.json`));
                }
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ ok: true }));
        });
        return true;
    }

    // GET specific system doc
    if (p.match(/^\/api\/brain\/system-docs\/(.+)$/) && req.method === 'GET') {
        const docName = p.match(/^\/api\/brain\/system-docs\/(.+)$/)[1];
        const fs = require('fs');
        const path = require('path');
        const brainDir = path.join(__dirname, 'obsidian', 'brain');
        // Prevent path traversal
        const safeName = path.basename(docName);
        const file = path.join(brainDir, safeName);
        if (fs.existsSync(file)) {
            const content = fs.readFileSync(file, 'utf8');
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ path: safeName, content: content }));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'File not found' }));
        }
        return true;
    }

    // GET file by name
    if (p.startsWith('/api/brain/find-doc') && req.method === 'GET') {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const name = url.searchParams.get('name');
        const fs = require('fs');
        const path = require('path');
        const brainDir = path.join(__dirname, 'obsidian', 'brain');
        
        let found = null;
        
        function scan(dir) {
            if (!fs.existsSync(dir) || found) return;
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                if (found) break;
                const full = path.join(dir, entry.name);
                if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
                    scan(full);
                } else if (entry.isFile() && entry.name === name) {
                    found = { path: full.replace(brainDir, '').replace(/\\/g, '/'), content: fs.readFileSync(full, 'utf8') };
                }
            }
        }
        scan(brainDir);
        
        if (found) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(found));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Not found' }));
        }
        return true;
    }

    return false; // not handled
}

module.exports = { initDB, api, broadcast };
