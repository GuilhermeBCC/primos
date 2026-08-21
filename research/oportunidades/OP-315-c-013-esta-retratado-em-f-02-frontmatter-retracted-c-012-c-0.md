---
id: OP-315
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-087
papel_alvo: montador-contexto
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-315 — ENCERRADA COMO DUPLICATA DE OP-136 — C-013 esta retratado em F-02 e o REGISTRY:101 ainda o carrega como aviso, sem R-NN em RETRACTIONS.md

## Oportunidade

**Encerrada como duplicata de `OP-136`, que mede o mesmo com mais precisao e quatro dias antes
(2026-08-16).** Registrada aqui por engano de rito: o portao de precedencia da montagem de `T-087`
foi executado, o achado foi levantado, e a busca de duplicata que o acompanhava foi **escrita antes
de ser rodada**. Quando rodada — `grep -rl 'C-013' research/oportunidades/` — devolveu 20 arquivos,
entre eles `OP-136`, `OP-294`, `OP-053`, `OP-033` e `OP-156`, todos sobre este mesmo eixo.

O enunciado original: `legacy/brain/fronteiras/F-02_curvas_elipticas.md` declara C-013 retratado
(frontmatter `retracted: [C-012, C-013]`, corpo `:30`), `legacy/brain/REGISTRY.md:101` ainda o
carrega como `⚠️`, e a varredura por `RETRACTIONS.md` devolve 0 acertos.

`OP-136` ja diz isto, e diz melhor: mede **quatro** sitios de afirmacao contra **zero** registros,
inclui `REGISTRY:21` e `REGISTRY:22` — que esta medicao nao tinha visto — e separa o que aqui
estava fundido, a saber que `REGISTRY:101` afirma o **valor de uma medicao** e `F-02:30` afirma uma
**interpretacao**, e que uma pode ser falsa com a outra de pe.

## Por que vale

Como achado, nao vale: `OP-136` cobre. **O unico dado que esta medicao acrescenta e um quinto sitio
de afirmacao, em codigo**, que os quatro de `OP-136` nao alcancam porque `OP-136` varreu documentos:

```
grep -n "0\.894" legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp
  -> 288:    printf("  θ_EC (Σa_p/√p, ANTIGO):     0.894 (era soma ERRADA!)

");
```

Um programa do proprio legado imprime, em tempo de execucao, que o `0.894` veio de soma errada.
Fica registrado aqui para que `OP-136` possa incorpora-lo se quem a triar achar que muda a conta de
"quatro afirmacoes, zero registros" — a rigor sao cinco, e a quinta esta executavel.

## Custo estimado

Nulo. Nada a fazer alem de triar `OP-136`.

## Critério de morte

Nao se aplica a oportunidade encerrada. O criterio de morte que vale e o de `OP-136`:
*"se `grep -F 'C-013'` devolver linha em `RETRACTIONS.md` ou em `REGISTRY.md` §3, este achado morre"*.

## Busca de duplicata

Rodada — desta vez antes de afirmar:

```
grep -rl 'C-013' research/oportunidades/        -> 20 arquivos, entre eles OP-033, OP-053,
                                                   OP-136, OP-156, OP-294, OP-304
grep -rli 'RETRACTIONS' research/oportunidades/ -> 34 arquivos, entre eles OP-074, OP-093, OP-136
```

- **`OP-136`** — duplicata direta e superior. Encerra esta;
- **`OP-294`** — `REGISTRY.md:21-22` lista C-013 entre os retratados. Subconjunto de `OP-136`;
- **`OP-053`** — o resumo do REGISTRY atribui a retratacao a `R-10`, que nao a menciona;
- **`OP-074`**, **`OP-093`** — falha por **lista de termos** dentro de RETRACTIONS, nao por fonte.

## Decisão

Encerrada pelo proprio autor (`agente-1`, `montador-contexto`, rodada de 2026-08-20) no ato de
descobrir a duplicata, antes de a fila ser triada. Nao consumiu triagem.
