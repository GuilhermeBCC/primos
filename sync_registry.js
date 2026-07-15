const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const REGISTRY_PATH = path.join(__dirname, 'obsidian', 'brain', 'REGISTRY.md');
const DB_PATH = path.join(__dirname, 'obsidian', 'data', 'brain.db');

function syncRegistryToDB() {
    if (!fs.existsSync(REGISTRY_PATH)) {
        console.log("REGISTRY.md não encontrado.");
        return;
    }

    const content = fs.readFileSync(REGISTRY_PATH, 'utf8');
    const db = new Database(DB_PATH);

    console.log("Iniciando sincronização REGISTRY.md -> SQLite...");

    try {
        db.exec('BEGIN TRANSACTION');

        // Extract Frontiers
        // Format: ### F-01: Uniformidade Tensorial Vaughan
        const frontiersMap = {};
        const frontierRegex = /###\s+(F-\d+):\s+(.+)/g;
        let match;
        while ((match = frontierRegex.exec(content)) !== null) {
            const id = match[1].trim();
            const title = match[2].trim();
            // Default colors/icons based on ID
            const color = id === 'F-01' ? '#3b82f6' : id === 'F-02' ? '#10b981' : '#f59e0b';
            
            db.prepare('INSERT OR IGNORE INTO frontiers (id, title, status, icon, color) VALUES (?, ?, ?, ?, ?)')
              .run(id, title, 'ativa', '📌', color);
            
            db.prepare('UPDATE frontiers SET title=? WHERE id=?').run(title, id);
            frontiersMap[id] = id;
        }

        // Extract Claims
        // Format: | C-001 | R_k → 2 ... | ✅ | `prova.md` | 14/mai |
        // But wait, how do we know the frontier of a claim?
        // We can find the closest previous `### Fronteira F-NN:` header.
        
        const lines = content.split('\n');
        let currentFrontier = null;
        
        for (const line of lines) {
            // Find frontier headers in the Claims section
            const fMatch = line.match(/###\s+Fronteira\s+(F-\d+)/);
            if (fMatch) {
                currentFrontier = fMatch[1];
                continue;
            }

            // Find claim rows
            // | C-001 | R_k → 2 no regime... | ✅ | ...
            const cMatch = line.match(/^\|\s*(C-\d+)\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
            if (cMatch) {
                const id = cMatch[1].trim();
                const text = cMatch[2].trim();
                const statusStr = cMatch[3].trim();
                
                let status = 'confirmed';
                if (statusStr.includes('❌') || statusStr.includes('R-')) status = 'retracted';
                if (statusStr.includes('⚠️')) status = 'partial';

                if (currentFrontier) {
                    db.prepare('INSERT OR IGNORE INTO claims (id, text, status, frontier_id, date) VALUES (?, ?, ?, ?, ?)')
                      .run(id, text, status, currentFrontier, new Date().toISOString().slice(0, 10));
                    
                    db.prepare(`UPDATE claims SET text=?, status=?, frontier_id=?, updated_at=datetime('now') WHERE id=?`)
                      .run(text, status, currentFrontier, id);
                }
            }
        }

        db.exec('COMMIT');
        console.log("Sincronização concluída com sucesso!");

    } catch (e) {
        db.exec('ROLLBACK');
        console.error("Erro na sincronização:", e);
    }
}

// Allow to be run directly or imported
if (require.main === module) {
    syncRegistryToDB();
}

module.exports = syncRegistryToDB;
