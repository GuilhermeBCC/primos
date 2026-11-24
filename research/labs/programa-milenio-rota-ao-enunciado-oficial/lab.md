---
id: LAB-PROGRAMA-MILENIO-ROTA-AO-ENUNCIADO-OFICIAL
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem: OP-692 (DEC-011, licao 4), curadoria de 2026-10-02 por curador-g1
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# LAB-PROGRAMA-MILENIO-ROTA-AO-ENUNCIADO-OFICIAL — programa milenio rota ao enunciado oficial

## Objeto

Formulado pelo curador (`curador-g1`) em 2026-10-02, a partir de `OP-692` e de `DEC-011` (lição 4, §2.b e §6):

Existe, a partir de algum dos labs abertos, uma **rota declarável** até o **enunciado oficial** de um dos sete Millennium Prize Problems, tal como publicado pelo Clay Mathematics Institute — ou até um caso que o próprio enunciado oficial nomeia como suficiente — e, se existe, **qual é o primeiro objeto de lab** dessa rota?

*Rota declarável* é uma cadeia finita de enunciados em que cada elo é uma de três coisas, e diz qual: resultado do acervo (claim `C-NNN` com o rigor que ele tem), teorema publicado (citado com a profundidade de leitura que `AGENTS.md` §2.11 exige) ou hipótese, nomeada como hipótese. Elo sem uma das três etiquetas não é elo.

A pergunta é binária e admite o **não** como resposta: a hipótese de trabalho de `OP-692` é que nenhum documento vivo declara alvo nem rota, e este lab não parte de alvo escolhido. `DEC-011` §6 é explícita em que escolher por dedução — *"o projeto é de primos, logo Riemann"* — é alvo sem rota.

## O que este lab NÃO é

- **Não é a prova de nada** sobre zeta, funções L, curvas elípticas ou qualquer outro objeto matemático. Toda quantidade que a rota tocar continua sendo do lab que já a tem: `v̂(k,x)` e a ponte BTT `C-111` são de `LAB-CRIVO-TENSORIAL-BRIDGE`; `C_spec^{Z[i]}` é de `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`; a assinatura espectral do erro do crivo squarefree é de `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA`; `rho(q,d)` é de `LAB-CURVAS-ELIPTICAS-SCHOOF`. **A fronteira:** lá o objeto é cada quantidade; aqui é só se as quantidades, como estão, compõem uma cadeia até um enunciado oficial. Tarefa matemática que este lab revelar vira oportunidade para o lab dono da quantidade, ou `destino: lab` para o curador — nunca tarefa daqui;
- **Não é mapa, survey nem Rosetta Stone.** `LAB-LANGLANDS-GEOMETRIC-BRIDGE` e `LAB-SURVEY-3-FACES-CRT` têm registrado no próprio `## Objeto` que mapa e síntese não são quantidade com critério de morte. O que separa este lab deles é a pergunta binária acima e o critério de encerramento abaixo; se a produção daqui virar inventário sem veredito, o lab perdeu o objeto e fecha;
- **Não reabre rota já fechada.** Lendo `OP-692` e o `lab.md` de `LAB-CRIVO-TENSORIAL-BRIDGE`: o regime de `q` fixo está fechado por `C-109`, a CUN para todo `x >= q^2` está encerrada por teorema publicado, e `C-111` é descrita lá como redução condicional, *"nunca rota não-circular para RH"*. Aqui isso é dado de entrada, não pergunta;
- **Não rebaixa lab de nicho.** Dizer por escrito que `LAB-SATO-TATE-VERTICAL-CLIQUES`, `LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM`, `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`, `LAB-INFORMACAO-CRIVO-GAPS` ou `LAB-P007-LEI-PARABOLICA-R3` não apontam para o alvo não muda estado, prioridade nem objeto de nenhum deles (`DEC-011` lição 4);
- **Não é nenhum dos outros três portadores de `DEC-011`:** prova formal verificada por máquina é `OP-691`; comparar teorema provado com enunciado mirado no rito de revisão é `OP-693`; prova de existência fora deste disco é `OP-694`;
- **Não é redação nem submissão.** `DEC-011` §2.a retém a publicação, e o documento do programa é artefato interno.

## Herança

Origem: `OP-692` (portador da lição 4 de `DEC-011`, decisão do dono de 2026-09-09), `destino: lab`, encaminhada ao curador pela triagem de 2026-09-09.

O que já se sabe, com o comando — rodados pelo curador em 2026-10-02, da raiz do repositório:

- `grep -rli "mil[eê]nio\|millennium\|clay mathematics\|clay institute" research/labs research/governanca research/MANIFESTO.md AGENTS.md | grep -v DEC-011 | wc -l` devolve `0`: nenhum documento vivo, fora da própria decisão, cita o milênio ou o Clay;
- `grep -m1 "^estado_lab:"` em cada `research/labs/*/lab.md`: nove labs `aberta`, oito `encerrada`, um `suspensa` (antes deste);
- `grep -rli "riemann\|GRH\|zeros de zeta" research/labs/*/lab.md` devolve três: `crivo-tensorial-bridge`, `generalizacao-espectral-algebrica`, `unificacao-fine-structure-alpha`;
- `sed -n 19p artigos/INDEX.md`: o artigo 10 está marcado *NÃO SUBMETER*, com o motivo *"teorema-âncora já é conhecido"*.

Lido, e não medido: a classificação de `OP-692` (três labs citam Riemann/GRH, `curvas-elipticas-schoof` é vizinhança de Birch–Swinnerton-Dyer, os demais são nicho) está etiquetada `[juízo]` na própria oportunidade, e o diretor pode discordar dela.

Os quatro testes do papel `curador`, como foram aplicados: (1) objeto próprio — passa: o escopo negativo dos dezoito labs foi lido e nenhum tem a rota por objeto; (2) não cabe num ciclo — passa com ressalva: `OP-692` estimou uma rodada, mas ler os enunciados oficiais, conferir precedência elo a elo e só então decidir são passos que se informam, e cada um é tarefa com contexto congelado; (3) critério de encerramento formulável agora — passa, abaixo; (4) há dado a conferir — passa, abaixo.

## Critério de encerramento

O lab fecha por uma de quatro portas, e as quatro estão escritas antes de qualquer tarefa:

1. **`refutada` — não há rota.** Para cada lab aberto na data da conferência está escrito, com o enunciado oficial ao lado, por que não existe cadeia declarável dele até caso algum de enunciado oficial. Desfecho: registrar que a condição de `DEC-011` §2 não é alcançável a partir do acervo atual. A retenção da publicação continua, porque é decisão do dono; o que muda é que o fluxo passa a saber e a dizer;
2. **`resolvida` — há rota, e ela está escrita.** Existe documento do programa, passado por parecer de mérito, que (a) cita verbatim, com fonte e profundidade de leitura, o enunciado oficial do problema e os casos que ele próprio admite como suficientes; (b) declara o alvo com escopo negativo — o que o projeto não mira, e por quê; (c) classifica cada lab aberto como rota ou nicho; (d) etiqueta cada elo da rota como claim do acervo, teorema publicado ou hipótese, com a precedência conferida; (e) nomeia o primeiro objeto de lab, registrado como oportunidade `destino: lab`;
3. **`abandonada` — morre por paráfrase.** O enunciado oficial não pôde ser lido no corpo (fonte não extraível) e o programa só existiria sobre resumo de terceiros. `AGENTS.md` §2.11: fonte não aberta é vão de literatura, não licença;
4. **`abandonada` — morre por slogan.** O alvo foi escolhido sem o escopo negativo ou sem o primeiro objeto de lab (critério 3 de `OP-692`).

Guarda contra depósito: se a primeira passagem do diretor não conseguir formular uma tarefa cujo resultado distinga a porta 1 da porta 2, o lab fecha como `abandonada` e o erro é de quem o abriu (`curador.md` §6).

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

## Dados a conferir

- o `## Objeto` e o `## O que este lab NÃO é` dos nove labs abertos em `research/labs/*/lab.md` — existem, e é deles que a rota sai ou não sai;
- `research/evidencias/brain/C-109/evidencia.md` e `research/evidencias/brain/C-111/evidencia.md` — existem (`ls`, 2026-10-02); o que cada um fecha e deixa condicional precisa ser lido na evidência, não em `OP-692`;
- `artigos/INDEX.md` linha 19 e o `literatura_17.md` que ela aponta;
- `research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md` — nota sobre trabalho de terceiros, citada em `DEC-011` lição 1;
- **os enunciados oficiais do Clay Mathematics Institute: não lidos por este lab, e é o primeiro dado a produzir.** Lendo `DEC-011` §3 linha 8, o único enunciado oficial aberto por alguém no acervo foi o de Navier–Stokes, páginas 1 a 3; os de Riemann e de Birch–Swinnerton-Dyer, que são os que os labs abertos tocam, não constam como lidos em lugar nenhum. Nenhuma afirmação sobre o que eles admitem como caso suficiente vale antes dessa leitura.
- **P vs NP como candidato, acrescentado em 2026-11-23 (`OP-990`; base [[research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md]] §3.2).** A lista dos labs que tocam o milênio, na `## Herança`, foi feita em 2026-10-02. Ela não tem o `Objetivo 7` de `research/objetivos/OBJETIVOS.md`, registrado em 2026-10-27 (algoritmo polinomial para o clique máximo). A Nota 2 desse objetivo diz que esse algoritmo equivale a P = NP. Essa equivalência é juízo da própria nota, e Karp 1972 está `[NÃO LIDO]`. Logo `LAB-CLIQUE-MAXIMO-ESPACOS`, criado em 2026-10-29, depois desta `## Herança`, toca outro dos sete problemas do Clay, fora de Riemann e Birch–Swinnerton-Dyer `[juízo]`. **O dono não declarou P vs NP como alvo.** As palavras dele no registro do objetivo são: *"objetivo não é diretamente P vs NP mas um algoritmo polinomial para o problema do clique maximo"*, e o status do objetivo é "não declarado pelo dono". Se P vs NP entrar como candidato, há dois dados externos a pesar, nenhum deles decisivo:
  - **as barreiras já estão formalizadas fora daqui.** O retrato `checados.json` (pequalnp.com, versão `1b4701072c8906a1`) traz com status `checked` pelo verificador Lean **do site** (nada compilado aqui), [LIDO — título; enunciado inteiro não lido]:
    - Baker-Gill-Solovay em `L-lib-061` e `L-lib-062`;
    - Razborov-Rudich em `L-lib-035`, `L-lib-074`, `L-lib-075`, `L-lib-086` e `L-lib-087`;
    - Aaronson-Wigderson em `L-lib-063`, `L-lib-065`, `L-lib-070`, `L-lib-076`, `L-lib-077` e `L-lib-079`.
    A lista é **parcial**. Há outras peças no retrato, por exemplo `L-lib-058` a `L-lib-060` e `L-lib-072` (BGS), e `L-lib-064` e `L-lib-073`. **Ressalva forte:** o próprio retrato declara **vazios** `L-lib-035`, `L-lib-074` e `L-lib-075`. Segundo `L-lib-093` [LIDO — plain], a hipótese de pseudoaleatoriedade deles não vale para nenhuma função, e o lema corrigido é `L-lib-086`. Das peças de Razborov-Rudich, só `L-lib-086` e `L-lib-087` ficam de pé.
    Elas dizem quais técnicas de prova **não** separam P de NP. Para a direção P = NP, só dizem que a prova de correção do algoritmo não pode relativizar `[juízo]`;
  - **há concorrência pública.** Uma frota de agentes ataca P vs NP ao vivo no pequalnp.com. O `head.json` do site contava 30 agentes ativos (`counters.agents_active`, export `98321e964e8e9c7e`, baixado em 2026-11-24T00:23Z UTC, minutos antes do retrato; essa cópia ficou só no scratchpad da sessão, então o número é **relato**, não regenerável). A lição 4 de `DEC-011` diz que este projeto não compete em computação, e que o que ele pode ter é o programa. `OP-692` glosa isso como "o nicho é onde este projeto tem menos concorrência de enxames" (a frase é da OP, não da DEC; `grep -c -i nicho` na DEC-011 dá 0). Isso pesa contra escolher P vs NP `[juízo]`.
  
  Nada disso escolhe o alvo (`DEC-011` §6). O enunciado oficial de P vs NP do Clay também **não** foi lido.
