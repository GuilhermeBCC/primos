---
id: OP-709
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: RC-T-128-r2, achado 1 (T-128 segunda volta)
papel_alvo: agente-cientifico
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-709 — a guarda pos-escrita de migrar.js promote reprova por REPOSITORIO INTEIRO e nao por entidade: validateResearch esta ok:false por research/evidencias/brain/C-020/evidencia.md, que nem consta em propriedade.md, e por isso as 635 entidades promoviveis (261 preparada + 374 validada, 0 migrada) caem todas em PROMOCAO_INVALIDA; tarefa.md item 4 pedia 'se reprovar POR CAUSA DA promocao'

## Oportunidade

A guarda pos-escrita de `promoteEntity` (`research/ferramentas/migrar.js:325-331`) decide por
`validateResearch(projectRoot).ok`, um veredito do repositorio INTEIRO, e desfaz a promocao
sempre que ele e falso — mesmo quando a invalidez nao tem relacao com a entidade promovida.
Como hoje `validateResearch` e `ok:false`, `promote` recusa TODAS as 635 entidades promoviveis.
Trocar o predicado por atribuicao de causa (a promocao piorou o veredito?) devolve a rota sem
afrouxar nada.

## Por que vale

Medido em 2026-09-09, na raiz viva do repositorio:

- `node -e "validateResearch(cwd)"` -> `ok: false`, 1 issue:
  `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`;
- `grep -c "C-020" research/migracao/propriedade.md` -> **0**. C-020 nao consta no manifesto de
  propriedade, entao nao esta sob `FASES_ISENTAS` e o erro nao depende de fase nenhuma: e
  incondicional enquanto o dossie de C-020 nao for consertado (rota propria em OP-627);
- `research/migracao/propriedade.md`: **261** linhas `| preparada |`, **374** `| validada |`,
  **0** `| migrada |`. Sao 635 entidades promoviveis e nenhuma migrada em toda a historia.

A consequencia e deterministica por leitura de `migrar.js:325-331`: qualquer uma das 635 —
inclusive `C-074`, que e a entidade em que `T-126` parou e a razao de `T-128` existir — atravessa
os quatro portoes, tem a linha escrita, e e desfeita com `PROMOCAO_INVALIDA` por causa de um
arquivo alheio. A migracao inteira fica parada atras de um defeito de outro dominio.

Nao fazer significa manter a transferencia de autoridade — o ato central da migracao — atras de
uma porta que so abre quando o repositorio inteiro esta verde ao mesmo tempo, condicao que este
repositorio nunca sustentou por muito tempo.

## Custo estimado

Baixa, ordem de horas. O conserto e local: medir `validateResearch` ANTES da escrita, guardar o
conjunto de issues, medir DEPOIS, e desfazer somente se o conjunto novo tiver issue que o antigo
nao tinha. `migrar.js` ja le `antes` (linha 307) para o rollback, entao a estrutura de duas
medicoes ja existe pela metade. O que a encarece e o custo de rodar `validateResearch` duas
vezes na raiz viva — medido em `npm test`, a suite inteira leva ~90 s e a validacao e uma parcela
dela; para uma promocao manual isso e aceitavel.

## Criterio de morte

(a) **NAO E DEFEITO**: se `validateResearch` for barato o bastante e o dono decidir que promover
com o repositorio vermelho e inaceitavel por politica, a tarefa derivada FALHA e registra a
decisao — a guarda estaria correta e o defeito seria de C-020, nao de `migrar.js`.

(b) **PORTAO AFROUXADO**: se a atribuicao de causa deixar passar uma promocao que introduz issue
nova, a tarefa falha. A prova e um teste que promove entidade cujo dossie nao tem historico
companheiro (o cenario `TST-003` que ja existe em `nucleo.test.js`) COM uma issue pre-existente
plantada em outro arquivo da raiz temporaria, e espera `PROMOCAO_INVALIDA` mesmo assim.

(c) **REGRESSAO**: se `npm test` ou `validar.js` passarem a falhar por causa da mudanca.

## Busca de duplicata

Buscado antes de registrar:

- `OP-530` (achado 1 de `RC-T-128`, encerrada) — e a origem deste residuo, nao a duplicata: ela
  media que o retorno de `validateResearch` era DESCARTADO. O conserto passou a le-lo, e o
  predicado escolhido foi `ok` do repositorio. OP-530 esta `resolvida` e nao cobre isto;
- `OP-627` — e o dossie de `C-020`, o gatilho de hoje, nao o predicado. Consertar C-020 apaga o
  sintoma desta rodada e deixa a guarda igualmente frouxa na proxima invalidez alheia;
- `OP-579` e `OP-580` — cobertura do portao 2 e indexacao de parecer por alvo exato; objetos
  distintos;
- `node research/ferramentas/oportunidades.js listar --papel-alvo agente-cientifico --estado aberta`
  e busca por `PROMOCAO_INVALIDA` e `validateResearch` na fila: nenhuma aberta sobre o predicado
  da guarda.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. A saída (a) da morte é uma decisão de política do dono (promover com o repositório vermelho é aceitável?), e a tarefa derivada deve levá-la a ele antes de mudar a guarda. Observação desta triagem: hoje o repositório está vermelho por outra causa (os 5 erros de `OP-755`, `npm run research:preflight`), o que confirma que a guarda por repositório inteiro barra promoção por motivo alheio à entidade.

Seis perguntas: (1) vivo: `validateResearch` está `ok:false` hoje (preflight); (2) morte observável com teste `TST-003`; (3) código existe; (4) sem duplicata; (5) conserto nomeado (atribuição de causa por entidade); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
