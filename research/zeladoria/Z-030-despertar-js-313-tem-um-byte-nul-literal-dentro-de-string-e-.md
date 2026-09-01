---
id: Z-030
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-030 — despertar.js:313 tem um byte NUL literal dentro de string, e grep/rg passam a tratar a ferramenta central do fluxo como binario

## O que esta errado

`research/ferramentas/despertar.js:313` contem o byte `0x00` literal dentro da template string da chave de cache (`${baseRepo}<NUL>${arquivoRelativo}`), no offset 18036; entrou no autocommit `5726a628` (2026-09-01) e nao existe em `3cfd671d`. Efeito medido: `grep -n bloqueada research/ferramentas/despertar.js` responde `Binary file matches` e `git diff` mostra `Binary files differ` — a ferramenta central do fluxo ficou invisivel a toda busca e revisao por texto. O arquivo continua UTF-8 valido e o Node o executa normalmente.

## O menor conserto

Trocar o byte literal pela sequencia de escape `\u0000` na mesma string (`${baseRepo}\u0000${arquivoRelativo}`). O valor em tempo de execucao e identico, entao a chave de cache nao muda. Verificacao: `node -e` contando bytes < 0x09 no arquivo devolve 0, `grep -c bloqueada` volta a contar linhas, e `npm test` continua verde.
