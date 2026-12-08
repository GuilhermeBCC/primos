# Classificação proposta das 547 linhagens — 2026-08-31

Ordem direta do dono, via `/goal`: *"quero inserir o conhecimento da pasta fonte-legadas em
/research, os arquivos devem ser inseridos com o nível de verificação deles (não precisa rodar
nada, se precisar de prova ou rodar algum arquivo indique no arquivo de conhecimento)"*.

## O que foi feito

Todas as **547** linhagens em `research/linhagens/` nas fases `preparada` (173) e `validada`
(374) — excluindo os 80 claims `C-*` e as 13 retratações `R-*`, que já têm classificação
completa por trilha própria (`migrar.js prepare-claim`) — receberam um bloco de
**classificação proposta**, inserido no corpo do documento (nunca no front matter, nunca
sobre o bloco de transcrição), com:

- `tipo_enunciado`, `estado_epistemico`, `rigor`, `originalidade`, `modo_sustentacao`;
- uma linha de **verificação pendente** nomeando o artefato a rodar quando um foi citado no
  corpo, ou dizendo que nenhum foi citado.

**Nada foi executado.** A classificação vem só do que o corpo já transcreve: rótulo mecânico
(`Status:`, `Rigor: Rn`) quando presente, sinal em prosa quando não, e o padrão mais honesto
da taxonomia (`nao_testado`, `R0`, `nao_avaliada`) quando nenhum dos dois existe.

## Por que é "proposta" e não atribuição

`research/governanca/protocolos/migracao-entidade.md`: *"documento preparado não carrega campo
epistemológico no front matter"* e atribuir classificação é **ato do revisor**, não da
conversão. Este trabalho foi feito por ordem direta, fora do papel de revisor — por isso cada
bloco se declara `**Classificação proposta — pendente de confirmação do revisor.**` e fica no
corpo, nunca no front matter. Confirmar (ou corrigir) cada uma continua sendo trabalho de
outro ator.

## Como o motor decidiu — regras, não julgamento novo

1. **Sinal mecânico manda.** Se a linha `"o original declara:"` contém `Rn` ou um rótulo de
   status reconhecido (`PASSOU`/`CONFIRMED`/`REFUTADO`/...), esse valor é **transcrito**, não
   reinterpretado.
2. **Documentos-container não são escaneados por prosa.** `REGISTRY`, `STATE`, `ROADMAP`,
   compilações de literatura e qualquer documento citando 6+ artefatos distintos agregam
   afirmações de terceiros — rotular o documento inteiro como se fosse um claim único
   produziria ruído (foi assim que o `REGISTRY` inteiro virou "inconclusivo" no primeiro
   rascunho, por "diverge"/"inconsistente" aparecerem em sub-claims alheios dentro dele).
   Para esses: `observacao` / `nao_testado` / `R0`, com nota explicando que é agregação.
3. **Prosa, só em documento de claim único**, com léxico deliberadamente restrito
   (`sustenta`, `confirma`, `refuta`, `invalida`, `não bate`, `não reproduz`...) para reduzir
   falso positivo.
4. **`condicional`/`pendente`/`preliminar` na linha declarada** vira ressalva explícita —
   um `"R3 CONDICIONAL"` não é tratado como confirmação limpa.
5. **Artefato citado no corpo** (`.cpp`/`.py`/`.js`/...) é listado nominalmente na verificação
   pendente — é a resposta direta a "se precisar rodar algo, indique o arquivo".

## Números

| | |
|---|--:|
| população | 547 |
| erros de estrutura | 0 |
| documentos-container (agregação) | 52 |
| `estado_epistemico: nao_testado` | 207 |
| `apoiado_parcialmente` | 199 |
| `inconclusivo` | 53 |
| `apoiado` | 80 |
| `refutado` (sinal mecânico de retratação/refutação) | 8 |
| `rigor R0` | ~223 |
| `rigor R1` | ~245 |
| `rigor R2` | ~51 |
| `rigor R3` (transcrito do original) | ~28 |

Os 8 `refutado` são leitura direta de rótulo mecânico do próprio original (ex.: *"Status:
Estratégia local refutada"*), não inferência — não retratam claim nenhum, só nomeiam o que o
documento já dizia sobre si.

## O que isto NÃO faz

- não muda fase nenhuma em `research/migracao/propriedade.md` — todas seguem `preparada`/
  `validada`;
- não toca nos 80 claims `C-*` nem nas 13 retratações `R-*` (já classificados por trilha
  própria; os 8 `C-*` sem dossiê continuam sendo escopo de `T-127`, na `main`);
- não decide o destino de `fontes-legadas/` — isso segue sendo `T-136` (criada pela pipeline
  na `main` durante esta mesma sessão: decidir o portão de `hash_legado`);
- não confirma nada como atribuição final — todo bloco é proposta.

## Registro

Cada um dos 547 arquivos ganhou entrada em seu `.log.md` companheiro (`appendHistory`), com o
motivo escrito por extenso. `validar.js` passa (4550 documentos, os avisos restantes são de
escrita concorrente da pipeline na `main`, não desta branch). `npm test`: 239 passando, 0
falhando.

## Próximo passo, para quem revisar

Confirmar (ou corrigir) as propostas — em lote pelos casos de sinal mecânico (alta confiança,
apenas transcrição), documento a documento nos ~53% com sinal só em prosa (exigem leitura),
e decidir se os 44%-ish sem sinal algum (a maioria dos `nao_testado`/`R0`) devem mesmo
permanecer assim ou se algum merece a investigação que a `verificação pendente` nomeia.
