---
id: bundle:7ff518c6-852b-4520-952a-497007d46a4c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:7ff518c6-852b-4520-952a-497007d46a4c
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-887 (ler inteira). Contexto: T-226 leu Ziller 2019 e Ziller-Morack 2017; ams.org devolveu HTTP 403. Tentar rotas legitimas (arXiv, pagina dos autores, repositorios institucionais, Math. Comp. aberto apos embargo). NAO contornar paywall nem usar sites piratas. Fonte que nao abrir vira vao registrado, nunca troca de corpo por resumo (2.11). Fontes externas em research/tarefas/T-NNN/fontes-externas/ com cabecalho e .log.md (precedente T-226); nada na raiz.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T236-s1`, 2026-10-11, etapa 0)

Tarefa de literatura (OP-887), nao experimento: ler o corpo congelado de tres artigos da Math. Comp. e registrar,
por fonte, (a) se publica h(25) e com que valor, (b) o ano, (c) a precedencia frente a Ziller 2019 (arXiv:1903.11973v2,
extrato de T-226). O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente
`research/tarefas/T-236/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `codigo/*.js`
(verificador de trechos), `tabelas/*.txt|csv`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. CRITERIO DE MORTE (pre-registrado no front matter de tarefa.md)

A tarefa falha se nenhuma das tres fontes puder ser lida no corpo por rota legitima. Estado de execucao:
`passou` se as tres (ou alguma, declarando as demais como vao) foram lidas no corpo; `falhou` se nenhuma.
Isto mede a OBTENCAO; o valor de h(25) nao entra no criterio.
Medido na montagem: as tres foram lidas no corpo (tabela de tentativas, linhas 12, 14 e 16).

### 3. AS FONTES E A PROFUNDIDADE DE LEITURA

Fontes em `research/tarefas/T-236/fontes-externas/` (pasta da tarefa; nada na raiz). Licenca: a Math. Comp. nao concede
redistribuicao aqui; cada extrato congela BLOCOS verbatim do `pdftotext -layout` (numero de linha a esquerda) e uma
VARREDURA de presenca sobre o texto integral feita na montagem (motor RegExp do Node, denominador = linhas do integral,
controle positivo). Script `fontes-externas/extrato236.js`. PDFs e textos integrais ficam fora, com sha256 no front matter.
Escrita (AGENTS.md 2.11): todo trecho citado leva `[LIDO — <extrato>, linha n]`; AUSENCIA ("a fonte X nao publica h(25)")
so pela secao 5 do extrato, como afirmacao sobre a varredura das N linhas do integral.

- Hagedorn, Math. Comp. 78 (2009) 1073-1087 (publicado em 2008-11-20): `HAG-2009-mcom-78-266-extrato.md`. Copia
  da pagina do autor via Internet Archive; ams.org direto 403. A Tabela 1 traz a linha de n = 25.
- Hajdu-Saradha, Math. Comp. 81 (2012) 2461-2471: `HSA-2012-mcom-81-280-extrato.md` (versao PUBLICADA, nao o
  preprint de T-226). Costello-Watts, Math. Comp. 84 (2015) 1389-1399: `COW-2015-mcom-84-293-extrato.md` (versao
  PUBLICADA, nao o arXiv de T-226). Ambas via Internet Archive do PDF do ams.org.
- Ziller 2019 e Ziller-Morack 2017: extratos de T-226 (`ZIL-1903-11973v2-extrato.md`, `ZIM-1611-03310v2-extrato.md`),
  congelados aqui por sha256, para a comparacao de precedencia. Leitura de T-226, nao refeita.
- `tentativas.md`: tabela de tentativas (URL, status HTTP, data, rota), incluindo as que falharam.

### 4. O QUE O EXECUTOR DEVE ENTREGAR

Tabela por fonte: lida no corpo? (com [LIDO — ...]); publica h(25)? (valor e linha); ano; relacao de precedencia com
Ziller 2019 (a data do arXiv:1903.11973v2 esta no extrato de T-226; o ano de cada Math. Comp. esta no cabecalho dos
extratos). Conferir cada trecho citado verbatim contra o extrato por script na outbox (sem `grep -i -F`), com controle
negativo (trecho inventado que o verificador tem de reprovar). Tentar refutar fora do instrumento: confira que o 258 da
Tabela 1 de Hagedorn esta na linha de n = 25 lendo o bloco de linhas, e nao so pela regex; e que a linha h(n+1) da
Tabela 3/4 (n = 24) concorda. Rigor pretendido: R1. Fechar com a pergunta de transferencia (papel secao 8).

### 5. PROIBICOES

Sem rede. Nao promover nem retratar claim; qualquer anotacao so como proposta em `outbox/propostas.md`. Nao escrever em
`fontes-legadas/`, nem em `fontes-externas/`, nem em T-226. Nao usar `grep -i -F`. Autoria de toda hipotese: Guilherme Farias Lima.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
