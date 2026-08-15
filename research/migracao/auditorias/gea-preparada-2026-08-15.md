---
id: research.migracao.auditoria.gea-preparada-2026-08-15
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-035
prefixo: GEA
criado_em: 2026-08-15
atualizado_em: 2026-08-15
destino_canonico_pretendido: research/migracao/auditorias/gea-preparada-2026-08-15.md
---

# Auditoria de fidelidade — linhagem GEA (fase `preparada`)

> **Integrado no destino canônico.** Escrito pelo executor na `outbox/` de `T-035` — nenhum
> papel do fluxo escreve em `research/migracao/auditorias/` — e movido para cá por `agente-3`
> (`revisor-integrador`) em 15/ago, no segundo ato, junto do `preparar-linhagem.js aplicar`.
> O corpo abaixo é o entregue, sem alteração: só esta nota mudou, porque a anterior afirmava
> estar na `outbox/`. A cópia entregue permanece em
> `research/tarefas/T-035/outbox/auditoria-fidelidade-gea.md`.

## 1. Escopo auditado

1 documento, o único `migrar=sim` do lab `generalizacao_espectral_algebrica`. Transcrição
verbatim para a fase `preparada`. O legado permanece autoritativo.

## 2. Cadeia de digests — origem, cópia congelada, preparado

| artefato | caminho | bytes | sha256 |
|---|---|---:|---|
| origem legada | `obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md` | 2850 | `a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15` |
| cópia congelada no bundle | `bundle/arquivos/obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md` | 2850 | `a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15` |
| preparado | `outbox/linhagens/gea/GEA-01-hipotese-espectral-aneis.md` | 3589 | `876869e54c8d42166051a48960d3e1b8524207f80304c1c10e0872d5f28cd1cc` |

**Origem e cópia congelada têm o mesmo digest.** O pré-registro do bundle (critério 3) exigia
`a8c84f94…`, 2.850 bytes: confere nas duas colunas. O digest do preparado é outro por
construção — ele carrega o cabeçalho de migração acima do corpo — e é o corpo, não o arquivo,
que tem de ser verbatim.

## 3. Corpo verbatim — 1 de 1

    dest.endsWith(orig) === true

Medido com `fs.readFileSync(..., "utf8")` sobre a **cópia congelada** em `arquivos/`, não sobre
o legado vivo. Os 739 bytes de diferença (3589 − 2850) são exatamente o front matter mais o
bloco de citação de migração prefixados ao corpo; nenhum byte do original foi alterado,
reordenado ou suprimido.

O digest da origem que o preparado declara no corpo do cabeçalho — `a8c84f9410a00423…` — é
prefixo do digest medido da origem. Confere.

## 4. ID — sem renumeração

    GEA-01-hipotese-espectral-aneis  <-  obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md

Idêntico ao ID pré-medido na montagem. O basename não casa o padrão de ID local (`B-`, `N-`,
`P-`, `exp-`), então o ID veio do slug do nome do arquivo, e por isso o `01` inicial sobrevive.
Nenhum ID histórico foi renumerado: o legado não numera este documento em série própria.

## 5. Nenhum campo epistemológico atribuído

Front matter integral do preparado:

    id: GEA-01-hipotese-espectral-aneis
    tipo_documento: investigacao.hipoteses
    estado_documental: em_revisao
    autoria: Guilherme Farias Lima
    criado_em: 2026-08-15
    atualizado_em: 2026-08-15

Não há `rigor`, `validade`, `confianca`, `status`, `nivel` nem equivalente. `tipo_documento`
não foi escolhido pelo executor: veio verbatim da linha da lista de trabalho, que já declarava
`investigacao.hipoteses`. `estado_documental` é estado documental, não epistemológico.

## 6. Declarações de estado transcritas: **zero, e isso foi conferido**

A ferramenta reportou `0 com declaracao de estado transcrita`, e o preparado diz *"o original
declara: nada sobre status ou rigor"*. Conferido contra a cópia congelada: o original **não
tem** linha de `Status:`, `Nível:`, `Rigor:` nem `Validade:` — ele abre direto em
`# Hipótese Espectral em Anéis de Inteiros Algébricos`. A lista vazia é verdade medida, e não
o defeito de transcrever-de-menos que `OP-039` registrou.

## 7. Fronteira de escrita

`git status --porcelain` após a preparação, restrito ao que este ator escreveu:

    ?? research/tarefas/T-035/outbox/

Nada em `obsidian/`. Nada em `research/linhagens/`. Nada em `research/migracao/propriedade.md`.
Nada em `research/migracao/auditorias/`. A ferramenta rodou **com** `--destino` e confirmou por
saída própria: *"propriedade.md NAO foi tocado"*.

## 8. Divergência encontrada — arquivo fora da allowlist (`OP-070`)

`preparar-linhagem.js` gravou **dois** arquivos em `outbox/linhagens/gea/`:

| arquivo | na allowlist? | `validate-outbox` responde |
|---|---|---|
| `GEA-01-hipotese-espectral-aneis.md` | sim | caminho resolvido |
| `GEA-01-hipotese-espectral-aneis.log.md` | **não** | **`OUTBOX_DENIED`** |

Medido, não inferido:

    node research/ferramentas/montar-contexto.js validate-outbox       --bundle research/tarefas/T-035/bundle       --path linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md
    -> [OUTBOX_DENIED] Saida nao autorizada: linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md

O `.log.md` é o histórico append-only que `historico-de-arquivo.md` exige, emitido pela própria
ferramenta — não é escrita avulsa do executor, e suprimi-lo quebraria aquele protocolo. A
ferramenta o grava por `fs` direto e nunca chama `validateOutboxWrite`, então nada barrou a
escrita; a negação só aparece para quem for conferir. A allowlist congelada na montagem lista
cinco caminhos e não previu o histórico. **Registrado como `OP-070`, não contornado.**

**Conferido que isto NÃO é regressão de `OP-047`.** Aquela oportunidade (encerrada) trata do
mesmo `.log.md` na mesma rota `--destino`, mas de outro eixo: o `alvo`/`id` apontarem para
caminho transitório. O conserto dela está de pé — `preparar-linhagem.js:352-358` reescreve
`alvo` no ato de `aplicar` em vez de copiar o arquivo como está. Logo o `.log.md` desta outbox
trazer `alvo: research/tarefas/T-035/outbox/...` é o estado **pré-`aplicar` esperado**. O
conteúdo foi conferido: uma entrada, `criacao`, digest `876869e54c8d`, prefixo do digest medido
do preparado.

## 9. Veredito

Os oito critérios de aceitação do bundle foram medidos. Sete conferem sem ressalva. O oitavo —
"nenhuma escrita fora de `outbox/`" — confere: a escrita extra está **dentro** da `outbox/`, e
**fora da allowlist** dela, que é o que a §8 registra e `OP-070` carrega para fora desta pasta.
Nenhuma divergência de digest e nenhuma divergência de corpo: nada aqui interrompe a entrega.

`npm run research:preflight` passa: 1647 documentos, 1647 IDs, 0 avisos.
