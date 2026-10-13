---
id: bundle:9ae02fc1-a0f1-4c7d-bda1-5359a24cb33d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: revisor-integrador
bundle_id: bundle:9ae02fc1-a0f1-4c7d-bda1-5359a24cb33d
---

# Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Origem: proposta de T-240 (resultado concluido, RC-T-240 resolvida) e OP-903. Objetivo e criterio de morte: os de tarefa.md, inalterados.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T244-s1`, 2026-10-13, etapa 0)

Tarefa de registro, sem experimento. O executor NAO aplica nada: escreve so em `research/tarefas/T-244/outbox/`. Quem aplica e o `revisor-integrador`, depois da barra §2.5 (FONTES-E-ESCRITA §7.1: o `agente-cientifico` propoe na outbox; nao escreve em `artigos/`). NOTA DE PAPEL: `tarefa.md` grava `papel: revisor-integrador` (herdado da proposta de T-240, que fala em aplicar), por isso o `papel.md` congelado e o do integrador; quem executa esta etapa 1 e o `agente-cientifico` por ordem direta do arquiteto, e escreve apenas na outbox. O defeito (papel da tarefa nao bate com o ator que produz o texto) e declarado em `prova-contexto.md` e no retorno. Modelos de forma: `T-241/outbox/nota-datada.md` e `T-232/outbox/nota-datada.md` (no bundle).

O que a saida diz, uma nota por alvo (conteudo de T-240 §1 a §3, sem acrescentar leitura nova):

| alvo | onde | forma |
|---|---|---|
| A. draft da Frente C, tres linhas | `artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex`: resumo (hoje l.23 'consistent with Iwaniec's theorem'), 'Quadratic Scaling' (l.76) e Related Work (l.190 'was proved by Iwaniec') | nota datada VISIVEL (FONTES-E-ESCRITA §7.2), delimitada por `% --- nota datada T-244 / OP-903 (data) ---` e `% --- fim da nota datada T-244 ---`; `.log.md` companheiro (§7.5) |
| B. RESUMO primos_gaps l.22 | overlay em `research/linhagens/psq/PSQ-primos-gaps-resumo.md` | `sobrepor-nota.js --local cabecalho` |
| C. RESUMO Frente C l.37 | overlay em `research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md` | idem |
| D. errata das notas de T-227 e T-232 | a mesma nota B e C traz um paragrafo de errata: 'corpo de Iwaniec 1978 nao lido' (T-227) e 'corpo de Iwaniec 1978 e 1971 NAO lido' (T-232) ficam obsoletos; no draft, o mesmo no bloco de T-232 | acrescimo, nunca reescrita |

Obrigatorias na outbox: `resultado.md`, `nota-datada.md` (texto pronto, ponto de insercao, comando e entrada de `.log.md` por alvo), `como-regenerar.md`. Opcionais: `codigo/verifica-t244.js` (le SO o bundle), `tabelas/verifica-t244.txt`, `propostas.md`.

### 2. SUPERFICIE DE ESCRITA (resolvida na montagem; a etapa 1 nao a re-resolve)

FONTES-E-ESCRITA §2, §7, §8 (congelado). Nenhuma copia da nota vai para `fontes-legadas/`. Os dois PSQ do lado `research/` NAO entram no bundle (entidades em fase `validada`, guarda de dual-write; mesma escolha de T-232 e T-241). Estrutura medida na montagem em 2026-10-13 (`grep -n -E '^---$|^> \*\*Nota datada|^>$'` e `wc -l`): PSQ-primos-gaps-resumo.md tem 154 linhas, nota de T-227 em l.31-51, nota de T-232 em l.53-77, l.78 em branco, l.79 `---`; PSQ-complexidade-np-bacias-crt-resumo.md tem 162 linhas, nota de T-227 em l.31-74, nota de T-232 em l.76-100, l.101 em branco, l.102 `---`. Cada um tem `.log.md` com 22 linhas hoje. O PSQ de Bacias nao contem a palavra Iwaniec (`grep -c` = 0) e nao recebe nota. A ferramenta calcula a posicao sozinha e escreve a entrada de historico.

### 3. ORDEM E COMPATIBILIDADE COM T-241 (em_conformidade na montagem, era em_revisao na abertura de T-244; fotografia no bundle)

T-241 propoe notas (OP-904/OP-905: TIMEOUT de K=258 e Hagedorn) nos MESMOS tres lugares. Regra a declarar na entrega: (i) ordem de aplicacao: T-241 primeiro, T-244 depois; (ii) nenhuma duplicacao: a nota de T-244 trata so de Iwaniec (cota, 1971/1978) e a de T-241 so de K=258 e Hagedorn; cada uma cita a outra por tarefa, nunca por linha; (iii) PSQ: `sobrepor-nota.js` acrescenta depois da ultima linha do cabecalho, entao as duas notas coexistem em qualquer ordem; (iv) draft: a nota de T-241 entra depois de `\end{table}` (acima das de T-232 e T-244), a de T-244 entra depois dos blocos de T-232 que ela corrige; ancorar por TEXTO, nunca por numero de linha, porque a nota de T-241 desloca todas as linhas abaixo da l.73; (v) `.log.md` do draft: quem entrar primeiro o cria com a entrada 1 (`criacao`, FONTES-E-ESCRITA §7.5); o segundo anexa. Se T-244 for aplicada antes de T-241, o integrador troca a ordem das entradas. (vi) a nota de T-241 para o draft e comentario `%` invisivel; a norma §7.2 pede nota VISIVEL; a etapa 1 declara a divergencia sem editar T-241.

### 4. CRITERIO DE MORTE, PRE-REGISTRADO ANTES DE MEDIR NA ETAPA 1

Os dois ramos de `tarefa.md`. Ramo 1: `verifica-t240.js` reencontra T1/T2, T6/T7, T13/T14 nos extratos. Na etapa 0 foi rodado (`node research/tarefas/T-240/outbox/codigo/verifica-t240.js`, Node v26.7.0, saida identica a `verifica-t240.txt` por `diff`, 24 trechos presentes, 6 controles negativos ausentes, 0 falhas); a etapa 1 NAO roda o script de T-240 (le o bundle de T-240, que nao esta aqui) mas refaz a busca dos mesmos trechos nos extratos copiados para este bundle, por `verifica-t244.js`. Ramo 2: medido na etapa 0 com `node research/ferramentas/busca-literal.js buscar --termo "T-240" --em artigos --em research/linhagens --controle "T-232::research/linhagens/psq/PSQ-primos-gaps-resumo.md" --permitir-ilegiveis`: motor rg-harness, 1170 arquivos varridos, 17 ilegiveis (PDF/PNG), 0 hits; controle positivo T-232 reencontrado (5 hits em PSQ-primos-gaps-resumo.md). Tambem 0 hits para `C_0(r)`, `RC-T-240` e `OP-903` na mesma raiz (controle `Demonstratio` reencontrado no draft). Zero sobre corpus parcialmente ilegivel nao e ausencia total; o limite fica declarado. A etapa 1 NAO repete a varredura do repositorio; cita-a como relato e tenta refuta-la dentro do bundle (as linhas do draft e dos RESUMO no bundle nao citam T-240).

### 5. OBRIGACOES

1. Todo numero nomeia o comando ou o script; todo trecho entre aspas e conferido verbatim por linha pelo `verifica-t244.js`, que le o bundle.
2. Profundidade de fonte externa (AGENTS.md §2.11) ao lado de cada afirmacao: Iwaniec 1971 `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 nao lidas]`; Iwaniec 1978 `[LIDO — texto completo, OCR; pp. 227-229 so por OCR]`. Afirmacao de ausencia ('nao ha cota r^2 sem log') leva a marca de profundidade junto (RC-T-240 achado 1).
3. A linha 29 do draft (`\cite{Erdos50,Iwaniec78}` como tema classico) NAO atribui cota e fica fora; sao tres linhas (23, 76, 190), nao quatro (RC-T-240 achado 2).
4. Mencionar OP-877 / openai-math 021a como apoio NAO verificado de `h(k) <= C k^2/(loglog 3k)^2`, para nao sugerir que `O(n^2)` ficou sem apoio algum (RC-T-240 achado 3); corrigir a atribuicao a Iwaniec nao decide se `j(P_n#) = O(n^2)` e verdade.
5. O draft e texto autoral (AGENTS.md §2.1): reescrever a l.190 e proposta ao autor, nao edicao. Nao retratar claim; nao promover; nao ler Vaughan nem Jurkat-Richert.
6. Hajdu-Saradha 2012 diverge do corpo (`log r` contra `log^2 r`): entra como divergencia registrada (T-240 §3, ultima linha), nao como erro afirmado.
7. Pergunta de transferencia (agente-cientifico §8) ao fim de `resultado.md`.

### 6. FORA DO OBJETO

Escrever em `artigos/`, `fontes-legadas/` ou nos PSQ; reler os PDFs de Iwaniec; K=258 e Hagedorn (T-241); decidir se `j(P_n#) = O(n^2)`; tarefas paralelas T-239 a T-243.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
