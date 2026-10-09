---
id: bundle:9ce23d17-303d-4719-911e-49370974ef0b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9ce23d17-303d-4719-911e-49370974ef0b
---

# Instrucoes

Proposta pelo executor de T-225, confirmada por critico-T225-s1. Motivo declarado: T-225 classificou O1-d como complementada so porque o excerto de 021a (l.107-123) cita os computos sem dar o valor para k = 25; a classe pode ser perde-precedencia, e isso nao se decide sem o corpo das tres fontes CRITERIO DE MORTE: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T226-s1`, 2026-10-09, etapa 0)

Tarefa de literatura, nao experimento: ler o corpo congelado das fontes sobre j(P_k) e decidir o ramo
do criterio de morte para k = 25 (B = 97, os 25 primos 2..97). Ordem direta do dono (urgente). O
mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente
`research/tarefas/T-226/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais:
`codigo/*.js` (verificador de trechos), `tabelas/*.txt|csv`, `propostas.md` (via
`node research/ferramentas/propor.js`).

### 2. CRITERIO DE MORTE VIGENTE (ATENCAO: o paragrafo acima esta DESATUALIZADO)

O paragrafo acima e a secao `## Instrucoes` de `tarefa.md`, gerada antes do reescopo, e ainda diz
"se j(P_25) - 1 != 257 ... vira defeito". Esse ramo foi corrigido por `OP-882` (RC-T-225 A5) no
evento `eventos/000004-tarefa-reescopo.md` (`tarefa.reescopo`, conferido por `ls research/tarefas/T-226/eventos`). Vale o `criterio_de_morte` do front matter de `tarefa.md`, sem
reescrita:

- falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25);
- se publicar e j(P_25) - 1 = 257: a hipotese aberta do lab ("K_crit(97) = 257, falta prova de UNSAT")
  perde precedencia;
- se j(P_25) - 1 < 257: o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito;
- se j(P_25) - 1 > 257: a cota do CP-SAT fica compativel e nao fechada (registrar o valor).

"As tres fontes" = Hajdu-Saradha [11 de 021a], Ziller [29 de 021a], Costello-Watts [2 de 021a].
Estado de execucao: `passou` se o criterio nao disparar (alguma das tres publica o valor, lido no
corpo); `falhou` se disparar.

### 3. PONTE ENTRE K_crit E j(P_k) — a etapa 1 tem de demonstrar, nao assumir

`K_crit(97)` e definido no artigo do lab (`Bacias Compostas Induzidas por CRT.md` §2 e §14): maior K
tal que existe uma fase phi_p por primo p <= 97 cobrindo {0..K-1}. O executor deve escrever, em poucas
linhas, a equivalencia entre esse K e j(P_25) - 1 (usar a definicao de j(n) das fontes; Ziller-Morack
da `j*(n) = j(n) - 1` explicitamente) e dizer se ela e exata ou so analogia (ex.: o lab exige cobertura
por UMA classe por primo, igual a definicao de j? os 25 primos sao exatamente p_1..p_25?).

### 4. AS FONTES EXTERNAS E A PROFUNDIDADE DE LEITURA QUE ELAS PERMITEM

As fontes vivem em `research/tarefas/T-226/fontes-externas/` (pasta da tarefa, precedente T-079/T-080;
NAO na raiz, que foi o defeito OP-881). Licenca: arXiv nonexclusive-distrib e pre-print institucional
nao concedem redistribuicao; por isso cada extrato congela BLOCOS de linhas verbatim do `pdftotext
-layout` (numero de linha a esquerda) e uma VARREDURA de presenca feita sobre o texto integral na
montagem (motor RegExp do Node, denominador = linhas do integral, controle positivo). Script:
`fontes-externas/extrato226.js`, congelado. PDFs e textos integrais ficam fora (Exclusoes), com sha256
no front matter de cada extrato.

- Ziller 2019 (arXiv:1903.11973v2) = ref. [29] de 021a: extrato `ZIL-1903-11973v2-extrato.md`.
- Hajdu-Saradha: o artigo publicado (Math. Comp. 81, 2012; ref. [11]) NAO foi lido — ams.org deu HTTP
  403 para PDF e pagina. Entra o PRE-PRINT do repositorio da Univ. de Debrecen
  (`HSA-2012-jacobsrev-preprint-extrato.md`). Diferenca preprint x publicado nao conferida.
- Costello-Watts: o publicado (Math. Comp. 84, 2015, "An upper bound on Jacobsthal's function"; ref.
  [2]) NAO foi lido (HTTP 403). Entra o arXiv:1208.5342v2 ("A computational upper bound on Jacobsthal's
  function", 2012), `COW-1208-5342v2-extrato.md`. Identidade preprint = publicado NAO conferida.
- Fora das tres, citada por Ziller como fonte de h(k): Ziller-Morack 2016/2017 (arXiv:1611.03310v2),
  `ZIM-1611-03310v2-extrato.md` — tabela h(n) ate n = 54. Nao conta como "uma das tres" para o
  criterio; pode corroborar.
- Vao de literatura: Hagedorn, "Computation of Jacobsthal's function h(n) for n < 50", Math. Comp. 78
  (2009) — a fonte primaria dos valores h(k), k < 50, citada pelas tres. Nao baixada (ams.org 403 para
  todo PDF de Math. Comp. tentado). O executor registra o vao e propoe (`propostas.md`), nao preenche.

Escrita (AGENTS.md 2.11): todo trecho citado leva `[LIDO — <extrato>, linha n]`; leitura se declara
como `[LIDO — extrato: blocos verbatim + varredura do integral]`, nunca "texto completo". Afirmacao de
AUSENCIA ("a fonte X nao publica h(25)") so pela secao 5 do extrato (motor, denominador, controle), e
se escreve como afirmacao sobre a varredura das N linhas do integral, nao sobre o artigo publicado
quando o lido foi o preprint.

### 5. O AJUSTE K_crit ~ 0.43 pi(B)^2

Segunda metade do objetivo. Usar SO numeros do bundle: tabelas de h(k) dos extratos (Ziller Tabela 2,
Ziller-Morack Tabela 1) e as fontes do projeto (`primos_gaps/RESUMO.md` item 8, `resultados_np_cm_
transition_2026-05-15.md` l.72, REGISTRY C-020). Calcular h(k)/k^2 (ou (h(k)-1)/k^2) por script na
outbox e dizer se a constante 0.43 se sustenta na faixa publicada; registrar o que as fontes dizem da
atribuicao "Iwaniec (1978)" (cotas citadas com log). Classificar: resolvido, contradito, compativel ou
fora de alcance — com o trecho que sustenta.

### 6. HIPOTESE, PREDICAO, CONTROLES (papel §2)

- Hipotese (da proposta 1 de T-225): se as fontes publicam j(P_25), a hipotese do lab ja esta decidida na
  literatura.
- Predicao: escrita pelo executor no inicio de `resultado.md`, antes de citar os blocos.
- Rigor pretendido: R1 (leitura de literatura com trechos verificaveis).
- Controle de leitura: todo trecho citado conferido verbatim contra o extrato congelado por script na
  outbox (sem `grep -i -F`); publicar comando e contagem; incluir controle negativo (trecho inventado
  que o verificador tem de reprovar).
- Portao de precedencia da montagem: `montagem/portao-precedencia.md` (191 arquivos, zero hits para
  Ziller/Hajdu/Saradha/Costello/Morack/h(25)/j(P_25), controles reencontrados).

### 7. PROIBICOES

Sem rede. Nao promover nem retratar claim; rebaixamento/anotacao so como proposta em
`outbox/propostas.md`. Nao escrever em `fontes-legadas/`, `research/evidencias/`, REGISTRY,
`fontes-t225/`, `fontes-externas/`. Nao usar `grep -i -F`. Autoria de toda hipotese do projeto: Guilherme
Farias Lima.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
