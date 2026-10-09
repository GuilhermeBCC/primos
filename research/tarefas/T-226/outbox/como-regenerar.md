---
id: T-226.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-226
ator: cientifico-T226-s1
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Como regenerar T-226

Comandos na raiz do repositório, Node `v26.7.0`.

## 1. Fontes externas (etapa 0; exige rede)

Em um diretório vazio, fora do repositório, baixar com `curl -sSL -A "Mozilla/5.0" -o <arquivo> <url>`:

| arquivo | URL |
|---|---|
| `ziller-1903.11973v2.pdf` | `https://arxiv.org/pdf/1903.11973v2` |
| `ziller-morack-1611.03310.pdf` | `https://arxiv.org/pdf/1611.03310` |
| `costello-watts-1208.5342v2.pdf` | `https://arxiv.org/pdf/1208.5342v2` |
| `hajdu-saradha-preprint-jacobsrev.pdf` | `https://dea.lib.unideb.hu/server/api/core/bitstreams/47cc1a12-eea7-4f8e-b6cc-e40a9d7b105e/content` |

1. Conferir o `sha256` de cada PDF contra o campo `fonte_sha256_pdf` do extrato correspondente em
   `research/tarefas/T-226/fontes-externas/`.
2. Extrair o texto com `pdftotext -layout -enc UTF-8 <pdf> <txt>` (pdftotext 4.00). Os nomes dos
   `.txt` são os do script: `ziller.txt`, `ziller-morack-1611.03310.txt`,
   `hajdu-saradha-preprint-jacobsrev.txt` e `costello-watts-1208.5342v2.txt`. Conferir o `sha256`
   contra `extracao_sha256_texto_integral`.
3. Regerar os extratos, num diretório de saída à parte, e comparar com os congelados:
   `node research/tarefas/T-226/fontes-externas/extrato226.js <dir dos PDFs e .txt> <dir de saída>`.
   Para os bytes baterem, a varredura usa o mesmo `process.version` (`v26.7.0`), que é impresso no
   extrato.

Tentativas sem sucesso, registradas para quem refizer: os PDFs de `ams.org` (Hajdu–Saradha 2012,
Costello–Watts 2015 e Hagedorn 2009, em Math. Comp.) devolveram HTTP 403 em 2026-10-09.

## 2. Bundle

```
node research/ferramentas/montar-contexto.js build --task-dir research/tarefas/T-226 --project-root . --manifest research/tarefas/T-226/manifesto-montagem.md
```

Ele produziu `bundle:9ce23d17-303d-4719-911e-49370974ef0b`, com 50 fontes e `totalBytes` 740348
(`bundle/prova-contexto.md`). O comando só se refaz com `bundle/` vazio.

O portão de precedência da montagem tem o comando e a saída integral em
`research/tarefas/T-226/montagem/portao-precedencia.md`.

## 3. Etapa 1 (sem rede, só o bundle)

```
node research/tarefas/T-226/outbox/codigo/verifica-trechos.js > research/tarefas/T-226/outbox/tabelas/verifica-trechos.txt
node research/tarefas/T-226/outbox/codigo/razao-k2.js > research/tarefas/T-226/outbox/tabelas/razao-k2.txt
```

Saídas esperadas:

- `verifica-trechos.js`: `trechos: 30; ausentes: 0; controles negativos achados: 0/4`, com exit 0.
  O exit é 1 se faltar um trecho e 2 se um controle negativo for achado.
- `razao-k2.js`: `checagens de consistencia: 0 erro(s)` e a linha
  `k=25: p_25=97; h(25)=j(P_25) ZIM=258, ZIL=258; H(25) ZIL=258; j(P_25)-1=257`.

Digests das saídas desta entrega (bytes do arquivo, LF):

| arquivo | sha256 |
|---|---|
| `codigo/razao-k2.js` | `e118c3412681122b03d8e2e5bc56caf425a55e1b176b8817abeb0aace757ba98` |
| `codigo/verifica-trechos.js` | `d014346054d244aee47335b221bdc17cab18903d74aee239c88f910f526cad4f` |
| `tabelas/razao-k2.txt` | `1a06b663d1f5f97f91697a8bd2b00401b3189e38f290fce0a24a651bfa17226c` |
| `tabelas/verifica-trechos.txt` | `39afe38f4d0881ebafaf7f047ca4668a101b340d43145ee66a58147122b61a6b` |
