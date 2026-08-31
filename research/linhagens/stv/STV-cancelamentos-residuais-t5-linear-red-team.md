---
id: STV-cancelamentos-residuais-t5-linear-red-team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/red_team/cancelamentos_residuais_t5_linear_red_team.md`
> - **digest da origem:** `3a5843e1e734aef6…`
> - **o original declara:** *"Status: Red team computacional: refutou a forma forte."* · *"Nivel de Rigor: R2."* · *"Status: `FALHOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `refutado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_cancelamentos_residuais_t5_linear.py

---
# Red Team - Cancelamentos Residuais de `T5_linear`

## Autor

Guilherme Farias Lima

## Status

Red team computacional: refutou a forma forte.

## Nivel de Rigor

R2.

## Hipotese Avaliada

Na classificacao das `31` classes de suporte da expansao de `T5_linear`, quatro classes ficaram residuais:

```txt
00b7
00bb
00ff
03ff
```

Os dados em primos pequenos sugeriam os cancelamentos:

```txt
00b7 + 03ff = 0
00bb + 00ff = 0
```

O risco era que isso fosse apenas artefato de ajuste em poucos primos.

## Teste

Em vez de testar em grafos de Paley, o red team avaliou as funcoes de classe em todos os `2^10` padroes de arestas possiveis de um grafo rotulado em 5 vertices.

Se o cancelamento vale em todos os padroes, ele e uma identidade da funcao booleana usada na expansao de `T5_linear`, anterior a qualquer soma aritmetica.

## Validacao Computacional

- Arquivo: `validacoes/red_team_cancelamentos_residuais_t5_linear.py`
- Resultado: `resultados/red_team_cancelamentos_residuais_t5_linear.txt`
- Entrada: todos os `2^10` padroes de arestas.
- Status: `FALHOU`

## Resultado

Os dois pares **nao** cancelam como funcoes booleanas em todos os padroes:

```txt
pair=(00b7,03ff): 960 falhas em 1024 padroes
pair=(00bb,00ff): 780 falhas em 1024 padroes
```

Logo, o cancelamento observado nos dados de Paley nao e uma identidade puramente booleana da expansao de `T5_linear`.

## Conclusao

O red team refuta a explicacao simples:

```txt
residuais cancelam por identidade booleana universal
```

Se o cancelamento persistir em grafos de Paley, ele deve depender da distribuicao aritmetica dos padroes de arestas em `P_p`, ou de uma simetria especifica dos residuos quadraticos, nao apenas da forma booleana de `w`.

Depois desse red team, a classificacao efetiva deve ser mantida como:

```txt
16 classes zero
10 classes polinomiais
1 classe vertical: 01ef
4 classes residuais com cancelamento numerico observado em Paley, mas ainda nao explicado
```

## Limite

Este teste nao refuta o cancelamento em Paley; ele refuta apenas que o cancelamento seja uma identidade booleana universal. O proximo teste deve medir diretamente os pares residuais em mais primos Paley, ou derivar a simetria aritmetica que forca a soma zero.
