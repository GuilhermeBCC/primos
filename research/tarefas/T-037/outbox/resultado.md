---
id: research.tarefas.t-037.resultado
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
ator: agente-1
tarefa: T-037
lote: sato-s1-provas
prefixo: STV
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# T-037 — resultado do ato 1 (preparar), lote s1-provas da linhagem STV

## 1. O que foi feito

Ato 1 de 2. Rodei `preparar-linhagem.js --destino` uma vez e transcrevi para a fase
`preparada` os **4** documentos `migrar=sim` do lote, com prefixo **STV**. O ato 2
(`aplicar`) **não** foi executado — é do `revisor-integrador`.

Os 8 critérios de aceitação conferem, 4 de 4. A conferência completa, com números, está em
`outbox/auditoria-fidelidade-stv-s1.md`; abaixo só o que muda decisão.

| critério | resultado |
|---|---|
| 1. 4 preparados, IDs exatamente os pré-medidos | confere — nenhum renumerado |
| 2. verbatim `dest.endsWith(orig)` contra as cópias congeladas | 4/4 |
| 3. digest sha256 da origem registrado e conferido | 4/4, e as cópias congeladas batem com a origem viva |
| 4. declarações transcritas 2, 3, 2, 2 | confere — nenhuma perdida, nenhuma promovida |
| 5. nenhum campo epistemológico atribuído | confere — zero ocorrências no front matter dos 4 |
| 6. nada fora da `outbox/`, nada em `obsidian/`, 86 `talvez` intocados | confere, com um resíduo previsto (§3) |
| 7. auditoria com destino canônico declarado | `outbox/auditoria-fidelidade-stv-s1.md` |
| 8. este documento | — |

## 2. O que esta entrega **não** afirma

Ela transcreve. Não classifica, não promove, não valida.

- **R-13 foi conferida arquivo a arquivo, e nenhuma das 4 provas depende da identidade
  retratada.** Varri por termo exato `c5(Gamma)`, `O256`, `O11`, `14712`, `43560` — e também
  as formas Unicode reais de `RETRACTIONS.md` (`c₅(Γ)`, `O₂₅₆`, `O₁₁`) e os objetos
  semânticos da retratação (`0_rep0x0_sz1`, `T[0]`). **Zero ocorrências em todos.** A única
  adjacência é `prova_composicao_j_2u_v1.md`, **linha 132**: *"o proximo gargalo da rota
  `c_5/T_5 -> c_6/W_3` volta a ser"*, na seção `## Papel na frente`. É menção de rota como
  gargalo futuro, **não** dependência da fórmula retratada. Conferi essa linha, como o bundle
  pediu, e ela confere com o que a montagem apontou;
- **os 86 `migrar=talvez` aguardam decisão do dono** e ficaram fora por isso, não por
  esquecimento. Medi a divisão de população eu mesmo: **78 `cientifico` e 8 `morto`**. Não
  resolvi nada sobre eles;
- **o portão de precedência já achou `C-075` confirmado (24/mai) cobrindo a linha** — fórmula
  fechada de `c5(P_p)` via Frobenius de Legendre, `T5 = Σ χ(x)·a_x²`, 147/147 primos. As 4
  provas são a camada formal da mesma linha, então **esta transcrição não afirma novidade** e
  não re-demonstra `C-075`. Nada aqui se apoia em `C-097`, que tem parecer bloqueante aberto;
- os originais declaram `R3` e `Proposicao demonstrada`. Isso entrou como **declaração do
  original**, entre aspas. Não é validação canônica, e a fase `preparada` não a converte em
  claim. Nenhum `R3` foi promovido.

## 3. Resíduo previsto: `OP-070` reproduzida (allowlist × `.log.md`)

A allowlist do bundle enumera 7 caminhos; a execução produziu **9** arquivos na `outbox/`.
Os 2 a mais são a mesma coisa que `OP-070` já registra: `preparar-linhagem.js` emite, por
documento preparado, um histórico `.log.md` que a allowlist não prevê e que o ponto de
enforcement nega. Remedido aqui:

    validate-outbox --path linhagens/stv/STV-prova-composicao-j-2u-v1.md
    -> { "path": ".../outbox/linhagens/stv/STV-prova-composicao-j-2u-v1.md" }

    validate-outbox --path linhagens/stv/STV-prova-composicao-j-2u-v1.log.md
    -> [OUTBOX_DENIED] Saida nao autorizada: linhagens/stv/STV-prova-composicao-j-2u-v1.log.md

São 4 `.log.md` negados, um por documento. **Não abri oportunidade nova**: `OP-070` está
aberta, roteada a este papel, e descreve exatamente isto. O que acrescento é frequência —
`T-035` (gea), `T-036` e agora `T-037` (stv): **terceira linhagem consecutiva**, e o critério
de morte de `OP-070` prevê o conjunto emitido como função determinística da lista de
trabalho, o que estas três execuções sustentam (2 arquivos por documento `migrar=sim`, sem
terceiro).

Fora esses 4, **nenhuma escrita fora da `outbox/`** e **zero arquivos tocados em
`obsidian/`**.

## 4. `OP-074` — o eixo apareceu aqui, e desta vez a varredura sobreviveu

`OP-074` mede que o portão de precedência declara `RETRACTIONS` varrida e negativa a partir
de uma lista de termos escolhida à mão, e que o resultado negativo pode ser propriedade da
lista. O eixo apareceu neste bundle **em duas formas**, e conferi as duas:

1. **grafia** — a lista da montagem é ASCII (`c5(Gamma)`, `O256`, `O11`) e `RETRACTIONS.md`
   escreve Unicode (`c₅(Γ)`, `O₂₅₆`, `O₁₁`). Contra `RETRACTIONS.md`, esses três termos
   casariam **zero**; só `14712` e `43560` são comuns às duas grafias;
2. **símbolo da conclusão** — o que `OP-074` pede explicitamente. Os símbolos das conclusões
   dos 4 documentos são `J(p) = 2u`, `S_253 = T5`, `S_255 = T5`, `S_475 = T5(p)` e `N_D`.
   Varri todos contra `RETRACTIONS.md` (13 retratações), mais `T_5`/`T₅`, `discriminante`,
   `Legendre`, `cross-ratio`, `paridade`, `monomio`, `clique`, `sato`: **zero ocorrências em
   todos**. Nenhuma colisão de notação a registrar, diferente do caso `C_k` de `T-036`.

**A conclusão negativa se sustenta**, então, por medição própria e não por herança da lista
da montagem. **Não abri oportunidade nova**: `OP-074` já está aberta e roteada a este papel;
o que esta rodada acrescenta é um caso em que a regra proposta por ela **teria mudado a
lista** (a grafia ASCII/Unicode não estava prevista nem no enunciado de `OP-074`, que fala de
símbolo da conclusão) — informação útil ao critério de morte dela, que falha se nenhuma lista
existente mudasse.

## 5. `OP-071` — 4 casos novos, todos do tipo estreito

`OP-071` mede `criado_em` carimbado com a data da migração. **As 4 origens deste lote não têm
front matter** — abrem direto no `#` do título —, então os 4 preparados saíram com
`criado_em: 2026-08-15`, que é a data do ato de preparação, não a dos documentos. É
exatamente o caso que `OP-071` descreve, agora com 4 ocorrências a mais.

Nota útil ao **critério de morte** de `OP-071`, que pede rodar a ferramenta sobre origem
**com** front matter datado para decidir se o defeito é estreito ou largo: **este lote não
decide isso** — as 4 origens são todas sem front matter. O que posso acrescentar é que
nenhuma das 4 carrega data própria no corpo; a única data interna é uma referência de
rodada de precedência (`2026-07-18`) dentro de `prova_composicao_j_2u_v1.md`, que é citação,
não datação do documento. A datação original destes 4 é **genuinamente desconhecida**, o que
favorece as saídas (1) ou (2) de `OP-071` sobre a (3). Não decidi nada: a norma é de quem a
detém. **Não abri oportunidade nova.**

## 6. Critério de morte

Não disparou. A tarefa pré-registrou falha se o bundle do lote ultrapassasse 1.000.000 bytes
textuais na montagem; a montagem mediu 39 fontes e não estourou, e a execução não altera esse
número. A isenção de critério de morte da execução vale: transcrição verbatim não testa
hipótese. Nenhuma divergência de digest ou de corpo apareceu — se tivesse aparecido, a entrega
teria parado, e não teria virado parcial silencioso.

## 7. O que fica para o próximo ator

- **`revisor-integrador`**, ato 2: `preparar-linhagem.js aplicar --outbox
  research/tarefas/T-037/outbox --ator <ele>`, com reverificação de procedência contra o
  legado; mover `auditoria-fidelidade-stv-s1.md` para
  `research/migracao/auditorias/stv-s1-preparada-2026-08-15.md`; aplicar
  `propriedade-pendente.md` sobre `research/migracao/propriedade.md`;
- **dono**: decidir os 86 `talvez` (78 `cientifico`, 8 `morto`);
- **lotes irmãos T-038..T-041**: reusar o prefixo **STV**, não inventar outro. Os IDs saem do
  slug do basename quando este não casa `B-`/`N-`/`P-`/`exp-`, que foi o caso dos 4 daqui.

Não avancei a fase para `validada` nem para `migrada`, não classifiquei nada, não promovi
claim, e não escrevi fora da `outbox/`.
