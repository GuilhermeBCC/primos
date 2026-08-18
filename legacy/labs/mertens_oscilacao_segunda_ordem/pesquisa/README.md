# Laboratorio de pesquisa

Esta pasta organiza o trabalho experimental do projeto.

## Objetivo

Encontrar regularidades, formulas aproximadas e padroes na sequencia gerada pela
tabela de primos, com foco inicial na coluna `total_inf` e nas grandezas
derivadas:

- `restante = 1 - total_inf`;
- `inf`, o incremento da linha;
- quantidades escaladas por `ln(p)`;
- residuos em relacao a aproximacoes assintoticas.

## Sistema autonomo (Explorar -> Propor -> Confirmar)

Desde 2026-07-19 o laboratorio opera como um loop autonomo em dois niveis
(diretor + executores), governado por:

- `constituicao.md` — regras invariaveis (separacao de poderes, veredito
  mecanico, padroes de confirmacao, guarda numerica, literatura, orcamento,
  escalada ao usuario). Somente o usuario altera.
- `protocolo.md` — o ciclo operacional, os papeis por modelo e o prompt do
  loop.
- `orcamento.md` — limites de ritmo e computacao. Somente o usuario altera.
- `estado.md` — checkpoint do loop (fase, acao ativa, contadores).

Fluxo: briefing de exploracao -> nota do lab -> proposta (sem criterios) ->
revisor adversarial escreve os criterios -> confirmacao em faixa limpa ou
contra oraculos independentes -> veredito mecanico -> decisao e registro.

## Onde este lab vive (desde 26 jul 2026)

`primos/obsidian/labs/mertens_oscilacao_segunda_ordem/`, com os scripts
permanentes em `codigo/` (irmao desta pasta) e os dados aqui em `dados/`. O lab
e autocontido, conforme a diretriz mestra de `obsidian/labs/README.md`: o agente
so trabalha dentro de `obsidian/labs/`. A unica dependencia externa e o
`lib/pesquisa.js` da raiz do projeto.

Ate essa data o lab morava em `C:\projects\javascript\primos`, um clone parcial
fora do repositorio real. Aquele caminho esta obsoleto.

## Scripts principais

Forma preferida — **a partir da pasta do lab**, com os caminhos de argumento
relativos a ela:

- `node codigo/pesquisa-exportar-sequencia.js 100000` — exporta a sequencia;
- `node codigo/pesquisa-analisar-sequencia.js 100000` — relatorio de analise;
- `node codigo/pesquisa-ciclo.js 100000` — ciclo completo com registro no diario;
- `node codigo/pesquisa-ajustar-segunda-ordem.js 1000000` — ajuste de `c/ln(p)^2`;
- `node codigo/pesquisa-veredito.js <proposta.md> <metricas.json>` — veredito
  mecanico e inapelavel de uma proposta (Artigo 2);
- `node codigo/pesquisa-oraculo-exato.js 100000` — erro de ponto flutuante real
  do pipeline, medido contra a fracao BigInt exata (Artigo 4);
- `node codigo/pesquisa-gerar-nulos.js 100000 200 <seed>` — distribuicao nula da
  estatistica de segunda ordem via modelos de Cramer e paridade (Artigo 3.2);
- `node codigo/pesquisa-confirmar-preditor.js` — confirmacao aninhada de P-004.

Os mesmos existem como `npm run research:export|analyze|cycle|second-order|
veredito|oraculo|nulos|confirmar` a partir da **raiz do projeto**
(`C:\Users\guilh\projects\javascript\primos`) — mas nessa forma os caminhos de
argumento passam a ser relativos a raiz, o que ja causou confusao. Na duvida,
use `node codigo/...` de dentro do lab.

## Estrutura

- `constituicao.md` — regras invariaveis do sistema;
- `protocolo.md` — operacao do loop e prompt;
- `orcamento.md` — limites de ritmo;
- `estado.md` — checkpoint do loop;
- `hipoteses.md` — hipoteses ativas e criterios de validacao;
- `plano.md` — roteiro de pesquisa;
- `diario.md` — historico dos ciclos executados;
- `avancos.md` — o que foi confirmado ate agora;
- `../codigo/` — scripts permanentes do lab (fora desta pasta, irmao dela);
- `lab/` — exploracao: `briefings/`, `notas/`, `scratch/` (descartavel);
- `propostas/` — fila priorizada e propostas com criterios pre-registrados;
- `vereditos/` — saidas do veredito mecanico;
- `dados/` — exportacoes JSON da sequencia e distribuicoes nulas;
- `relatorios/` — relatorios gerados por cada ciclo.
