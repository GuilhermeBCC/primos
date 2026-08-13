---
id: EXT-ZETA23
tipo_documento: evidencia.fonte_primaria
estado_documental: ativo
autoria: Guilherme Farias Lima
fonte_autoria: CLAUDE (modelo da Anthropic), com Jarred Sumner como co-autor humano declarado
fonte_titulo: "More than two thirds of the zeros of the Riemann zeta function lie on the critical line"
fonte_data: 2026-08-10
fonte_divulgacao: 2026-08-11
fonte_url: https://www-cdn.anthropic.com/564f962e60643842f5fcb4a17c9dbc8f608f1c37.pdf
fonte_anuncio: https://www.anthropic.com/research/riemann-zeta
fonte_formalizacao: https://github.com/anthropics/zeta-23-lean
estado_publicacao: preprint_pronto
entidades_vizinhas:
  - C-042
  - C-108
  - C-109
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# EXT-ZETA23 — dois terços dos zeros de ζ na linha crítica (Anthropic, ago/2026)

> [!aviso] **ESTE RESULTADO NÃO É DESTE PROJETO E NÃO PERTENCE A GUILHERME FARIAS LIMA.**
> O campo `autoria` identifica quem escreveu **este registro**, não quem provou o teorema. A
> autoria do resultado é da fonte, declarada em `fonte_autoria`. Nada aqui é claim deste
> projeto, não recebe `C-ID`, não entra no `REGISTRY` e não pode ser citado como evidência
> própria. Registro externo existe para que o projeto saiba contra o que está trabalhando.

## Por que está registrado

Move a fronteira do estado da arte num assunto adjacente a **F-01** e **F-04**, e a mesma
técnica alcança **L-funções de Dirichlet primitivas**, que é onde `C-109` faz a sua afirmação
sobre `RH ∧ GRH(mod q)`. Registro sem avaliação de impacto: a avaliação é `OP-022`.

## O que o resultado afirma

Seja `N(T,2T)` o número de zeros `ρ = β + iγ` de ζ com `T < γ ≤ 2T` contados com
multiplicidade, e `N₀*(T,2T)` o número de tais zeros **distintos** com `β = 1/2`.

**Teorema A (incondicional).**

```
liminf_{T→∞}  N₀*(T,2T) / N(T,2T)  ≥  2/3
```

- **Teorema B** — ao menos `(2/3 − o(1))·N` dos zeros são **simples e** na linha crítica;
- **Teorema C** — ao menos `(5/6 − o(1))·N` dos zeros são **distintos**;
- **Teorema D** — com a família de teste otimizada, as três constantes ficam
  `0,6725 · 0,6725 · 0,83625…` (recupera o núcleo de Montgomery–Taylor);
- **Teorema E** — os mesmos resultados para uma L-função de Dirichlet primitiva fixa.

## O que foi superado

| grandeza | recorde anterior | autores | agora |
|---|---|---|---|
| proporção na linha crítica | `κ > 5/12 = 0,4166…` (2020) | Pratt, Robles, Zaharescu, Zeindler | `2/3` |
| zeros distintos | `0,6603` (2015) | Wu | `5/6` |

A linhagem anterior inteira usava o **método de Levinson**: Selberg (1942) → Levinson `1/3`
(1974) → Conrey `> 2/5` (1989) → Bui–Conrey–Young, Feng, PRZZ. Parada desde 2020.

## O método, e por que não é mais do mesmo

Não usa Levinson. Torna **incondicional** o argumento de correlação de pares de Montgomery
(1973). A RH entrava ali por um motivo único: ler o lado dos zeros como soma positiva sobre
ordenadas reais. Esse passo é substituído por álgebra linear sobre uma **compressão finita da
forma hermitiana de Weil**:

- **lei da inércia de Sylvester** — cada par fora da linha `{ρ, 1−ρ̄}` contribui um bloco de
  assinatura `(1,1)`; cada ponto distinto na linha contribui um bloco `rank-1` não-negativo;
- **desigualdade rank–traço** para matrizes hermitianas, provada via desigualdade do traço de
  von Neumann — o análogo matricial dos passos de integralidade `m² ≥ 2m − 1` e `m² ≥ 3m − 2`.

Insumos analíticos: Baluyot–Goldston–Suriajaya–Turnage-Butterbaugh (`BGSTB24`) e
Goldston–Suriajaya (`GS25`, `GS26`) — que isolaram exatamente este obstáculo e perguntaram em
letra de forma *o que seguiria se a RH pudesse ser removida da prova de Montgomery*. O paper
responde a essa pergunta. Não usa estimativa de densidade de zeros, região livre de zeros nem
mollifier.

## O teto declarado — e é o que impede virar prova da RH

A Observação 1.1 do paper mede o limite da própria técnica: nenhum certificado desse tipo,
lendo apenas dados de largura de banda ≤ 1 e configuração por configuração, certifica mais de
**0,68185**. O `2/3` está a `0,016` do teto do próprio método.

Chegar a `0,70`, `0,80` e `0,90` exigiria correlação de pares em suportes de Fourier de
aproximadamente `1,04`, `1,26` e `1,70` — além do conhecido. **A lacuna restante é
estrutural, não de esforço.** A Anthropic declara não esperar que a técnica leve à prova da
RH.

## Estado de verificação — e o que falta

| eixo | estado |
|---|---|
| formalização | **Lean 4 `sorry`-free** dos Teoremas A–E; nenhum axioma além de `propext`, `Classical.choice`, `Quot.sound` |
| revisão interna | Levent Alpöge e Ralph Furman; assumem responsabilidade pela comunicação |
| revisão externa | Brian Conrey e Dan Goldston, em cima da hora |
| pareceres publicados | **nenhum** |
| peer review / periódico | **nenhum** até 2026-08-12 |

A formalização prova do zero a fórmula explícita de Weil, Riemann–von Mangoldt, estimativas
de Stirling para `Γ′/Γ`, Chebyshev–Mertens e a desigualdade de Hilbert generalizada de
Montgomery–Vaughan. O traço de von Neumann e as duas direções da lei de Sylvester não
existiam no Mathlib e foram contribuídos por essa formalização.

**Leitura no vocabulário deste projeto:** correção do argumento em rigor alto e verificável
por máquina; **originalidade e significância ainda não passaram por revisão independente
publicada**. São eixos distintos, e confundi-los aqui seria o erro que `research/taxonomia/`
existe para impedir.

## O processo de descoberta — Apêndice C

Registrado porque é metodologicamente relevante a esta arquitetura, não porque valide o
resultado.

- sessão conduzida por **Jarred Sumner**; uma sessão anterior tentou a RH direto e produziu
  106 candidatas, **todas** derrubadas em revisão adversarial;
- o modelo **recusou** a instrução de "acreditar mais", declarando que não reportaria a RH
  como resolvida sem prova que sobrevivesse à mesma revisão;
- **23 agentes concorrentes** em linhas deliberadamente distantes, cada um com três instruções
  fixas: escrever a cadeia de raciocínio, testar contra **objetos de controle onde o análogo
  da RH é falso** (Davenport–Heilbronn, Epstein, sistemas de Beurling com zero plantado), e
  **nomear o primeiro passo não justificado**;
- **revisores adversariais cegos entre si e cegos ao agente que reivindicou**, cada um com um
  **modo de falha atribuído** (localização, lado dos primos, álgebra linear, aproximações
  técnicas) em vez de "confira a prova";
- um agente independente reprovou o passo-chave **a partir do enunciado apenas**;
- o resultado chegou **de lado**: o agente `E2` investigava um limite superior para o índice
  de Pontryagin, achou-o vazio, e notou que o **dual** do mesmo cômputo não era;
- parada declarada após dez passagens: o modelo julgou que mais revisão interna não
  acrescentava informação e que o restante exigia um teórico dos números humano.

## Entidades vizinhas — o que o campo significa, e o que não significa

`entidades_vizinhas` declara os claims sobre cujo **terreno** este resultado incide, de modo
que quem trabalhe neles deva saber que ele existe. A projeção estampa isso como
`[VIZINHANÇA EXTERNA]`.

**Vizinhança não é apoio e não é contestação.** Nenhum claim deste projeto foi reforçado ou
enfraquecido por este resultado — ver `AUD-ZETA23` §3 e §8. O campo existe porque o oposto
também seria defeito: um claim cujo terreno tem trabalho externo publicado e cuja página não
diz isso.

| claim | por que é vizinho |
|---|---|
| `C-042` | reconstrução espectral via **fórmula explícita** (`formula_650_zeros.cpp`, primeira linha: *"FORMULA EXPLICITA com 650+ zeros"*) contra 100K zeros de Odlyzko. O §2 inteiro do paper é a fórmula explícita de Weil, e a formalização Lean a prova de primeiros princípios. Mesma ferramenta. |
| `C-108` | muro R-09, sobre $M_2$ de $L(E,s)$ — grau 2. A Observação 7.2(ii) do paper trata exatamente de grau 2 e declara o método **"a degree-one method"**, com $c=6/13<1/2$ para uma L de GL(2) individual, *"i.e. nothing, whatever the window"*. Mesmo terreno, obstruções **distintas**. |
| `C-109` | No-Go de Parseval, sobre $V_q$ e `GRH(mod q)`. O Teorema E opera em L-funções de Dirichlet primitivas. Mesmo terreno, e `AUD-ZETA23` §7 errata 4 explica por que os dois são **ortogonais**, não opostos. |

**`C-111` foi deliberadamente excluído.** Ele depende de bounds para
$\max_{\chi\neq\chi_0}\|\psi(x,\chi)\|$, e o paper não fornece bound de $\psi$ nenhum. A
adjacência ali é apenas temática — caracteres de Dirichlet —, e concluir vizinhança por
adjacência temática é o que o critério de morte de `OP-022` proibia.

## Relação com este projeto

Nenhum claim deste projeto cita `5/12` ou a proporção na linha crítica — conferido por busca
em `research/evidencias/`, `research/linhagens/` e `research/projecoes/index.md` em
2026-08-12; as ocorrências de `41.6` encontradas são de `C-073` (densidade squarefree de
trinômios) e não têm relação. A avaliação de impacto real é `OP-022`; o eixo de método é
`OP-023`.

## Referências

- paper (PDF): <https://www-cdn.anthropic.com/564f962e60643842f5fcb4a17c9dbc8f608f1c37.pdf>
- anúncio: <https://www.anthropic.com/research/riemann-zeta>
- formalização Lean 4: <https://github.com/anthropics/zeta-23-lean>
- cobertura: TechCrunch, 2026-08-11 —
  <https://techcrunch.com/2026/08/11/an-unreleased-anthropic-model-made-progress-on-one-of-maths-biggest-unsolved-problems/>
- MSC 2020 declarado pela fonte: 11M06, 11M26, 15A42
