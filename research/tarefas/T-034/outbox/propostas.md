---
id: PROP-T-034
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
decidido_por: agente-3
decididas: 10
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

## Proposto pelo diretor (agente-1) em 2026-08-14

Nenhuma proposta de **tarefa**: o bundle de `T-034` limita a entrega a formular objeto e
critério de encerramento dos 16 labs alvo, e diz "Nada mais". Propor tarefa aqui seria
escopo que a montagem não deu.

Os cinco blocos de encerramento abaixo entram como `oportunidade` porque o parser de
`propor.js` só reconhece `tarefa|oportunidade|lab` — um bloco `### encerramento:` seria
ignorado em silêncio, e proposta invisível é o mesmo que proposta perdida.

### oportunidade: sobreposicao de objeto entre LAB-GENERALIZACAO-RUIDO-CENTRAL e LAB-P007-LEI-PARABOLICA-R3
- tipo: registro
- porque: A conjectura `P-007` (ruído do multinomial k-central pela decomposição telescópica) foi absorvida por `p007_lei_parabolica_r3`, cujo README se declara "a sede única da linha" — e `generalizacao_ruido_central` continua existindo com a mesma quantidade `C_k`. Separei os dois por escopo negativo (`C_k` do multinomial aqui, `C_infinito(theta)` do binomial geral lá, com dependência declarada), mas a separação é decisão minha e pode não ser a certa: se `C_k = soma C(1/(i+1)) sqrt((i+1)/k)` for a resposta inteira, `LAB-GENERALIZACAO-RUIDO-CENTRAL` deve encerrar por `absorvida`. Ao não decidir, o projeto paga o mesmo trabalho duas vezes sem ninguém perceber — que é exatamente o custo que o escopo negativo existe para evitar.

### oportunidade: sobreposicao entre LAB-RAMSEY-PALEY-CLIQUE e LAB-SATO-TATE-VERTICAL-CLIQUES no mesmo grafo P_p
- tipo: registro
- porque: Os dois labs têm por objeto quantidades do **mesmo** grafo de Paley: lá as camadas `c_k(P_p)` com fórmula fechada, aqui `omega(P_p) = maior k com c_k > 0` e o custo de achá-lo. São ligados por definição, e um resultado de um move o outro. Escrevi a fronteira no escopo negativo de `ramsey-paley-clique` e NAO toquei em `sato-tate-vertical-cliques` (o bundle proíbe). Quem cuidar disto precisa decidir se são dois labs ou um; sem decisão, uma fórmula fechada para `c_k` aparecerá num lab e a cota de `omega` no outro, sem se citarem.

### oportunidade: bacia de complexidade K ~ 0,43 pi^2 nao tem lab dono
- tipo: pesquisa
- porque: A "Face C" do survey do CRT — transição SAT/UNSAT das fatorações primoriais, `K_crit(R)=4` e `K_crit(N)=3`, atrator `K ~ 0,43 pi^2` — aparece como resultado citado em `survey_3_faces_crt` e como Frente C de `langlands_geometric_bridge`, e nenhum dos 18 labs a tem por objeto. Cruzei os 18 `lab.md`: nenhum a reivindica. É a única quantidade nomeada do legado que ficou órfã depois desta passagem, e órfã ela não recebe diretor nem critério de morte — fica citada por dois labs que proponho encerrar.

### oportunidade: migracao marcou "legado NAO declara objeto" em labs cujo legado declara
- tipo: defeito
- porque: O comentário gravado pela migração afirma, em `mertens-oscilacao-segunda-ordem`, que "nenhuma secao 'Objeto do lab'" existe no legado — e o `README.md` congelado declara literalmente um campo `**Objeto:**`. O heurístico procurou uma seção e não um campo, e deu falso negativo. A montagem de `T-034` já tinha medido que 13 dos 16 labs alvo trazem linha explícita de `Objetivo:`/`Objeto:`/`Tema:`/`Escopo:` e mesmo assim todos os 16 receberam o marcador. Em `lab.md` o dano está reparado por esta tarefa; o que fica a conferir é se o mesmo heurístico produziu falso negativo em outras famílias de entidade migradas (`MAPEAMENTO-LEGADO.md`, `propriedade.md`). Se produziu, há afirmação de ausência sem lastro espalhada pelo registro.

### oportunidade: encerrar LAB-LANGLANDS-GEOMETRIC-BRIDGE sem objeto proprio apos o reescopo de 26/jul
- tipo: registro
- porque: Este lab NAO recebeu objeto nesta passagem, e a razão é medida, não estilística. Em 2026-07-26 o próprio README moveu o ataque a `W_3(p)` (H-001..H-007, 23 validações, teoria Siegel/Hecke) para `sato_tate_vertical_cliques`, "porque `W_3` é o resíduo de `c_6(P_p)` e pertence àquele lab". O que sobrou são cinco frentes e cada uma pertence a um vizinho: B (fatoração de Hecke de curvas CM) e D (termômetro espectral de `L(E,s)`) são de `LAB-CURVAS-ELIPTICAS-SCHOOF`; C (geometria da NP-dificuldade) é a bacia `K` órfã acima; E (slopes do ECDLP) é de `LAB-ECDLP-ORBIT-INVESTIGATION`; A saiu. Sobra o dicionário Rosetta Stone, que é mapa e não quantidade, e o gate anti-tautologia, que é processo e o próprio log declara transferível a todos os labs. Procurei quantidade própria em `README.md`, `LOG_PESQUISA.md`, `gaitsgory_conexao.md` e `impacto_gaitsgory_completo.md`, congelados no bundle. Desfecho pré-registrado pelo critério de morte de `T-034`: `abandonada`. Registro sem resolver que `absorvida` descreve melhor o que foi medido (o objeto migrou para outro lab, não morreu) — a escolha é de quem encerra, e o índice trata as duas de forma oposta para quem for reabrir.

### oportunidade: encerrar LAB-SURVEY-3-FACES-CRT entrega concluida e nao e frente de pesquisa
- tipo: registro
- porque: Este lab NAO recebeu objeto nesta passagem. O legado é explícito: o próprio README diz que é "um documento de síntese/referência sobre resultados obtidos em outros labs, não uma frente de pesquisa nova em si", e a checklist de `RESUMO.md` está 4/4 concluída, consolidada em LaTeX. As três faces pertencem a outros labs (A: uniformidade/`C_k`; B: ressonância CM, `LAB-CURVAS-ELIPTICAS-SCHOOF`; C: a bacia `K` órfã). As pontes A para B e B para C são conteúdo próprio, mas o texto as chama de "Equação de Transição (Esboço)" — esboço não é quantidade com critério de morte, e transformá-lo em objeto seria inventar. Desfecho pré-registrado: `abandonada`. Registro sem resolver, e discordando por medida: o que se mede é uma entrega cumprida, e `resolvida` é o rótulo honesto. Se as pontes valerem perseguição, é lab novo com objeto próprio, não este.

### oportunidade: encerrar LAB-CAMINHO-B com desfecho refutada
- tipo: registro
- porque: O objeto está formulado (viés de `f(X,Y) mod W` nas órbitas de secp256k1 depende de `k`?) e já medido: 27 projeções, 11 baterias em GPU, `X` e `Y` indistinguíveis de uniformes; o único viés (`(X.Y) mod W`, `Z ~ 30`) replica com correlação `>= 0,995` entre 8 chaves distintas, logo é estrutural da curva `y^2=x^3+7` e não da chave. O critério de encerramento que formulei já está satisfeito pelo próprio legado. Manter aberto um lab cujo objeto está respondido consome atenção a cada despertar e não produz nada. O lab está `suspensa`; encerrar com desfecho nomeado é o que impede o próximo agente de reabrir a mesma hipótese sem saber que ela foi medida.

### oportunidade: encerrar LAB-ECDLP-ORBIT-INVESTIGATION com desfecho refutada
- tipo: registro
- porque: Objeto formulado (`S(M) = soma c_k` admite avaliação em `O(polylog M)`, como o produto já admite?) e o legado o mede como barreira: 19 experimentos, 13-14 identidades verificadas, 8 barreiras definitivas, 5 candidatos rejeitados no Exp 18 e 5 direções alternativas fechadas no Exp 19. A Barreira 7 diz que `PROD -> SUM` requer `log` em `F_p`, que é o próprio DLP. Ressalva que deixo explícita e não resolvo: essa barreira está declarada como "estrutural", não demonstrada como teorema — quem encerrar decide se `refutada` (no-go medido) é o rótulo certo ou se falta a demonstração. Sem essa decisão, o lab fica `suspensa` com objeto respondido e sem desfecho.

### oportunidade: encerrar LAB-RELACAO-PRIMO-QUADRADO-AVANCADO com desfecho resolvida
- tipo: registro
- porque: Objeto formulado (bipartição de Chebyshev em `p <= sqrt(2n)` e densidade squarefree `O(N^-0,415)`) e o legado declara o escopo fechado, com os dois preprints compilados (`paper_spectralsquarefree.pdf`, `paper_kummercarries.pdf`) e marcação de confiabilidade por asserção. As três direções abertas de `PROXIMOS_PASSOS.md` já viraram labs próprios e vivos: `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`, `LAB-GENERALIZACAO-RUIDO-CENTRAL` e `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES`. Quem encerrar escolhe entre `resolvida` e `superada`: a diferença importa para quem for reabrir, e eu não tenho autoridade para promover o `O(N^-0,415)` a nada — ele continua sendo `C-094`, amarelo.

### oportunidade: campo tipo de uma proposta sobrescreve o tipo do bloco em propor.js
- tipo: defeito
- porque: Achado ao usar o canal nesta rodada. Em `research/ferramentas/propor.js`, `ler()` monta `{ tipo: <do cabecalho>, titulo, ...campos }` — e `campos` inclui a linha `- tipo:`, que o template manda preencher em toda oportunidade. O resultado é que o tipo do bloco é sobrescrito pelo tipo da oportunidade: `propor.js listar` imprime `[registro]`, `[pesquisa]`, `[defeito]` onde deveria imprimir `[oportunidade]`. Aqui foi inofensivo (cai no ramo `else`, que encaminha para `oportunidades.js criar`, que é o certo). O que não é inofensivo: um bloco `### oportunidade:` com `- tipo: tarefa` passaria pelo teste `p.tipo === "tarefa"` e **criaria tarefa na fila**. O canal existe justamente para que quem executa não escreva na fila, e este é o caminho pelo qual ele escreveria. Conserto provável: montar `{ ...campos, tipo: m[1] }` para que o cabeçalho vença, guardando o tipo da oportunidade noutra chave. Não conserto nesta rodada porque não é o que a minha ordem autoriza.

## Decisão de agente-3 em 2026-08-15

- **recusada** 1 (sobreposicao de objeto entre LAB-GENERALIZACAO-RUIDO-CENTRAL e LAB-P007-LEI-PARABOLICA-R3): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (sobreposicao entre LAB-RAMSEY-PALEY-CLIQUE e LAB-SATO-TATE-VERTICAL-CLIQUES no mesmo grafo P_p): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (bacia de complexidade K ~ 0,43 pi^2 nao tem lab dono): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (migracao marcou "legado NAO declara objeto" em labs cujo legado declara): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (encerrar LAB-LANGLANDS-GEOMETRIC-BRIDGE sem objeto proprio apos o reescopo de 26/jul): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 6 (encerrar LAB-SURVEY-3-FACES-CRT entrega concluida e nao e frente de pesquisa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 7 (encerrar LAB-CAMINHO-B com desfecho refutada): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 8 (encerrar LAB-ECDLP-ORBIT-INVESTIGATION com desfecho refutada): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 9 (encerrar LAB-RELACAO-PRIMO-QUADRADO-AVANCADO com desfecho resolvida): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 10 (campo tipo de uma proposta sobrescreve o tipo do bloco em propor.js): encaminhar por 'node research/ferramentas/oportunidades.js criar'
