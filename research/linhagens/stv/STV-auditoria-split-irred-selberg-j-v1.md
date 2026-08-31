---
id: STV-auditoria-split-irred-selberg-j-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_split_irred_selberg_j_v1.md`
> - **digest da origem:** `3d1aeb5de18d0f80…`
> - **nenhum rotulo de status ou rigor reconhecido** nas 80 primeiras linhas. Isto e sobre a varredura, nao sobre o original: ele pode declarar em prosa ou em forma nao prevista, e a leitura cabe a fase `migrada`.
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_split_irred_selberg_j.py

---
# Auditoria Independente - Passagem Split/Irredutivel da Selberg Quadratica

## Autor

Guilherme Farias Lima

## Alvo

O elo R2-beta de `teorias/prova_beta_split_selberg_j_v1.md`:

```txt
J_ordered = 2 Se_split = 2 Re(Se_full),
```

incluindo a correspondencia 2:1 entre pares ordenados de raizes distintas e
quadraticos split, e a imaginaridade pura da contribuicao irredutivel.

## Protocolo de independencia

O auditor `validacoes/auditoria_split_irred_selberg_j.py`:

1. nao importa nenhum modulo ou rotina anterior do lab;
2. classifica cada quadratico monico como split/raiz dupla/irredutivel por
   **busca bruta de raizes** em `F_p`, sem usar `chi(D)`;
3. deriva `mu(c)` da fatoracao explicita, nao da formula `mu = chi(D)`;
4. usa aritmetica gaussiana exata (tuplas de inteiros), sem tolerancia
   numerica.

## Checks executados por primo

| Check | Conteudo | Tipo |
| --- | --- | --- |
| A | Consistencia da classificacao por raizes vs `chi(D)`; contagens `p(p-1)/2`, `p`, `p(p-1)/2` | por polinomio |
| B | Cobertura exatamente 2:1 do locus split; nenhum nao-split atingido; igualdade termo ordenado vs termo polinomial; simetria do par trocado; diagonal nula | por par ordenado e por fibra |
| C | Cada termo irredutivel puramente imaginario, nao nulo, com `c(0),c(1) != 0` | por polinomio |
| D | Termos com `D=0` contribuem exatamente zero | por polinomio |
| E | `Se_split` real; `J_ordered = 2 Se_split`; `Se_irred` imaginaria pura; `Re(Se_full) = Se_split` | global |
| F | `Se_full = conj(Jrho^2)` (consistencia com a cadeia R3); troca `rho -> rho^-1` conjuga `Se_full` e fixa `Se_split` | global |
| G | `J_ordered = 2u` com `p=a^2+b^2`, `a` impar, `u=a^2-b^2`; paridade `Re(Jrho)` impar, `Im(Jrho)` par, `Re(Jrho) == -1 mod 4` | global |

## Resultado

`PASSOU` em 21/21 primos:

```txt
p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113,
    137, 149, 157, 173, 181, 193, 197
```

Zero falhas em todos os checks, em todos os primos. Saida completa em
`resultados/auditoria_split_irred_selberg_j.txt`.

## Decisao

O elo split/irredutivel e promovido a **R3** (prova formal em
`teorias/prova_split_irred_selberg_j_v1.md` + auditoria independente ponto a
ponto em multiplas escalas).

## Observacoes do red team

- O check F confirma que `Se_split` nao depende da escolha entre os dois
  caracteres quarticos, eliminando ambiguidade de convencao.
- O check G validou tambem a normalizacao `Re(Jrho) == -1 mod 4` em todos os
  21 primos; esse fato e classico, mas a citacao primaria conferida segue
  pendente (limitacao herdada de S1-44).
- Fora de `p == 1 mod 4` o enunciado nao se aplica: `4 | p-1` e condicao de
  existencia de `rho`, nao uma hipotese removivel.
