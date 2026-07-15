/**
 * audit.js — Validador de Integridade do Research Registry
 * 
 * Simula funcionalidades do Obsidian:
 * - Wikilinks [[C-NNN]] com resolução e backlinks
 * - Tags #retratado #confirmado etc.
 * - Validação de frontmatter YAML
 * - Detecção de claims retratados sendo citados como válidos
 * - Detecção de links quebrados
 * 
 * Uso: node audit.js [--fix]
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LEGACY = path.join(ROOT, 'brain', 'codigo');
const REGISTRY = path.join(ROOT, 'brain', 'REGISTRY.md');

// ═══ CORES ═══
const R = '\x1b[31m', G = '\x1b[32m', Y = '\x1b[33m', B = '\x1b[34m', 
      M = '\x1b[35m', C = '\x1b[36m', W = '\x1b[0m', BOLD = '\x1b[1m';

let errors = 0, warnings = 0, ok = 0;

function err(msg, file = '') { errors++; console.log(`  ${R}✗${W} ${msg}${file ? ` ${B}(${path.basename(file)})${W}` : ''}`); }
function warn(msg, file = '') { warnings++; console.log(`  ${Y}⚠${W} ${msg}${file ? ` ${B}(${path.basename(file)})${W}` : ''}`); }
function good(msg) { ok++; console.log(`  ${G}✓${W} ${msg}`); }

// ═══ 1. PARSE REGISTRY ═══
function parseRegistry() {
    if (!fs.existsSync(REGISTRY)) {
        err('REGISTRY.md não encontrado!');
        return null;
    }
    const content = fs.readFileSync(REGISTRY, 'utf-8');
    const claims = new Map(); // ID → { status, claim, date }
    const retractions = new Map(); // R-NN → { claim, date, reason }
    
    // Parse claims table (lines with | C-NNN |)
    const claimRegex = /\|\s*(C-\d+)\s*\|\s*(.+?)\s*\|\s*(✅|⚠️|❌\s*R-\d+)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|/g;
    let m;
    while ((m = claimRegex.exec(content)) !== null) {
        const id = m[1];
        const claim = m[2].trim();
        const statusRaw = m[3].trim();
        const isRetracted = statusRaw.includes('❌');
        claims.set(id, {
            claim,
            status: isRetracted ? 'RETRACTED' : statusRaw.includes('⚠') ? 'PARTIAL' : 'CONFIRMED',
            retraction: isRetracted ? statusRaw.match(/R-\d+/)?.[0] : null,
            evidence: m[4].trim(),
            date: m[5].trim()
        });
    }
    
    // Parse retractions table
    const retractRegex = /\|\s*(R-\d+)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|/g;
    while ((m = retractRegex.exec(content)) !== null) {
        retractions.set(m[1], {
            claim: m[2].trim(),
            date: m[3].trim(),
            reason: m[4].trim(),
            evidence: m[5].trim()
        });
    }
    
    return { claims, retractions, content };
}

// ═══ 2. SCAN ALL MD FILES ═══
function scanAllMdFiles(dir, files = []) {
    if (!fs.existsSync(dir)) return files;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
            scanAllMdFiles(full, files);
        } else if (entry.isFile() && entry.name.endsWith('.md')) {
            files.push(full);
        }
    }
    return files;
}

// ═══ 3. CHECK WIKILINKS [[C-NNN]] ═══
function checkWikilinks(files, claims) {
    console.log(`\n${BOLD}═══ WIKILINKS [[C-NNN]] ═══${W}\n`);
    const backlinks = new Map(); // C-NNN → [files that reference it]
    let totalLinks = 0;
    
    for (const file of files) {
        if (file === REGISTRY) continue; // Don't check registry against itself
        const content = fs.readFileSync(file, 'utf-8');
        const linkRegex = /\[\[(C-\d+)\]\]/g;
        let m;
        while ((m = linkRegex.exec(content)) !== null) {
            const id = m[1];
            totalLinks++;
            if (!backlinks.has(id)) backlinks.set(id, []);
            backlinks.get(id).push(file);
            
            if (!claims.has(id)) {
                err(`Link quebrado: [[${id}]] — claim não existe no Registry`, file);
            }
        }
    }
    
    if (totalLinks === 0) {
        warn('Nenhum wikilink [[C-NNN]] encontrado nos documentos. Considere migrar referências.');
    } else {
        good(`${totalLinks} wikilinks encontrados em ${files.length} arquivos`);
    }
    
    return backlinks;
}

// ═══ 4. CHECK RETRACTED CLAIMS USED AS VALID ═══
function checkRetractedUsage(files, claims) {
    console.log(`\n${BOLD}═══ CLAIMS RETRATADOS CITADOS COMO VÁLIDOS ═══${W}\n`);
    
    const retracted = [...claims.entries()].filter(([, v]) => v.status === 'RETRACTED');
    const retractedTexts = retracted.map(([id, v]) => ({
        id,
        // Extract key phrases from retracted claims to search
        phrases: v.claim.replace(/~~/g, '').split(/[,;]/).map(s => s.trim()).filter(s => s.length > 10)
    }));
    
    for (const file of files) {
        if (file === REGISTRY) continue;
        if (file.includes('scratch') || file.includes('arquivo_docs_antigos')) continue;
        const content = fs.readFileSync(file, 'utf-8');
        const relPath = path.relative(ROOT, file);
        
        // Check for retracted claim IDs used without strikethrough
        for (const [id, info] of retracted) {
            // If file mentions claim ID without ❌ or ~~ nearby
            const idRegex = new RegExp(`(?<!~~.*?)\\b${id}\\b(?!.*?~~)`, 'g');
            if (content.includes(id) && !content.includes(`~~${id}~~`) && !content.includes(`❌`) && file !== REGISTRY) {
                // Check if it's in a context that implies validity
                const lines = content.split('\n');
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes(id) && !lines[i].includes('~~') && !lines[i].includes('❌') && !lines[i].includes('RETRAT')) {
                        warn(`${relPath}:${i+1} — cita ${id} (RETRATADO) sem marcação de retratação`);
                    }
                }
            }
        }
        
        // Check for specific retracted phrases
        if (content.includes('1-6/π²') || content.includes('1 - 6/π²') || content.includes('1-6/\\pi^2')) {
            if (!content.includes('RETRAT') && !content.includes('~~') && !content.includes('retrat')) {
                err(`${relPath} — menciona "1-6/π²" sem marcar como RETRATADO`, file);
            }
        }
    }
    
    if (errors === 0) good('Nenhum claim retratado citado como válido');
}

// ═══ 5. CHECK TAGS ═══
function checkTags(files) {
    console.log(`\n${BOLD}═══ TAGS ═══${W}\n`);
    const tagMap = new Map();
    
    for (const file of files) {
        const content = fs.readFileSync(file, 'utf-8');
        const tagRegex = /#(retratado|confirmado|parcial|hipotese|R[0-4]|F-\d+|C-\d+)\b/g;
        let m;
        while ((m = tagRegex.exec(content)) !== null) {
            const tag = m[1];
            if (!tagMap.has(tag)) tagMap.set(tag, []);
            tagMap.get(tag).push(file);
        }
    }
    
    if (tagMap.size > 0) {
        good(`${tagMap.size} tags únicas encontradas:`);
        for (const [tag, files] of [...tagMap.entries()].sort()) {
            console.log(`    #${tag}: ${files.length} arquivo(s)`);
        }
    } else {
        warn('Nenhuma tag encontrada. Considere adicionar #retratado, #confirmado etc.');
    }
}

// ═══ 6. CHECK FILE REFERENCES ═══
function checkFileRefs(files) {
    console.log(`\n${BOLD}═══ REFERÊNCIAS A ARQUIVOS ═══${W}\n`);
    let broken = 0, valid = 0;
    
    for (const file of files) {
        const content = fs.readFileSync(file, 'utf-8');
        // Match patterns like `pesquisas/.../arquivo.md` or `codigo/programa.cpp`
        const refRegex = /📄\s*`([^`]+)`/g;
        let m;
        while ((m = refRegex.exec(content)) !== null) {
            const ref = m[1];
            const fullPath = path.join(ROOT, ref);
            if (fs.existsSync(fullPath)) {
                valid++;
            } else {
                // Try relative to file
                const relPath = path.join(path.dirname(file), ref);
                if (fs.existsSync(relPath)) {
                    valid++;
                } else {
                    err(`Link quebrado: 📄 ${ref}`, file);
                    broken++;
                }
            }
        }
    }
    
    if (valid > 0) good(`${valid} referências de arquivo válidas`);
    if (broken === 0 && valid > 0) good('Nenhuma referência quebrada');
}

// ═══ 7. REGISTRY INTEGRITY ═══
function checkRegistryIntegrity(registry) {
    console.log(`\n${BOLD}═══ INTEGRIDADE DO REGISTRY ═══${W}\n`);
    const { claims, retractions } = registry;
    
    // Every retracted claim should have a retraction entry
    for (const [id, info] of claims) {
        if (info.status === 'RETRACTED' && info.retraction) {
            if (!retractions.has(info.retraction)) {
                err(`${id} referencia retratação ${info.retraction} que não existe na §3`);
            } else {
                good(`${id} → ${info.retraction}: retratação documentada`);
            }
        }
    }
    
    // Stats
    const confirmed = [...claims.values()].filter(c => c.status === 'CONFIRMED').length;
    const partial = [...claims.values()].filter(c => c.status === 'PARTIAL').length;
    const retracted = [...claims.values()].filter(c => c.status === 'RETRACTED').length;
    
    console.log(`\n  ${C}Claims:${W} ${confirmed} ✅ | ${partial} ⚠️ | ${retracted} ❌`);
    console.log(`  ${C}Retratações:${W} ${retractions.size}`);
}

// ═══ 8. GENERATE BACKLINK INDEX ═══
function generateBacklinks(backlinks, claims) {
    console.log(`\n${BOLD}═══ BACKLINKS (quem referencia cada claim) ═══${W}\n`);
    
    if (backlinks.size === 0) {
        warn('Sem backlinks — use [[C-NNN]] nos documentos para ativar');
        return;
    }
    
    for (const [id, files] of [...backlinks.entries()].sort()) {
        const info = claims.get(id);
        const statusIcon = info?.status === 'RETRACTED' ? '❌' : info?.status === 'PARTIAL' ? '⚠️' : '✅';
        console.log(`  ${statusIcon} ${id}: referenciado por ${files.length} arquivo(s)`);
        for (const f of files) {
            console.log(`     └─ ${path.relative(ROOT, f)}`);
        }
    }
}

// ═══ MAIN ═══
function main() {
    console.log(`\n${BOLD}${M}╔══════════════════════════════════════════════════════╗${W}`);
    console.log(`${BOLD}${M}║  AUDIT.JS — Validador de Integridade da Pesquisa    ║${W}`);
    console.log(`${BOLD}${M}║  Simulador Obsidian: Links, Backlinks, Tags, Regras ║${W}`);
    console.log(`${BOLD}${M}╚══════════════════════════════════════════════════════╝${W}`);
    
    // Parse Registry
    const registry = parseRegistry();
    if (!registry) { process.exit(1); }
    
    good(`Registry carregado: ${registry.claims.size} claims, ${registry.retractions.size} retratações`);
    
    // Scan files (obsidian + legacy)
    const files = scanAllMdFiles(ROOT);
    if (fs.existsSync(LEGACY)) scanAllMdFiles(LEGACY, files);
    good(`${files.length} arquivos .md encontrados (obsidian + legado)`);
    
    // Run checks
    checkRegistryIntegrity(registry);
    const backlinks = checkWikilinks(files, registry.claims);
    checkRetractedUsage(files, registry.claims);
    checkTags(files);
    checkFileRefs(files);
    generateBacklinks(backlinks, registry.claims);
    
    // Summary
    console.log(`\n${BOLD}═══ RESUMO ═══${W}\n`);
    console.log(`  ${G}✓ ${ok} OK${W}  |  ${Y}⚠ ${warnings} avisos${W}  |  ${R}✗ ${errors} erros${W}`);
    
    if (errors > 0) {
        console.log(`\n  ${R}${BOLD}FALHOU${W} — ${errors} violação(ões) de integridade detectada(s).`);
        console.log(`  Corrija antes de continuar a pesquisa.\n`);
        process.exit(1);
    } else if (warnings > 0) {
        console.log(`\n  ${Y}${BOLD}ATENÇÃO${W} — ${warnings} aviso(s). Funcional mas pode melhorar.\n`);
    } else {
        console.log(`\n  ${G}${BOLD}PASSOU${W} — pesquisa íntegra. ✅\n`);
    }
}

main();
