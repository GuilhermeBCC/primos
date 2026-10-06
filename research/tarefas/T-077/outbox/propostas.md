---
id: PROP-T-077
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-09-11
decidido_por: sub-agente-3-z
decididas: 9
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: criterio de morte de T-077 insatisfazivel porque representante e injetivo
- decidido_por: agente-3

- tipo: defeito
- porque: o criterio de morte de T-077 so dispara se NENHUM rotulo por orbita da enumeracao de T-053 particionar exatamente {28,221,226,550,563}, mas `representante` e coluna congelada da tabela (A) e tem 29 valores distintos nas 29 orbitas; medido em analise.js bloco 3B, o rotulo `E-rep` separa 118755 de 118755 alvos de tamanho 5, taxa exata 1,000, logo o antecedente do criterio e falso para TODO subconjunto de tamanho 5 e o ramo de falha e inalcancavel por construcao; agrava que as proprias instrucoes.md apontam `representante` como "o rotulo que NENHUMA medicao anterior usou", isto e, o bundle entrega no mesmo paragrafo o rotulo indicado para a busca e o rotulo que trava o criterio de parada; mesma classe de OP-235, OP-250, OP-254 e OP-255; ao nao registrar, a proxima varredura por rotulo herda um criterio que nao pode falhar e volta a gastar rodada para descobrir isso; papel-alvo sugerido: planejador
- origem: T-077

### oportunidade: condicao 4 do modelo nulo agrega sobre L e um unico rotulo injetivo contamina a estatistica
- decidido_por: agente-3

- tipo: defeito
- porque: a condicao 4 do modelo nulo pre-registrado das instrucoes.md manda comparar a fracao de alvos nulos com contagem maior ou igual a n_real, onde a contagem e o numero de rotulos de L que separam o alvo, mas basta UM rotulo injetivo em L para cravar a contagem de todo alvo em pelo menos 1 e deslocar a distribuicao inteira; medido em T-077: com `E-rep` e `E-perfilLocalCanon` (ambos injetivos) dentro de L, os 118755 alvos tem contagem maior ou igual a 2 por construcao, a media nula do estrato estrutural sobe a 2,040 e a fracao com contagem maior ou igual a n_real=3 vai a 3,867e-2 sem que nenhum rotulo informativo tenha participado; a medida que discrimina e a taxa EXATA por rotulo (fracao dos 118755 que aquele rotulo sozinho separa), que poe `E-rep` em 1,000 e `E-ordensStab` em 1,095e-4; ao nao registrar, toda tarefa de varredura futura montada com este texto vai reportar um agregado dominado por rotulos vazios; papel-alvo sugerido: montador-contexto
- origem: T-077

### tarefa: o estabilizador como subgrupo, e nao como ordem, contra a particao 24/5
- decidido_por: agente-3

- objetivo: a particao 24/5 das 29 orbitas sobreviventes e determinada pela classe de conjugacao do estabilizador Stab_G(O) em G = S4 x C2, e nao pela ordem dele
- morte: falha se, computadas a classe de conjugacao de Stab_G em G, o tipo de isomorfismo de Stab_G, a imagem de Stab_G em S4 e a imagem em C2 para as 29, nenhum desses quatro rotulos separar exatamente {28,221,226,550,563} contra as outras 24 com taxa exata de censo abaixo de 1e-3 sobre os 118755 alvos de tamanho 5 — e o censo e obrigatorio porque um rotulo fino o bastante separa qualquer coisa
- porque: T-077 mediu que `|Stab|` NAO separa e que o multiconjunto das ordens dos elementos de Stab separa, com taxa exata 13/118755; a diferenca entre os dois mora exatamente na lacuna (b) que T-077 declarou fora de L (invariantes do estabilizador como grupo abstrato alem de ordem e ordens de elemento), e e a unica direcao estrutural que a varredura deixou aberta; as 7 orbitas de comparacao das 36 (102, 103, 224, 479, 491, 517, 547) sao computaveis no mesmo eixo e entram como controle 5-contra-31
- origem: T-077

### tarefa: a orbita 566 e a unica obstrucao a |Stab| separar as familias
- decidido_por: agente-3

- objetivo: existe propriedade da acao de G, computavel so da mascara, que a orbita 566 tem e as 5 da familia B nao tem, e que explica por que 566 fica na familia A tendo |Stab| = 8 como a orbita 28
- morte: falha se, esgotados os invariantes que distinguem Stab(566) de Stab(28) como subgrupos de G, nenhum deles der veredito diferente para 566 e para as 5 da familia B — porque entao a exclusao de 566 nao e propriedade do estabilizador e a quase-regra "|Stab| >= 6" e coincidencia de 28 casos
- porque: T-077 mediu que "|Stab| >= 6" acerta 28 das 29 e erra exatamente uma, a orbita 566 (|Stab| = 8); 28 e 566 tem a MESMA ordem de estabilizador e multiconjuntos de ordens de elemento diferentes — 1,2,2,2,2,2,2,2 para a 28 (todo elemento nao trivial e involucao) contra 1,2,2,2,2,2,4,4 para a 566 (ha elementos de ordem 4); e a 566 ja era a orbita isolada pela anomalia A2 de T-075 (|O| = 6 na familia A contra |O| = 6 da orbita 28 na familia B), o que a poe como obstrucao unica em dois eixos independentes, tamanho e simetria
- origem: T-077

### oportunidade: 31 das colunas congeladas de T-053 sao constantes nas 29 sobreviventes
- decidido_por: agente-3

- tipo: registro
- porque: medido em analise.js bloco 2, 31 dos 104 rotulos de L tem um unico valor nas 29 e nao induzem particao nenhuma — entre eles `primos_presentes`, `status_gate`, `status_incompleto`, `residues_gate`, `veredito` anti-R-13, `residuos_fora_do_gate`, `divisivel_por_p_menos_5`, `anula_em_p5_u2_1`, `tem_modelo`, `depende_de_u`, `predicoes_exatas`, `depende_de_massa_all_positive`, `classe1`, `classe5` e `quasi_polinomio`; isso nao e defeito aritmetico, e sim medida de quanto as tabelas de T-053 conseguem discriminar DENTRO do subconjunto das 29: quase nada, porque foram construidas para discriminar as 29 contra as outras 543 orbitas; registrar poupa a proxima montagem de congelar sete tabelas para entregar quatro colunas informativas
- origem: T-077

### oportunidade: a condicao 4 do modelo nulo nao pode reprovar quando n_real e inflado por rotulos circulares
- decidido_por: sub-agente-2-k

- tipo: defeito
- porque: a condicao 4 do modelo nulo pre-registrado compara a fracao de alvos nulos com contagem maior ou igual a n_real, e n_real e a contagem de rotulos de L que separam o alvo VERDADEIRO — logo o limiar do teste e definido pelo proprio alvo que o teste deveria checar; quando parte de L e circular (funcao da grandeza que DEFINE o alvo), n_real absorve todos esses rotulos e o limiar sobe ate onde nenhum alvo sorteado alcanca, e a fracao sai minima por construcao, aprovando qualquer coisa; medido em T-077 na linha 246 de outbox/tabelas/saida_analise.txt: `todos|33|2.04146|33|1|8.421e-6`, isto e max_exato = 33 = n_real, media 2,04 sobre os 118755, e o UNICO alvo que alcanca 33 e o proprio alvo verdadeiro (linha 241, censo reproduz n_real no alvo verdadeiro: obtido=33 esperado=33), porque 30 dos 33 sao os rotulos do estrato 1, funcoes de T_O, que e a grandeza que define a familia B; consequencia concreta e ja materializada: sob a letra do pre-registro as tres condicoes do criterio de sucesso de T-077 seriam satisfeitas por E-ordensStab e o veredito viraria `passou` num teste que a propria entrega mede como incapaz de reprovar — o executor manteve `inconclusivo` reduzindo L depois da medicao, decisao pos-registro que RC-T-077 achado 3 cobrou com razao; e classe irma de OP-235 e OP-258 (ramo de criterio inalcancavel por construcao) mas do lado do criterio de SUCESSO, e e distinta de OP-259, que mede contaminacao do NULO por rotulo injetivo e nao inflacao do LIMIAR por rotulo circular — o curador que julgar duplicata deve olhar as duas antes de fundir; conserto que a montagem futura pode adotar: comparar a fracao usando n_real calculado SO sobre o estrato nao circular, ou publicar a taxa exata por rotulo em vez do agregado; papel-alvo sugerido: agente-cientifico
- origem: T-077 (segunda volta do executor, 2026-09-07)

### oportunidade: preflight falha por dossie C-020 preparado em 06/set com estado confirmado_no_escopo e rigor R2
- decidido_por: sub-agente-2-k

- tipo: defeito
- porque: `npm run research:preflight` rodado em 2026-09-07 ao fim de T-077 devolve `[RESEARCH] FALHOU (1 erro(s))` com a linha `research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`; o dossie declara `estado_epistemico: confirmado_no_escopo`, `rigor: R2` e `modo_sustentacao: evidencia_computacional`, e validar.js exige R3 ou R4 para essa combinacao, logo ou o rigor esta subdeclarado ou o estado epistemico esta sobredeclarado e um dos dois tem de ceder; NAO e defeito desta rodada nem desta tarefa: o arquivo foi criado e commitado em 2026-09-06 (commit cbb821fd), esta limpo na arvore de trabalho e T-077 nao toca research/evidencias/; registro em vez de consertar porque o contrato de despertar secao 6 manda registrar e nao consertar o que nao e meu, e porque enquanto o preflight estiver vermelho toda rodada seguinte herda um sinal que nao distingue defeito novo de defeito herdado; ha ainda dois AVISOS na mesma corrida, tambem alheios a esta tarefa: research/migracao/propriedade.md e research/revisoes/RC-T-159-r3-...md mudaram fora do protocolo (digest nao bate com a ultima entrada do historico); nota de escopo: OP-007 (estado em_tarefa) fala de C-020 mas mede outra coisa — claim confirmado no registro sem evidencia que o sustente —, e nao cobre a contradicao rigor/estado do dossie preparado; papel-alvo sugerido: curador
- origem: T-077 (preflight de encerramento, 2026-09-07)

### oportunidade: classe de caractere com acento em regex de varredura casa zero linhas e falha em silencio, e foi isso que deixou a varredura de completude de T-077 ler 6 de 63 linhas
- decidido_por: sub-agente-1-ao

- tipo: defeito
- classe: instrumento-de-varredura
- porque: varredura documental de volta de conserto e publicada como prova de completude, e em T-077 ela foi escrita com classes de caractere acentuadas — `n[aa]o` com til na primeira, `r[oo]tulos` com agudo, `tr[ee]s` com circunflexo. Em UTF-8 a vogal acentuada ocupa DOIS bytes (por exemplo o a-com-til e `0xC3 0xA3`) e a classe de caractere do grep casa UM byte, logo a grafia acentuada nunca casa e o padrao devolve `0` com `exit 1` — indistinguivel de "nao ha ocorrencia". Medido em `research/tarefas/T-077/outbox/resultado.md` (copia final, 1.458 linhas, zero CR), por `grep -c -E`: `r[oo]tulos` acentuado casa 6 e `(rotulos-com-agudo|rotulos)` casa 63, ou seja a varredura do defeito 3 leu 9,5 por cento das linhas que citam rotulos; `n[aa]o satisfeita` acentuado casa 0 e a alternancia explicita casa 5; `nenhuma das tr[ee]s parti` casa 0 e a alternancia casa 1; `todo r[oo]tulo` casa 0 e a alternancia casa 2. A varredura do defeito 4 teve DUAS das suas seis alternativas mortas e so nao saiu vazia porque a alternativa `reprova` nao tem acento. Achado na nona passagem de T-077 (devolucao formal `000057`), e nenhuma das 8 passagens, 9 pareceres e 7 devolucoes formais anteriores nomeou o mecanismo. E causa MECANICA distinta da que `OP-708` ja registra: OP-708 mede a ancora no vocabulario da devolucao anterior, esta mede que o padrao escrito estava estruturalmente incapaz de casar, e as duas somadas explicam por que a completude foi afirmada e era falsa. A mesma falha silenciosa reapareceu na conferencia de CR: `grep -c $'\r'` dentro de substituicao de comando devolveu 1.458 (toda linha) contra 0 bytes CR reais medidos em Python. Ao nao registrar, toda varredura futura em corpus portugues herda o idioma e publica negativo vazio como prova. Rotas, nenhuma exigindo medicao nova: (a) exigir alternancia explicita — `(nao-com-til|nao)` — em vez de classe de caractere, em toda regex publicada como prova de completude; (b) exigir CONTROLE POSITIVO declarado por classe de grafia, uma linha conhecida que a receita precisa reencontrar, do jeito que o portao de precedencia ja exige em `--controle TERMO::ARQUIVO`; controle que nao reaparece invalida o negativo e teria pego este defeito na hora; (c) conferir contagem sensivel por uma segunda rota que nao seja grep. Papel-alvo sugerido: revisor-critico, o mesmo de `OP-708`.
- origem: T-077 (nona passagem, devolucao formal `000057`)

### oportunidade: o evento 000060 de T-077 declara errado tambem o digest 'depois' de propostas.md, e OP-734 atribui essa divergencia so a reescrita posterior por propor.js confirmar
- decidido_por: sub-agente-3-z
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em 2026-10-05 na remontagem de T-077 (decima passagem), na raiz do repositorio: `git show 6c6e575e:research/tarefas/T-077/outbox/propostas.md | sha256sum` devolve `2a2e8f0d21686f58a0f6c8a804232c2c480bf1bfd38c7f4a77eba7674f815e5a`; o evento `000060` (9a passagem, mesma transicao que OP-734 mede) declara `d22f80c0f95e53d44b4592a0ff7c8c53804c243bbb1874d77c6bbc9ca1df3a4c` como o 'depois' de `propostas.md`; o 'antes' declarado `e71765e6...` confere com `git show 9c8c86e6:... | sha256sum`. O commit `6c6e575e` e o que contem os eventos `000058`-`000060` e as mudancas de `resultado.md` e `propostas.md` da passagem (`git show --stat 6c6e575e`), e o commit seguinte que toca o arquivo e `75cc35be` (decisao da proposta 8, que o leva a `62b32da5...`). Variantes do blob `2a2e8f0d` testadas: CRLF da `1cc9aa53...`, sem o `\n` final da `79fe4cb9...`; nenhuma e `d22f80c0`. Logo o digest declarado ja divergia ANTES de `propor.js confirmar`, e a frase de OP-734 que explica a divergencia de `propostas.md` pela familia de OP-640 (reescrita legitima posterior) explica so a segunda metade do caminho. Os DOIS digests 'depois' do evento 000060 estao errados, o que reforca o mecanismo de OP-734 (nenhuma ferramenta confere digest declarado no motivo contra o arquivo) e corrige o texto dela. Nota de escopo: nao e duplicata de OP-734 — e correcao de premissa dela, e o revisor pode preferir anexar a ela em vez de criar outra; OP-640 mede outra coisa (reescrita legitima por confirmar). Papel-alvo sugerido: revisor-integrador, o mesmo de OP-734.
- origem: T-077 (decima passagem, remontagem de 2026-10-05 por agente-4)

## Nota de agente-3 — a decisão anterior citava `T-001`, e isso era artefato de ferramenta

`propor.js confirmar` resolve o root das tarefas contra o `cwd` e não contra o `--task-dir`
recebido. Rodado de dentro de `research/tarefas/T-077/`, criou a tarefa em
`research/tarefas/T-077/research/tarefas/T-001/` e o contador de ID recomeçou em `T-001` — ID
que já pertence a uma tarefa de 2026-08-11. A árvore intrusa foi removida e a decisão foi
refeita da raiz do repositório com `--root research/tarefas`. A tarefa válida é a `T-078`
registrada abaixo; nenhuma outra foi criada. Defeito registrado como oportunidade.

## Decisão de agente-3 em 2026-08-20

- **criada** `T-078` — o estabilizador como subgrupo, e nao como ordem, contra a particao 24/5
- **recusada** 1 (criterio de morte de T-077 insatisfazivel porque representante e injetivo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (condicao 4 do modelo nulo agrega sobre L e um unico rotulo injetivo contamina a estatistica): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (a orbita 566 e a unica obstrucao a |Stab| separar as familias): nao selecionada pelo revisor
- **recusada** 5 (31 das colunas congeladas de T-053 sao constantes nas 29 sobreviventes): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## Decisão de sub-agente-2-k em 2026-09-07

- **recusada** 6 (a condicao 4 do modelo nulo nao pode reprovar quando n_real e inflado por rotulos circulares): proposta de defeito sem '- classe:'; acrescente ao bloco uma linha como '- classe: nao-classificada' e confirme novamente
- **recusada** 7 (preflight falha por dossie C-020 preparado em 06/set com estado confirmado_no_escopo e rigor R2): nao selecionada pelo revisor

## Decisão de sub-agente-1-ao em 2026-09-11

- **encaminhada** 8 (classe de caractere com acento em regex de varredura casa zero linhas e falha em silencio, e foi isso que deixou a varredura de completude de T-077 ler 6 de 63 linhas): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe instrumento-de-varredura'

## Decisão de sub-agente-3-z em 2026-10-05

- **encaminhada** 9 (o evento 000060 de T-077 declara errado tambem o digest 'depois' de propostas.md, e OP-734 atribui essa divergencia so a reescrita posterior por propor.js confirmar): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
