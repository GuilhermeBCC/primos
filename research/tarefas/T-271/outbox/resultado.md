---
id: RES-T-271
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-271
ator: cientifico-T271-s1
bundle_id: bundle:d0c40adc-9b73-497f-bc11-3fe03804b2cb
criado_em: 2026-10-26
atualizado_em: 2026-10-26
---

# RES-T-271 — Aviso da licença Apache-2.0 nos 10 integrais de `fontes-t225/openai-math/integral/`

**Estado de execução: `passou`** (o critério de morte não disparou: LICENSE de `fd4aeeb2` é Apache-2.0 e nenhum dos 10 sidecars ficou com `nao_verificada`). Isso é execução satisfeita, não licença por manuscrito conferida. Rigor: R0 (tarefa documental, nada numérico).

## 1. O que foi conferido, com o comando

Etapa 0, com rede, em tmpdir vazio, nada baixado foi executado.

| afirmação | comando / saída |
|---|---|
| o LICENSE existia em `fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb` | `curl -sS -L https://raw.githubusercontent.com/openai/math/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/LICENSE`: HTTP 200, 11357 B |
| sha256 | `sha256sum LICENSE` = `c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4` |
| é a Apache 2.0 padrão | `git hash-object LICENSE` = `261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64` (o mesmo blob que o sidecar de T-270 declara para o texto padrão); `grep -c "Version 2.0, January 2004"` = 1; primeira linha "Apache License" |
| idêntico ao de `7ef5c0cc` | `cmp LICENSE fontes-t270/openai-math/LICENSE` sem diferença (mesmo sha256) |
| sem NOTICE em `fd4aeeb2` | raw `NOTICE`, `NOTICE.md`, `NOTICE.txt`: HTTP 404 nos três; listagem da raiz (`api.github.com/repos/openai/math/contents/?ref=fd4aeeb2…`, HTTP 200): `CONTENTS.md LICENSE README.md history.md lean overview.pdf overview.tex preprints reasoning_traces` (o LICENSE aparece na mesma listagem: controle positivo) |

## 2. O que foi escrito

- `fontes-t271/openai-math/LICENSE` (cópia verbatim, sha256 acima) + `LICENSE.meta.md` + `LICENSE.meta.log.md` (`historico.js criar`). **Desvio do pedido, declarado:** o pedido dizia `fontes-t225/openai-math/LICENSE`, mas FONTES-E-ESCRITA §8 itens 1 e 3 tiram `fontes-t225/` do modelo e mandam cada tarefa criar a própria raiz `fontes-tNNN`; segui a norma.
- Os 10 sidecars `fontes-t225/openai-math/integral/*.layout.txt.meta.md`: campo `licenca` trocado de `nao_verificada` para "Apache-2.0 conferida no nível do repositório…" e seção "Aviso de licença e de modificação" (Apache-2.0 §4: cópia da licença, aviso de que o arquivo é texto extraído por `pdftotext` 4.00 e não o PDF, ausência de NOTICE, limite). Uma entrada `correcao` em cada `.meta.log.md` via `historico.js registrar`. `grep -l nao_verificada` nos 10 sidecars = 0.
- Os 10 `.txt` não foram tocados: `alvo_sha256` confere em 10 de 10 (script `node -e` sobre os sidecars e o disco) e `git status --short fontes-t225` lista só `.meta.md` e `.meta.log.md`.
- `fontes-t225/README.md` não foi alterado: o aviso mora nos sidecars.

## 3. O que NÃO foi conferido

- **Licença por manuscrito.** O LICENSE é do repositório; não há leitura do aviso de cada um dos 10 manuscritos como documento autônomo, e nada mostra que o repositório tenha o direito de licenciar cada texto de autores terceiros. O aviso não substitui isso. Decisão do dono (2026-10-26, OP-897): manter.
- **Aviso próprio nos PDFs.** Varredura nos 10 `.txt` (GNU grep 3.0; denominador: 10 de 10 arquivos, 2477564 B por `wc -c`, todos UTF-8): `grep -c -i -E "copyright|license|licence|all rights"` = 0 em cada um dos 10; `grep -c -i -E "©|creative commons|cc[- ]by|apache|spdx|permission"` = 0 em 9 e 1 em `011a` (linha 4021, a palavra matemática "permissions"). Controle positivo, mesma via: `grep -c -i -E theorem` = 47, 50, 7, 71, 131, 66, 43, 38, 96, 19 (003a, 003b, 003c, 007a, 011a, 011b, 011c, 012a, 021a, 026a). Limite: zero no texto extraído não prova ausência de aviso em imagem, em metadado do PDF ou em página que `pdftotext` não extraiu; os PDFs não foram reabertos.
- Se `pdftotext -layout` omitiu cabeçalhos ou rodapés dos PDFs: não medido.
- Se `fd4aeeb2` é o commit de onde cada um dos 10 PDFs veio: tomado dos `fonte_commit` e `fonte_url` dos sidecars de T-231; não reconferido contra os PDFs.

## 4. Anomalias

Uma, de norma: FONTES-E-ESCRITA §8.8 diz que não se escreve na cópia nem no sidecar de texto congelado; a exceção histórica do item 1 desobriga `fontes-t225/` dessa seção, e o objetivo da tarefa e o critério de morte exigem a edição do campo `licenca`. Editei só `licenca`, `atualizado_em` e o aviso acrescentado; nenhum campo de procedência mudou.

## 5. Fechamento

A estrutura abstrata deste resultado (copiar texto de terceiros exige a licença que o acompanha, conferida na revisão exata de onde veio) se aplica a outra frente? **sim**, às demais cópias externas rastreadas (`fontes-t270/` e `research/tarefas/T-080/fontes-externas/`): candidata é auditar, por sidecar, se `licenca` está conferida contra o commit de origem; custo é uma varredura de `licenca:` nos `.meta.md`; risco de falsa analogia: o texto de licença de repositório pode não cobrir obras de terceiros nele hospedadas.
