---
id: research.evidencias.cornacchia-v2.sidecar
tipo_documento: evidencia.saida_bruta
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
alvo: research/evidencias/cornacchia-v2.cpp
---

# Sucessor `cornacchia_v2` (T-235, OP-893)

Bytes idênticos a `research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp`
(sha256 `82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0`, conferido antes e
depois da cópia). Executor: `cientifico-T235-s1`; parecer: `RC-T-235` (`critico-T235-s1`);
integração: `integrador-T235-s2`.

Regeneração da medição (arquivos em `cornacchia-v2-medicao/`, bytes idênticos aos da outbox:
`gera-medicao.js` `5358c820...`, `main-medicao.inc` `fec4b9f3...`; o `.inc` tem de ficar ao lado do
gerador, que o lê por `__dirname`):

```
node research/evidencias/cornacchia-v2-medicao/gera-medicao.js \
  <m2_ec_fast.cpp sha256 4a367ad3...> research/evidencias/cornacchia-v2.cpp medicao.cpp
g++ -O2 -std=c++17 -o medicao medicao.cpp && ./medicao 1000000
```

Saída reproduzida pelo integrador em 2026-10-11 e comparada com `diff` a
`research/tarefas/T-235/outbox/tabelas/medicao-1e6.txt`: idêntica.

Limite: trocar `cornacchia` por `cornacchia_v2` em `compute_ap_fast` não é drop-in (guarda
`c[i]==-c[0]` do chamador depende da ordem de (s,t)); ver `OP-899` e `RC-T-235`. A troca não foi feita.

Histórico: `cornacchia-v2.cpp.meta.log.md`.
