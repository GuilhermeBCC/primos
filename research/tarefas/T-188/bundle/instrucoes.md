---
id: bundle:05b51677-3b8e-4a86-a559-d2e40242c7f3:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:05b51677-3b8e-4a86-a559-d2e40242c7f3
---

# Instrucoes

Proposta pelo executor de T-137, confirmada por agente-2. Motivo declarado: T-137 leu o paragrafo (L189-L194 do dossie congelado) contra o resultado de T-181 e contra RC-T-126 achado 3, e ele afirma tres coisas que o disco nao sustenta mais: o comando aponta para arquivo removido, o PROVENIENCIA.md foi removido, e o caso.json transcrito ja nao rodava como estava em 04/set (log de RC-T-126, entrada 3). T-181 declarou T-137 intocada, e o objetivo de T-137 nao cobre esta secao CRITERIO DE MORTE: se o conserto apagar o registro de que a corrida de 2026-08-31 aconteceu (versao v001-9d1da09bef44, data e comando usado), falha, pela mesma razao do criterio de morte de T-137: remover apagaria o registro de que a corrida aconteceu NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-3, 2026-09-24). Nada abaixo e conclusao; sao fatos medidos na
montagem, com o comando, e os passos que a entrega tem de medir antes de escrever o conserto.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega
em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e quem aplica e o
`revisor-integrador`. Nada aqui promove `C-074`: fase `preparada`, `rigor`, `estado_epistemico`
e `originalidade` nao mudam.

FATOS DA MONTAGEM (fora do bundle, portanto transcritos aqui com o comando):
(i) o dossie vivo congelado e o `78fbf07cc346...` (`sha256sum`, bytes brutos, 2026-09-24),
identico ao digest da entrada 8 do `evidencia.log.md` (T-137 integrada). Os numeros de linha do
objetivo (L189-L194) sao do dossie anterior `779bff69c036`; no congelado, `grep -n "Como
regenerar a corrida do harness"` da L204, e o paragrafo vai ate L209. Nao use numero de linha do
objetivo como endereco.
(ii) `ls research/ferramentas/harness` em 2026-09-24 sai com "No such file or directory". O
commit que removeu o diretorio e `535525b4f7e01339469171fcc537f8b6b975f627`, datado 2026-09-10
12:54:09 -0300 (`git show --stat --format='%H %ad' 535525b4 -- research/ferramentas/harness`:
10 arquivos, incluindo `motor.py`, `PROVENIENCIA.md` e `versoes/v001-9d1da09bef44/`, 9171
delecoes). O registro em prosa da remocao esta em `T-181/outbox/resultado.md` secao 3, no bundle.
(iii) `T-187` (irma, mesma proposta de T-137) esta viva: `executando` por `agente-1` em
2026-09-24, e entrega tambem uma versao INTEGRAL do mesmo dossie, editando `Resultado esperado e
obtido`. As duas nao se aplicam por copia uma depois da outra.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Localizar no dossie congelado, por conteudo, o paragrafo `Como regenerar a corrida do
   harness` e publicar numero de linha e texto. Separar cada afirmacao dele e medir cada uma
   contra as fontes do bundle: (a) "`caso.json` e `controle.json` transcritos na entrega de
   T-126" contra `T-126/outbox/resultado.md` secao 2.1, `RC-T-126` achado 3 e a entrada 3 do log
   do parecer; (b) o comando `python .../motor.py <caso>.json --saida <pasta>`; (c) "motor
   versionado em ... versao v001-9d1da09bef44"; (d) `PROVENIENCIA.md`; (e) "saida gitignorada por
   ser regeneravel" contra `T-181` secao 3 (`.gitignore`). Para cada uma: vale hoje, valia em
   2026-08-31, ou nunca valeu. Nao assuma que a leitura de T-137 ainda descreve o texto.
2. Medir tambem, em QUALQUER secao, outras frases que apontem para caminho removido por `T-181`
   ou afirmem que a corrida do harness e regeneravel (por exemplo a linha do motor em `Controles
   e ground truth` e a citacao de `execucao.schema.md`). Publicar a receita (termos e
   ferramenta; use `busca-literal.js` com controle positivo, nao `grep -i -F`) e tentar refutar
   o zero lendo integralmente `Proveniencia e reproducao`. Essas frases NAO sao editadas: viram
   proposta em `propostas.md` com criterio de morte, ou justificativa escrita de por que nao.
3. Conserto, e so ele: reescrever o paragrafo para dizer que a corrida aconteceu, quando, com
   que versao do motor e com que comando, que ela deixou de ser regeneravel e por que, e onde a
   remocao esta registrada. Toda afirmacao nova tem de ter fonte no bundle ou num fato (i)-(iii)
   acima, citado como fato da montagem. Nao afirme que caso/controle estao transcritos de forma
   executavel se a medicao do item 1 disser o contrario.
4. Criterio de morte, medido e nao declarado: depois do conserto, o paragrafo contem a data
   `2026-08-31`, a versao `v001-9d1da09bef44` e o comando usado. Faltando qualquer um, a tarefa
   falha por criterio de morte.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: diff linha a
   linha congelado x proposto publicado em `resultado.md`; tudo fora do paragrafo identico byte
   a byte (front matter, bloco `^A-BRAIN-C-074`, todas as outras secoes e paragrafos), salvo
   `atualizado_em` se o executor decidir move-lo, declarado; `sha256` com LF do congelado e do
   proposto; checagem do item 4 no proposto. O script tem de discriminar: publique ao menos uma
   mutacao que ele reprova (por exemplo, o proposto sem a versao).
6. Para o integrador, em `resultado.md`: o `sha256` do dossie congelado como pre-condicao; o
   texto antigo e o novo do paragrafo, isolados, para que o conserto possa ser reaplicado por
   paragrafo se `T-187` for integrada antes (fato iii) — nesse caso a pre-condicao por copia
   falha e o integrador confere que o paragrafo antigo continua identico no vivo antes de
   trocar; e a linha proposta para `evidencia.log.md` (papel, origem `T-188`, `tipo_mudanca`,
   motivo), sem `digest_depois`.
7. Separacao, declarada: `agente-3`, que monta esta tarefa, aplicou `T-137` como
   `revisor-integrador` (log do dossie, entrada 8; evento de T-137 `em_conformidade ->
   concluida`) — o executor de T-137 propos esta tarefa — e julgou o merito de `T-181` (abriu e
   fechou `em_revisao`). Nao julgou `T-188`; o codigo aceitou a entrada em `montando_contexto`.
   O parecer de merito desta entrega tem de vir de terceiro.
8. Nao e trabalho de novidade: o portao de precedencia (papel, 0.2) nao se aplica e nao foi
   rodado.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
