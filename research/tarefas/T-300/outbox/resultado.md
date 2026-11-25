---
id: RES-T-300
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-25
---

# RES-T-300 — Rito de claim nativo (OP-1001): o que o portão exige e o rito proposto (reentrega após devolução)

Executor: `executor-t300`. Estado de execução: `passou` (o critério de morte **não disparou**, pela letra). Rigor: R2 (medição sobre cópias temporárias, uma configuração por caso). Nada foi escrito em `research/` fora da `outbox/`; nada foi commitado; o claim de T-299 **não** foi criado e, pela regra de rigor abaixo, **não pode** ser criado agora.

**O que mudou nesta reentrega (devolução do evento 000009, nove itens).** (1) R0, R1 e R2 não entram em `brain/`; só R3/R4 nascem `em_revisao`. (2) a guarda passou a ser obrigatória, instalada no mesmo ato que o protocolo e o conserto de `projetar.js`; o §11 diz "o preflight confere". (3) K1: `legado_id` inventado ou diferente da pasta reprova. (4) K2: `conformidade_evento` tem de ter `estado_destino: concluida` e `tarefa_id` igual a `tarefa_origem`. (5) K3: controle de que a guarda roda. (6) §3: `C-020` é anomalia (`OP-007`, `T-175`), não precedente. (7) PowerShell corrigido, escopo da reserva por `mkdir` declarado. (8) projeções omitem o nativo, e `validateCriticalReviews` não o alcança: declarado. (9) nível 2 citado por `PAPEIS.md` §7, não por `DEC-010`. Todos os números abaixo vêm de `outbox/tabelas/ensaio-portao.saida.txt` (rodada nova, scratch novo) e dos testes desta rodada.

## 0. Critério de morte, pela letra

- "Já existe caminho que aceite claim sem origem legada sob outro nome": `git grep -n -E 'evidencias/brain' -- research/ferramentas` acha `migrar.js`, `projetar.js`, `projetar-espinha.js` e `sobrepor-nota.js`; nenhum cria claim sem origem legada (leitura mais esse grep; a ausência com denominador 150 já foi medida por `RC-T-299`). Não disparou.
- "Só se aceita afrouxando propriedade ou AGENTS §2.5": **não**; o rito só acrescenta passos e **endurece** o piso de rigor. Não disparou.

## 1. O que o portão exige de uma pasta nova em `research/evidencias/brain/`

Instrumento: `outbox/codigo/ensaio-portao.js` (Node v26.7.0, GNU grep 3.0, git 2.47.1.windows.2). Cada caso é uma cópia de `git ls-files` (sem `bundle/lease/outbox/projecoes`, mais 9 de outbox citados por wikilink) em scratchpad fora do repositório. Ground truth da saída: 16 ferramentas copiadas com `sha256` IGUAL ao da prova de contexto; maior C-NNN 112 em `brain/` e no REGISTRY; 80 claims no REGISTRY; 76 dossiês com `legado_id`, 0 sem; controle positivo `C-112` com 1 e 1.

| caso | o que é | `validar.js` | `guardas-superficie.js` (com a guarda proposta, salvo A, C, D, F) |
|---|---|---|---|
| A | cópia limpa (controle) | PASSOU, 9302 documentos | PASSOU |
| C | rascunho cru de T-299 sem `.log.md` | FALHOU, 1 erro: `sem historico companheiro 'evidencia.log.md'` | PASSOU (sem a guarda) |
| F | rito, rigor **simulado R3**, sem linha de propriedade | PASSOU, 9304 documentos | PASSOU (sem a guarda) |
| D | F mais linha de propriedade com origem fingida no REGISTRY | PASSOU, 9304 documentos | PASSOU (sem a guarda) |
| G | F com a guarda | não repetido | PASSOU, 1 nativo conferido |
| I | A com a guarda (os 76 dossiês reais) | não repetido | PASSOU, 0 nativos, K1 não acusa nenhum legado real |
| H | F sem os 8 campos de proveniência, com a guarda | não repetido | FALHOU, 8 erros (um por campo) |
| J | F com `ator_critico` = `ator_executor`, com a guarda | não repetido | FALHOU: "tres atores distintos" |
| R | o candidato **real R2**, contornando o rito de propósito, com a guarda | não repetido | FALHOU: "rigor R2 nao entra na superficie canonica" |
| K1 | F com `legado_id: C-113` inventado, com a guarda | não repetido | FALHOU: "legado_id C-113 sem linha no REGISTRY legado nem em propriedade.md" |
| K2 | F com `conformidade_evento` = evento 000001 de criação, com a guarda | não repetido | FALHOU: "estado_destino 'undefined'; o evento de aceite exige 'concluida'" |

`propriedade.js` isolado: E1 (colunas de origem vazias) **reprova**; E2 (linha autorreferente, hash conferindo) `ok: true`, e depois de acrescentar uma linha ao dossiê passou a reprovar com `origem legada mudou depois do hash registrado` (medição manual da rodada anterior, sem script na outbox); E3 (origem fingida no REGISTRY) `ok: true`.

Conclusões medidas:

1. Uma pasta nova sem origem legada passa `validar.js` (F). O que o reprova é só a falta de histórico (C). O portão sozinho **não** exige linha em `propriedade.md`, `legado_id`, parecer, evento, ator nem rigor: dossiê nativo à mão passa igual. Só a guarda proposta (H, J, R, K1, K2) transforma isso em erro de preflight.
2. `validar.js` não confere que o `alvo` do front matter resolve (C passou nessa parte com um placeholder); registrado como `OP-1004` (nível 3).
3. `propriedade.js` não distingue origem real de fingida (D, E3).
4. **Defeito:** `projetar.js` quebra com `TypeError` (`renderHtml`, linha 537) se há dossiê só em `research/`. Original: exit 1 e escreve `graph.json` e `index.md` antes de falhar; no controle A passa com 80 claims; com o conserto de uma linha passa com 81 claims e C-113 como `so_research`.
5. `projetar-espinha.js` **omite** o nativo (75 claims no caso F e no controle A). Essas são as projeções que alimentam planejador e diretor (`RC-T-300` achado 5): o claim existe e quem decide a fila não o vê. Declarado no §3 do protocolo.
6. `validateCriticalReviews` (`validar.js`) só confere entidade com linha em `propriedade.md`; **não alcança** o nativo. Parecer `bloqueante` aberto contra ele só é conferido por `revisao-critica.js bloqueios` a cada promoção (condição 2 do protocolo).
7. **`C-020` não é nativo.** `grep -c -E '^\| C-020 ' fontes-legadas/brain/REGISTRY.md` dá 1, `legado_id: C-020` está no dossiê e `propriedade.md` não tem a linha: anomalia legada (`OP-007`, `T-175`). A rodada anterior a usava como "precedente"; isso está corrigido no §3 do protocolo.

## 2. Decisões

**(a) Raiz e ID.** Raiz `research/evidencias/brain/`, mesmo namespace `C-NNN`, próximo `C-113`. Quatro ferramentas trazem o caminho no código e a rota de `brain.js` só atende `C-NNN`. Quem atribui: o integrador, reservando por `mkdir` sem `-p`. **Correção:** no Windows PowerShell 5.1, `New-Item -ItemType Directory` e `mkdir` **falham** quando a pasta existe (medido por `RC-T-300`); só `-Force` os torna idempotentes, e `-Force` e `mkdir -p` ficam proibidos. **Escopo da reserva:** uma árvore de trabalho; duas worktrees não se enxergam e a colisão só aparece no merge; pasta vazia órfã é removida ou reutilizada no mesmo ato.

**(b) Propriedade.** Sem linha em `propriedade.md`: a linha exigiria origem legada falsa que o conferidor aceita (D, E3), e a autorreferente quebra a cada acréscimo (E2). A conferência de propriedade **não muda**. A autoridade se declara por `origem_claim: nativa` mais a exclusão ativa do dual-write (ID fora do REGISTRY e de `propriedade.md`, controle `C-112`). Sem precedente em `C-020`.

**(c) Quem cria e provas.** O `revisor-integrador`, em ato posterior ao `accept_delivery`, `ator_criacao` distinto do executor e do crítico; quatro condições reconferidas no instante da criação. **Rigor (corrigido):** `revisor-integrador.md` §5 diz "É proibido integrar R0/R1/R2 na superfície canônica". **R0, R1 e R2 não entram em `brain/`, em nenhum `estado_documental`**: `rascunho` não tira o dossiê da superfície (medido: aparece como `so_research` em `graph.json`). Só R3 e R4 nascem, `em_revisao`. Candidato R2 fica na `outbox/`. Se R2 pode ter dossiê-rascunho em `brain/` é pergunta aberta, `OP-1002`; este rito não abre o canal. **Consequência:** `C-113` de T-299 (R2) **não pode ser criado** por este rito; o passo 4 do ensaio o recusa.

**(d) Ferramenta.** Duas mudanças, ambas fora de `validar.js` (nível 3), **instaladas no mesmo ato que o protocolo**:

- `tabelas/projetar.diff.txt`: uma linha (`String(claim.text ?? "")`); necessária para o primeiro nativo não derrubar `npm run research:project`.
- `tabelas/guardas-superficie.diff.txt`: guarda "(d) claims nativos", **obrigatória**. Reprova: campo de proveniência ausente; `id`/`alvo`/block ID fora do padrão; ID no REGISTRY ou em `propriedade.md`; **rigor fora de R3/R4 em qualquer estado**; parecer inexistente ou com `alvo_entidade` diferente da tarefa; atores repetidos; **K1** (`legado_id` diferente da pasta, ou ID ausente do REGISTRY e de `propriedade.md`); **K2** (`conformidade_evento` com `estado_destino` diferente de `concluida` ou `tarefa_id` diferente de `tarefa_origem`). O §11 diz "o preflight confere". Limite declarado: confere presença e coerência, não verdade; falsificação coerente (evento `concluida` real de outra tarefa com `tarefa_id` forjado, parecer inventado com `alvo_entidade` certo) passa.

Testes (`codigo/teste-claims-nativos.js`, `GUARDAS=... PROJETAR=... node --test`): **42 de 42 passam** sobre as cópias corrigidas, incluindo K1 (3 testes), K2 (3 testes), **K3** (controle: o fixture conforme que K1 e K2 mutilam passa limpo com 1 nativo contado, logo a reprovação é pela regra e não por fixture quebrado) e 9 combinações rigor R0/R1/R2 × `rascunho`/`em_revisao`/`ativo` que reprovam. A suíte existente `guardas-superficie.test.js`, na bancada incompleta, dá 24 de 25 com a guarda nova, igual ao original (a falha restante lê a árvore real, que a bancada não tem; a árvore real é o caso I acima).

## 3. Ensaio em seco: o rito sobre o rascunho de T-299

Saídas: `tabelas/ensaio-portao.saida.txt`, `ensaio-dossie-C-113.evidencia.txt` e `.log.txt`, `ensaio-diff-rascunho-para-dossie.txt`.

- Passos 1 a 3 (condições 1 a 4) conferem: `verificar-cadeia.js` reexecutado com `sha256` (LF) de código e saída iguais aos declarados; `bloqueios` sem chave de T-299, T-288, T-298, T-291, OP-981 e C-091, com controle positivo; três atores distintos.
- **Passo 4 (rigor): o candidato tem R2 e o rito o RECUSA.** C-113 não seria criado. O que se segue no ensaio (ID `C-113` reservado, seis edições mecânicas, três consertos de `RC-T-299` achados 3, 4 e 5c, histórico) é **simulação com rigor elevado a R3 e `em_revisao`**, marcada no próprio dossiê de ensaio ("SIMULAÇÃO DE ENSAIO"), só para exercitar a mecânica e a guarda. Não é a classificação de T-299 e não existe no repositório.
- Resultado da simulação: `validar.js` PASSOU (caso F) e a guarda PASSOU (caso G); com o candidato real R2 contornando o rito, a guarda reprova (caso R).
- Ator do ensaio: `integrador-ensaio-t300`, placeholder.

## 4. Limitações e o que não foi medido

- O ensaio é sobre cópias; o repositório vivo não foi tocado. `validar.js` só foi rodado em A, C, D e F; G, H, I, J, R, K1 e K2 foram medidos apenas pela guarda. Que o dossiê R2 em `rascunho` passa `validar.js` foi medido na rodada anterior (9281 documentos), não repetido nesta.
- Não medi concorrência real de dois integradores, nem o efeito sobre `brain.js` e `sobrepor-nota.js` com nativo (leitura de código).
- A guarda não detecta falsificação coerente (§2(d)); `validar.js` continua sem conferir `alvo` de front matter (`OP-1004`).
- Os campos de proveniência não estão em `research/schemas/`: lacuna de schema, proposta como oportunidade.
- Os consertos de `prova.md` (`RC-T-299` achados 1 e 2) não foram aplicados: `prova.md` está na outbox imutável de T-299.
- `ensaio-portao.js` e `teste-claims-nativos.js` estão embrulhados em `principal()` e `registrar()` por exigência do portão de entrega; a rodada desta reentrega já usa as versões embrulhadas.

## 5. Transferência

A estrutura abstrata é "norma que fecha só um dos dois caminhos de entrada numa superfície": o rito de migração existia, o de nascimento não. **Sim**, aplica-se a retratação de claim nativo (`OP-1003`). Custo de testar: baixo (ler o rito de retratação e rodar o mesmo ensaio). Risco de falsa analogia: retratação paga a mesma barra, mas não cria ID.
