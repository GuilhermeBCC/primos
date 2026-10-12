---
id: bundle:416223c3-6d73-4148-9021-c5cdfe6c32ef:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:416223c3-6d73-4148-9021-c5cdfe6c32ef
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-892. Modelo exato: o bloco A4 de research/tarefas/T-228/outbox/resultado.md (versao reentregue) e o que foi aplicado em artigos/05_riemann_geometric_constraint/en/main.tex. Notas datadas: registro historico nao se reescreve (AGENTS.md 2.4); texto pronto na outbox com lugar exato de aplicacao segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Toda referencia externa com marcador de profundidade (2.11). Modelo: T-227 e T-228. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T234-s1`, 2026-10-11, etapa 0)

Tarefa de registro, nao experimento: redigir, pronta para aplicar, a versao em portugues da nota
A4 de T-228 (aplicada em `en/main.tex`) para `artigos/05_riemann_geometric_constraint/pt/main.tex`,
com o lugar exato de aplicacao. O executor NAO aplica: escreve so na outbox; quem aplica e o
`revisor-integrador`, depois da barra de `AGENTS.md` §2.5. O mesmo ator monta e executa; nao julga.

Edicao autorizada: somente `research/tarefas/T-234/outbox/`. Obrigatoria: `resultado.md` (bloco
LaTeX pronto, lugar exato, criterio de morte aplicado, comando de regeneracao). Opcionais:
`propostas.md` (via `node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*.txt|json`.
`outbox/codigo/conferir-main.js` e `outbox/tabelas/oam-main-2026-10-11.txt` foram escritos NA ETAPA
0 (estado `montando_contexto`) e entram como fonte congelada; o executor nao os reescreve.

### 2. ESTADO DE openai/math NA DATA (medido na etapa 0, unica fase com rede)

`curl -s -o commit-main.json https://api.github.com/repos/openai/math/commits/main` (HTTP 200,
2026-10-11T21:29Z, diretorio vazio do scratchpad), depois
`node research/tarefas/T-234/outbox/codigo/conferir-main.js <dir>` -> `tabelas/oam-main-2026-10-11.txt`:
`main=fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`, o mesmo commit medido por T-228 em 2026-10-09
(`oam-conferencia-2026-10-09.txt`). Nenhum arquivo do release foi baixado de novo por esta tarefa:
com o mesmo commit, o conteudo do release e o que T-228 conferiu; as afirmacoes de estado da nota
(main_results, `review: unchecked`, sem `sorry_count`) vem das tabelas de T-228 (concluida, imutavel)
e devem ser atribuidas a essa medicao, datada de 2026-10-09.

### 3. ALVO E SUPERFICIE (resolvido na etapa 0)

- Alvo: `pt/main.tex` (copia congelada no bundle). Medido na montagem (`grep -n -E` sobre o arquivo,
  GNU grep): `\begin{thm}[Colapso Prematuro por Contradição]` l.95, `\label{thm:colapso}` l.96,
  enunciado l.97, `\end{thm}` l.98, `\begin{proof}` l.99. OP-892 e T-228 dizem "l.97": e a linha do
  enunciado, nao do bloco. O executor confere por igualdade exata as linhas de insercao.
- Superficie: `artigos/` e "nascido neste repositorio" (regime de A2/A4 de T-228; RC-T-228 achado 6);
  `artigos/` nao esta na tabela de `FONTES-E-ESCRITA.md` §2 (vao aberto em `OP-891`, estado aberta).
  Modelo aplicado: A4 em `en/main.tex` entre `\end{thm}` e `\begin{proof}` (evento 000016 de T-228).
- ANOMALIA medida na montagem, que o executor tem de tratar e nao silenciar: o teorema pt NAO
  declara hipotese. `en/main.tex` l.97 titula `Conditional on $C_k = O(k)---
id: montagem:T-234:3cf01438-b9d7-4b14-813f-45a23cfa0179
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-234
papel: agente-cientifico
tarefa_sha256: b3e13e12df52e8ffa04f300a36901a8b2d4d0d4ac4d66eef3e74511c3079d91f
tarefa_contrato_sha256: 0638a3c0f61f850b2f9a8d872877b36bb2539e37ab2ae374ada37d6db9c9482c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-234



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
