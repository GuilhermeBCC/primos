---
id: bundle:c2c5b02b-6936-4935-a4ac-85b6eebedf87:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:c2c5b02b-6936-4935-a4ac-85b6eebedf87
---

# Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Origem: OP-903. Modelo: research/tarefas/T-226/ e T-236/ (fontes-externas/ com cabecalho, tabela de tentativas com URL/status/data). Nao contornar paywall nem desafio de bot; nao usar sites piratas. Fonte que nao abrir vira vao registrado, nunca troca de corpo por resumo (2.11). Fontes externas em research/tarefas/T-240/fontes-externas/ com cabecalho e .log.md; nada na raiz.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T240-s1`, 2026-10-12, etapa 0)

Tarefa de literatura (OP-903), nao experimento: ler o corpo de dois artigos de Henryk Iwaniec (Acta Arith. 19 (1971), 1-30; Demonstratio Math. 11 (1978), 225-231) e registrar, por artigo, (a) a cota da funcao de Jacobsthal que ele PROVA (forma; expoente do log; constante; para que familia de primos: os r primeiros, C_0(r), ou primos arbitrarios, C(r)); (b) a profundidade da leitura; e confrontar com o que o projeto atribui a Iwaniec: o draft da Frente C (`draft_artigo_fase1.tex`, l.23, 29, 76, 190) e os dois RESUMO legados (l.22 e l.37), mais as notas de T-227 e T-232 (as tres fontes de terceiros que elas citam divergem no expoente do log). O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-240/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `codigo/*.js`, `tabelas/*.txt|csv`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. CRITERIO DE MORTE (pre-registrado no front matter de tarefa.md)

A tarefa falha se nenhum dos dois artigos puder ser lido no corpo por rota legitima (tabela de tentativas). Estado de execucao: `passou` se os dois (ou algum, declarando o outro como vao) foram lidos no corpo; `falhou` se nenhum. Isto mede a OBTENCAO; o valor da cota nao entra no criterio. Medido na montagem: os dois foram lidos no corpo (tentativas.md, linhas 10 e 12), com a ressalva de profundidade de IWA-1971 (so as paginas 1-3 e 28-30 da revista foram lidas; digitalizacao sem camada de texto). O criterio de OP-903 (morre se o corpo de 1978 provar h(k) << k^2 sem log) NAO e o desta tarefa, mas o executor deve reportar se disparou.

### 3. AS FONTES E A PROFUNDIDADE DE LEITURA

- `IWA-1971-actaarith-19-1-extrato.md`: transcricao por imagem (PDF escaneado); [LIDO — imagens, revista pp. 1-3 e 28-30]; pp. 4-27 NAO lidas.
- `IWA-1978-dema-11-225-extrato.md`: blocos verbatim da camada OCR (sem os simbolos matematicos) mais leitura da imagem das paginas 225, 226, 230, 231; [LIDO — texto completo, 290 linhas OCR]; pp. 227-229 so pela camada OCR.
- `IWA-terceiros-mcom-extrato.md`: as linhas em que Hajdu-Saradha 2012 e Costello-Watts 2015 (versoes publicadas, ja obtidas por T-236) atribuem uma cota a Iwaniec.
- `tentativas.md`: tabela de tentativas (URL, status HTTP, data, rota), incluindo as que falharam (desafios de bot nao contornados).
- `montagem/busca-atribuicoes.md`: onde o projeto fala de Iwaniec (busca de PRESENCA, motor ripgrep 14.1.1, 3703 arquivos, 82 ilegiveis).
- `extrato240.js`: gera os blocos verbatim e confere sha256 e numero de linhas das entradas.

Escrita (AGENTS.md 2.11): todo trecho citado leva `[LIDO — <extrato>, linha n]` ou a pagina da revista; AUSENCIA ("o artigo nao diz X") so como afirmacao sobre o que foi lido, nomeando as paginas lidas. A camada OCR de IWA-1978 perde simbolos: nao afirme o que ela nao mostra; a leitura de formulas vem da secao 5 do extrato.

### 4. O QUE O EXECUTOR DEVE ENTREGAR

Tabela por artigo: lido no corpo? (com marcador de profundidade); cota provada (forma exata, expoente do log, constante e familia de primos); onde esta no artigo (pagina/linha). Depois, confronto linha a linha com o que o projeto atribui (draft l.23, 29, 76, 190; RESUMO l.22 e l.37; notas de T-227 e T-232; as tres fontes de terceiros: openai/math 021a por excerto citado em T-232, Costello-Watts, Hajdu-Saradha), dizendo, para cada uma, se o corpo de Iwaniec a sustenta, a contradiz ou nao a trata. Conferir cada trecho citado verbatim contra o extrato por script na outbox (sem `grep -i -F`), com controle negativo (trecho inventado que o verificador tem de reprovar). Tentar refutar fora do instrumento: o extrato 1978 e OCR; confira a forma do Corolario contra a nota "Added in the proofs" (Vaughan, r^2 log^4 r) e contra a introducao (r^2 log^2 r para C_0 em 1971), e confira que o expoente do log do Teorema 2 de 1971 e o mesmo da ultima linha da prova (extrato 1971, secao 3). Divergencia entre as fontes de terceiros e o corpo e um RESULTADO, nao um defeito a esconder. Rigor pretendido: R1 (leitura de fonte primaria). Fechar com a pergunta de transferencia (papel secao 8).

### 5. PROIBICOES

Sem rede. Nao promover nem retratar claim; qualquer anotacao so como proposta em `outbox/propostas.md`. Nao editar draft, RESUMO, nota de T-227/T-232 nem `fontes-legadas/`. Nao escrever em `fontes-externas/`. Nao usar `grep -i -F`. Autoria de toda hipotese: Guilherme Farias Lima.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
