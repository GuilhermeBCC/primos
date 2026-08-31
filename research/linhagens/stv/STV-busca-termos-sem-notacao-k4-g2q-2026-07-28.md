---
id: STV-busca-termos-sem-notacao-k4-g2q-2026-07-28
tipo_documento: avaliacao.auditoria
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md`
> - **digest da origem:** `6533f9daf2e3cbc0…`
> - **o original declara:** *"Status: Busca bibliografica parcial negativa."* · *"Nivel de Rigor: R1 bibliografico/documental."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Busca com termos sem notacao ambigua para `K_4` no subgrafo induzido nos quadrados

## Autor

Guilherme Farias Lima

## Status

Busca bibliografica parcial negativa.

## Nivel de Rigor

R1 bibliografico/documental.

## Objetivo

Evitar a colisao de notacao detectada em S1-231:

```txt
ABLMP: G_2(q) = subgrafo induzido nos quadrados nao nulos.
Outros autores: Γ(2,q) ou G_2(q) = grafo de Paley completo em F_q.
```

Por isso, a busca usou descricoes textuais do objeto:

```txt
4-cliques in the subgraph induced by nonzero squares
complete subgraphs in the square-induced Paley subgraph
cliques in the induced subgraph on quadratic residues
```

O alvo continua sendo uma formula fechada externa para:

```txt
K_4(G_2(q) induzido nos quadrados nao nulos),
```

equivalente localmente a:

```txt
K_5(P_q)=q/5 K_4(G_2(q)).
```

## Termos buscados

```txt
"4-cliques" "subgraph induced by nonzero squares"
"complete subgraphs" "subgraph induced by nonzero squares" Paley
"cliques" "induced subgraph on quadratic residues"
"quadratic residues" "4-cliques" "Paley"
```

## Fontes retornadas e classificacao

### MathOverflow: Paley-17 e residuos quadraticos

URL:

```txt
https://mathoverflow.net/questions/406189/group-graphs-and-ramsey-theory-sub-question-2?lq=1
```

Classificacao: exemplo/observacao de Ramsey-Paley, nao formula fechada.

Relevancia: menciona ausencia de trios de residuos quadraticos nao nulos com
diferencas quadraticas em `Z/17Z`, o que equivale a ausencia de `K_4(P_17)` na
formulacao ancorada em `0`. Nao fornece `K_4` no subgrafo induzido nos quadrados
para o caso geral.

### Emergent Mind: Paley Graphs

URL:

```txt
https://www.emergentmind.com/topics/paley-graphs
```

Classificacao: resumo secundario.

Relevancia: aponta formulas conhecidas para triangulos e `4`-cliques no grafo
de Paley completo `P(q)`, citando Dawsey et al. 2020. Isso e formula para
`K_4(P_q)`, nao para `K_4(G_2(q) induzido)`.

### ResearchGate: clique number of Paley graphs and generalized Paley graphs

URL:

```txt
https://www.researchgate.net/publication/390746246_On_the_clique_number_of_Paley_graphs_and_generalized_Paley_graphs
```

Classificacao: adjacencia de clique number, nao enumeracao fechada de `K_4`.

Relevancia: discute extensoes de cliques em Paley/generalized Paley por produtos
de caracteres e Weil. O objeto principal e `omega(P_q)`/clique number, nao o
numero exato de `4`-cliques no subgrafo induzido nos quadrados.

### Cambridge Core: anticoncentration in Ramsey graphs

URL:

```txt
https://www.cambridge.org/core/journals/forum-of-mathematics-pi/article/anticoncentration-in-ramsey-graphs-and-a-proof-of-the-erdosmckay-conjecture/7B656805DB270806C3B0C4C6FC273AB6
```

Classificacao: adjacencia moderna de Ramsey/Paley, nao formula de clique
induzido em residuos.

Relevancia: menciona Paley graphs como exemplos pseudoaleatorios/Ramsey, mas
nao fornece formula para `K_4(G_2(q) induzido)`.

## Resultado

Nao foi localizada nesta busca textual uma formula fechada externa para:

```txt
K_4(G_2(q) induzido nos quadrados nao nulos).
```

A busca retornou fontes sobre:

1. `K_4(P_q)` no grafo de Paley completo;
2. clique number `omega(P_q)`;
3. exemplos Ramsey-Paley pequenos;
4. propriedades pseudoaleatorias de Paley graphs.

Nenhuma delas resolveu o alvo `K_4` no subgrafo induzido nos quadrados no
sentido ABLMP.

## Conclusao permitida

```txt
No corpus web auditado ate esta sessao, nao foi encontrado precedente direto
para a formula fechada de K_4(G_2(q) induzido), equivalente a K_5(P_q).
```

## Conclusao proibida

```txt
Nao existe precedente historico para K_4(G_2(q)).
```

A busca e parcial. Ausencia de resultado em busca web nao prova ausencia global
na literatura.

## Red Team

**Risco de falso negativo:** alto-medio. A formula pode estar em PDF sem OCR,
em MathSciNet/Zentralblatt, em notacao ciclotomica, ou como momento
hipergeometrico finito sem usar a palavra clique.

**Risco de falso positivo:** alto se `K_4(P_q)` for confundido com
`K_4(G_2(q) induzido)`.

**Metrica mede o avanco real?** Parcial. A busca textual reduz ambiguidades de
notacao, mas nao substitui varredura formal de citacoes.

**Conclusao:** manter precedencia direta como nao encontrada no corpus auditado;
nao promover originalidade.

## Proximo passo

Duas rotas razoaveis:

1. Encerrar a etapa automatica de precedencia com uma nota consolidada:
   `sem precedente direto encontrado no corpus auditado`, listando limites.
2. Se houver acesso autorizado, fazer busca manual em MathSciNet/Zentralblatt
   por citacoes de ABLMP, Greene-Stanton e Dawsey-McCarthy.

Para a pesquisa automatica do lab, a proxima tarefa util e consolidar a
precedencia conservadora antes de reabrir `c_6/W_3`.
