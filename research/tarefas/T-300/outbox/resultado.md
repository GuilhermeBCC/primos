---
id: RES-T-300
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# RES-T-300 — Rito de claim nativo (OP-1001): o que o portão exige e o rito proposto

Executor: `executor-t300`. Estado de execução: `passou` (o critério de morte da tarefa **não disparou**, pela letra). Rigor: R2 (medição sobre cópias temporárias, uma configuração por caso; não é reprodução em várias escalas). Nada foi escrito em `research/` fora da `outbox/`; nada foi commitado; o claim de T-299 **não** foi criado.

## 0. Critério de morte, pela letra

- "Já existe caminho que aceite claim sem origem legada sob outro nome": busca feita na etapa 0 por `git grep -n -E 'evidencias/brain' -- research/ferramentas` (acha `migrar.js`, `projetar.js`, `projetar-espinha.js`, `sobrepor-nota.js`, todos para entidade com `legado_*` ou só leitura) e leitura de `migracao-entidade.md` e `preparar-linhagem.js`: nenhum cria claim sem origem legada. Isto é **leitura mais o grep nomeado**, não ausência com controle formal; a ausência já havia sido medida com denominador 150 por `RC-T-299`. Não disparou.
- "Só se aceita afrouxando propriedade ou AGENTS §2.5": **não**. O rito só acrescenta passos (§1.3). Não disparou.

## 1. O que o portão exige de uma pasta nova em `research/evidencias/brain/`

Instrumento: `outbox/codigo/ensaio-portao.js` (Node v26.7.0, GNU grep 3.0, git 2.47.1.windows.2). Saída integral: `outbox/tabelas/ensaio-portao.saida.txt`. Cada caso é cópia de 10780 arquivos (linha "copiados" de `ensaio-portao.saida.txt`) rastreados (`git ls-files`, sem `bundle/lease/outbox/projecoes`, mais 9 de outbox citados por wikilink) em scratchpad fora do repositório. Ground truth do próprio instrumento, na saída: 16 ferramentas copiadas com `sha256` IGUAL ao da prova de contexto; maior C-NNN 112 em `brain/` e no REGISTRY; 80 claims no REGISTRY (denominador); 76 dossiês `C-*`, 76 com `legado_id`, 0 nativos; controle positivo `C-112` → 1 em `propriedade.md` e 1 no REGISTRY.

### 1.1 Medições

| caso | o que é | `validar.js` | `guardas-superficie.js` |
|---|---|---|---|
| A | cópia limpa (controle) | PASSOU, 9279 documentos | PASSOU |
| C | rascunho cru de T-299 como `brain/C-113`, sem `.log.md` | FALHOU, 1 erro: `sem historico companheiro 'evidencia.log.md'` | PASSOU |
| F | dossiê pelo rito (§3), **sem** linha em `propriedade.md` | **PASSOU**, 9281 documentos | PASSOU |
| D | F mais linha de `propriedade.md` com origem fingida no REGISTRY | **PASSOU** (aviso de deriva do histórico de `propriedade.md`) | PASSOU |

`propriedade.js` isolado (`node research/ferramentas/propriedade.js <arquivo> .`):

- E1, linha nativa com `origem_legada` e `hash_legado` vazios: **reprova** ("obrigatorios em toda fase").
- E2, linha autorreferente (origem = o próprio dossiê, hash conferindo, fase `migrada`): `ok: true`. Depois de acrescentar uma linha ao dossiê (`printf '\nacrescimo legitimo\n' >>`), a mesma linha **reprova**: `origem legada mudou depois do hash registrado`.
- E3, linha com origem fingida no REGISTRY (C-113 que o REGISTRY não contém): `ok: true`.

Conclusões medidas:

1. Uma pasta nova sem origem legada **passa** o portão, desde que tenha `.log.md` e cabeçalho conforme (F). O que reprova uma pasta assim é só a falta de histórico companheiro (C). Precedente: `C-020` tem dossiê e não tem linha (`comm` sobre pastas e linhas: só `C-020`).
2. O portão **não** exige linha em `propriedade.md`, hash, `legado_id`, parecer, evento nem ator. Um dossiê nativo feito à mão, sem rito, passa igual (F não depende do rito para passar). A barra §2.5 para nativo não tem hoje nenhuma conferência de código.
3. `validar.js` não confere que o `alvo` do front matter resolve (C passou nessa parte com `[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]`; só reprovou pelo histórico).
4. `propriedade.js` não distingue origem real de fingida (D, E3): por isso linha de propriedade para nativo seria falsa declaração de origem.
5. **Defeito:** `projetar.js` quebra com `TypeError` (`claim.text.replace`, `renderHtml`, linha 537) assim que há dossiê sem linha no REGISTRY (`so_research`, `text: null`); escreve `graph.json` e `index.md` e aborta sem `index.html`. No controle A passa (80 claims). Com o conserto de uma linha passa, 81 claims, C-113 como `so_research`, `rigor: R2`.
6. `projetar-espinha.js` não lista o nativo: 75 claims no caso F e 75 no controle A (mesmo comportamento de `C-020`).

## 2. Decisões

**(a) Raiz e ID.** Raiz `research/evidencias/brain/`, mesmo namespace `C-NNN`, próximo `C-113`. Razão: quatro ferramentas trazem o caminho no código e a rota `/api/brain/claims/(C-\d+)/doc` de `brain.js` só atende `C-NNN`; outra raiz ou prefixo seria mudança de ferramenta. A origem se reconhece pela ausência de `legado_id` (`grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md`). Quem atribui: o integrador que cria, reservando a pasta por `mkdir` sem `-p` (segundo `mkdir` falhou com EEXIST na medição). O REGISTRY não muda desde `e11181c3` (2026-08-26), único commit do arquivo.

**(b) Propriedade.** Sem linha em `propriedade.md`. Razões medidas: a linha exigiria origem legada falsa e o conferidor a aceita (D, E3); a linha autorreferente reprova a cada acréscimo legítimo (E2); precedente `C-020`. A conferência de propriedade **não muda**. A autoridade fica declarada por `origem_claim: nativa` mais a exclusão ativa do dual-write (ID ausente do REGISTRY e de `propriedade.md`, com controle `C-112`).

**(c) Quem cria e provas.** O `revisor-integrador`, em ato posterior ao `accept_delivery`, com `ator_criacao` distinto do executor e do crítico. As quatro condições são reconferidas no instante da criação e nomeadas no cabeçalho e na entrada 1 do histórico: (1) reexecução do script com `sha256` (LF); (2) `node research/ferramentas/revisao-critica.js bloqueios` com denominador e controle; (3) `parecer_merito` com `alvo_entidade` igual à tarefa, ator distinto; (4) `conformidade_evento`. Edições na criação: só as mecânicas e os consertos "Menor conserto" de achado `menor`; `maior`/`bloqueante` devolve. **Piso de rigor:** `revisor-integrador.md` §5 manda R2 como "proposta, em estado de rascunho"; logo nativo R2 nasce `estado_documental: rascunho`, e passar a `em_revisao`/`ativo` é promoção com R3 ou mais. Consequência para o arquiteto: **a barra de T-299 (R2) termina em `rascunho`**, não em dossiê ativo. Leio assim a norma; se a leitura estiver errada, muda um parágrafo do §8 do protocolo.

**(d) Ferramenta.** O rito vale sem ferramenta. Dois diffs, ambos fora de `validar.js` (nível 3, `ARQUIVOS_N3` de `catraca-normativa.js`):

- `tabelas/projetar.diff.txt`: uma linha. **Necessário** para o primeiro claim nativo não derrubar `npm run research:project`.
- `tabelas/guardas-superficie.diff.txt`: guarda "(d) claims nativos" (opcional; torna visível no preflight o que o §9 do protocolo manda escrever). Não depende de `propriedade.js`: a primeira versão acrescentava um `require` e quebrava o teste CLI de T-242, que copia só três módulos; foi removido.
- Teste: `codigo/teste-claims-nativos.js`, 28 de 28 passam sobre cópias corrigidas (`GUARDAS=... PROJETAR=... node --test`). O teste de `renderHtml` falha contra o `projetar.js` original (medido). A suíte existente `guardas-superficie.test.js`, numa bancada incompleta, deu 24 de 25 com o patch e 24 de 25 com o original (a falha restante é a que lê a árvore real, inexistente na bancada). Quem aplica é o integrador; o teste novo vai para `research/testes/`.

## 3. Ensaio em seco: o rito sobre o rascunho de T-299 (caso F)

Saídas: `tabelas/ensaio-dossie-C-113.evidencia.txt`, `tabelas/ensaio-dossie-C-113.evidencia.log.txt`, `tabelas/ensaio-diff-rascunho-para-dossie.txt`.

- Passo 1: `verificar-cadeia.js` reexecutado (exit 0): `sha256` (LF) do código `ced98bc4` e da saída `f0f5896a`, iguais aos declarados; `pi(1e6)=78498` na saída.
- Passo 2: `revisao-critica.js bloqueios` → "25 entidade(s) bloqueada(s)"; nenhuma chave em {T-299, T-288, T-298, T-291, OP-981, C-091}; controle positivo `PSQ-RH-C-K-SERIE` presente.
- Passos 3 e 4: `RC-T-299` (`alvo_entidade T-299`, `critico-t299`), entrega por `cientista-t299`, evento 000009 `concluida` por `integrador-t299`: três atores distintos.
- Passo 5: ID `C-113` (max dossiês 112, max REGISTRY 112, denominador 80); segundo `mkdir` falha EEXIST. Passo 6: `C-113` → 0 em `propriedade.md` e 0 no REGISTRY; controle `C-112` → 1 e 1.
- Passo 7: seis edições mecânicas e três consertos de `RC-T-299` (achado 3: P1 tautológica; achado 5c: versão do Node; achado 4: varredura de bloqueantes, citada e não refeita). O achado 1 (`c/32`) e o 2 ("três atores") vivem em `prova.md`, não no dossiê, e **não** foram aplicados aqui: seguem vinculantes para quem criar o dossiê e corrigir `prova.md` (que é da `outbox` de T-299, imutável).
- Passo 8: `historico.js criar` exit 0.
- Resultado: dossiê F, `validar.js` **PASSOU** (9281 documentos), `guardas-superficie.js` PASSOU. Com a guarda (d): caso G PASSOU (1 nativo conferido); I (sem nativos) PASSOU, 0 nativos; **H** (sem os 8 campos de proveniência) **FALHOU** com 8 erros, um por campo; **J** (`ator_critico` = `ator_executor`) **FALHOU**: "devem ser tres atores distintos".
- Ator de criação do ensaio: `integrador-ensaio-t300`, placeholder explícito; este agente não é o integrador de T-299 e nada foi criado no repositório.

## 4. Limitações e o que não foi medido

- O ensaio é sobre cópias; o repositório vivo não foi tocado. A cópia exclui `bundle/lease/outbox/projecoes` (mais 9 arquivos de outbox), então o controle A tem 9279 documentos (`ensaio-portao.saida.txt`, caso A) e não os 9277 do reconhecimento da etapa 0, cuja cópia não incluía esses 9 arquivos (`out-A.txt` no scratchpad, fora do repositório).
- `validar.js` é sensível ao que está na cópia; a medição vale para o estado de 2026-11-24.
- Não medi concorrência real de dois integradores; só que o segundo `mkdir` falha.
- Não medi o efeito sobre `brain.js` (rota de doc) nem sobre `sobrepor-nota.js` com dossiê nativo (a allowlist aceita dossiê sem linha pelo código, `exigeLinha: false`; leitura, não execução).
- O reconhecimento da etapa 0 foi feito antes do congelamento e **refeito** por script na outbox, como declarado em `instrucoes`; os números publicados são os do script.
- Depois da geração de `ensaio-portao.saida.txt`, `ensaio-portao.js` e `teste-claims-nativos.js` foram **apenas embrulhados** em `principal()` e `registrar()` com `module.exports` e `if (require.main === module)`, exigência do portão de entrega (`CODIGO_SEM_INTERFACE`). A lógica não mudou; o ensaio completo não foi reexecutado após o embrulho (só `node --check` e os 28 testes). Medição extra feita à mão, sem script na outbox: E2 depois de acrescentar linha ao dossiê reprova com `origem legada mudou depois do hash registrado`.
- "Ninguém reconfere": a guarda confere presença e coerência dos campos, não a verdade deles; o mérito continua do parecer.

## 5. Transferência

A estrutura abstrata é "norma que fecha só um dos dois caminhos de entrada numa superfície": o rito de migração existia, o de nascimento não. **Sim**, aplica-se a retratação de claim nativo e a `R-NN`: `migracao-entidade.md` também não diz como um claim nativo é retratado. Custo de testar: baixo (ler o rito de retratação e rodar o mesmo ensaio). Risco de falsa analogia: retratação paga a mesma barra, mas não cria ID.
