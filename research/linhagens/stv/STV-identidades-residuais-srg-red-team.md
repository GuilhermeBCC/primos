---
id: STV-identidades-residuais-srg-red-team
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/identidades_residuais_srg_red_team.md`
> - **digest da origem:** `a0d472cf18562ec8…`
> - **o original declara:** *"Status: Resultado experimental negativo."* · *"Nivel de Rigor: R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_identidades_residuais_srg.py, identidade_linear_tipos_residuais_paley.py

---
# Red Team: identidades residuais versus SRG geral

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo.

## Nivel de Rigor

R1.

## Hipotese Avaliada

As duas identidades lineares residuais extraidas de `T5_linear`,

- `L_00b7_03ff = 0`
- `L_00bb_00ff = 0`

poderiam ser consequencias gerais das equacoes de ordem 5 para grafos fortemente regulares, no sentido estrutural de Kovacikova.

## Predicao

Se as identidades fossem universais em SRG, entao deveriam zerar em SRGs classicos nao-Paley, nao apenas em grafos de Paley.

## Teste

- Arquivo: `validacoes/red_team_identidades_residuais_srg.py`
- Resultado: `resultados/red_team_identidades_residuais_srg.txt`
- Exemplos testados:
  - controles Paley: `Paley(13)`, `Paley(17)`
  - SRGs nao-Paley: `C5`, `Petersen`, `Rook(4,4)`, `Shrikhande`

O teste reutiliza diretamente os coeficientes por tipo extraidos em
`validacoes/identidade_linear_tipos_residuais_paley.py` e soma as combinacoes
lineares sobre contagens induzidas canonicas de 5 vertices.

## Resultado

Os controles Paley zeraram as duas identidades:

```txt
Paley(13): L_00b7_03ff=0, L_00bb_00ff=0
Paley(17): L_00b7_03ff=0, L_00bb_00ff=0
```

Mas SRGs nao-Paley deram contraexemplos:

```txt
Petersen:   L_00b7_03ff=105/32, L_00bb_00ff=15/16
Rook(4,4): L_00b7_03ff=-39/2,  L_00bb_00ff=-27
Shrikhande: L_00b7_03ff=9/2,   L_00bb_00ff=-3
```

## Conclusao

A forma forte foi refutada: as identidades residuais nao sao identidades
universais de SRG geral.

Isso nao contradiz Kovacikova. Pelo contrario, e compativel com a leitura de
que a ordem 5 em SRG geral tem graus de liberdade. As identidades observadas
em Paley parecem exigir uma especializacao aritmetica adicional, possivelmente
via caracteres quadraticos/ciclotomia, e nao apenas os parametros SRG.

## Red Team

- Contraexemplo simples: Petersen, Rook(4,4), Shrikhande.
- Risco de artefato: baixo para a refutacao, porque os mesmos coeficientes passam nos controles Paley e falham em SRGs padrao.
- Explicacao alternativa: as identidades podem ser combinacoes de equacoes de Kovacikova mais restricoes especificas de Paley.
- Conclusao: refutar universalidade SRG; manter a hipotese Paley como R1 promissora.

## Limitacoes

Este teste nao prova que as identidades sejam novas, nem prova que sejam
exclusivas de Paley. Ele apenas exclui a explicacao mais simples: "sao
equacoes gerais de SRG".

## Proximo Passo

Derivar simbolicamente a classe vertical `01ef` e, em paralelo, buscar uma
prova por soma de caracteres para os cancelamentos residuais Paley.
