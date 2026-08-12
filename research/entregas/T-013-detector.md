---
id: ENT-T-013
tipo_documento: estudo.relatorio
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-013
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-013 — o detector passa a declarar o regime do veredito

Entrega: **`research/evidencias/detector-tautologia-v2.js`**, sucessor de
`obsidian/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`.

## O que muda, e só isso

Nenhum veredito sai sem dizer em que regime foi produzido:

| regime | significado | decisivo? |
|---|---|:--:|
| `DIRETO` | o campo tem fórmula fechada declarada, avaliável em `p` composto. O teste roda **fora** do conjunto de primos | **sim** |
| `INTERPOLADO` | o campo só existe medido nos primos. O veredito vem de ajuste sobre primos | **não** |

Um campo `INTERPOLADO` com resíduo baixo sai como `suspeito_tautologico`, não
`tautologico`. Chamar as duas coisas pelo mesmo nome era o defeito.

## Medido no dataset real

`w3_invariants_34primes.json`, 34 primos, 5 campos:

```
regime      | campo | grau | residuo  | veredito
INTERPOLADO | u     |    2 | 9.40e-1  | conteudo_aritmetico_aparente
INTERPOLADO | T5    |    4 | 9.83e-1  | conteudo_aritmetico_aparente
INTERPOLADO | I1    |    2 | 1.00e+0  | conteudo_aritmetico_aparente
INTERPOLADO | I2    |    1 | 1.00e+0  | conteudo_aritmetico_aparente
INTERPOLADO | I3    |    4 | 1.00e+0  | conteudo_aritmetico_aparente

5 campo(s): 0 com veredito DECISIVO, 5 apenas INTERPOLADO.
```

**Zero vereditos decisivos sobre os dados que o projeto de fato usa.** O detector original
imprimiria `🟢 conteúdo aritmético real` nos cinco e `status_global: PASSOU` — que se lê como
liberação. Os mesmos números, com a mesma matemática, agora dizem: nada aqui foi testado
decisivamente.

Essa é a diferença que `OP-004` pedia. O gate não ficou mais rígido; ficou honesto sobre o
que ele não sabe.

## O teste direto funciona onde se aplica

Contra as três órbitas de ground truth da retratação c7, avaliadas em compostos da mesma
faixa:

```
DIRETO      | O_256 |    4 | 3.70e-13 | tautologico
DIRETO      | O_11  |    3 | 2.83e-14 | tautologico
DIRETO      | T[0]  |    5 | 6.91e-12 | tautologico
INTERPOLADO | ruido |    4 | 9.45e-1  | conteudo_aritmetico_aparente
```

As três identidades sobrevivem à avaliação em composto — é o que uma tautologia polinomial
faz. Um campo de ruído injetado como controle não é marcado.

## Duas decisões de desenho, e o motivo de cada uma

**A lista de fórmulas fechadas é declarada, não inferida.** Adivinhar que um campo tem
domínio estendido é exatamente o que `OP-004` proíbe: produziria teste em composto sobre
valores que não existem, e um gate que sempre falha é pior que nenhum gate. Estender o
domínio de `u` e `T₅` continua sendo decisão matemática, e não foi tomada aqui.

**Compostos de controle vêm da mesma faixa dos primos do dataset.** Testar a identidade longe
da faixa faria a extrapolação do ajuste responder por diferença de escala, não por quebra da
identidade — o teste passaria a medir outra coisa.

Acrescentei também um aviso de **capacidade**: menos de 3 pontos por coeficiente e o resíduo
baixo pode ser capacidade de ajuste em vez de identidade. Não estava na tarefa; apareceu ao
escrever o avaliador, e omiti-lo deixaria o mesmo tipo de falso conforto que a tarefa combate.

## Critério de aceitação, conferido

- ✅ nenhum campo sai com veredito sem declarar o regime;
- ✅ onde o teste direto se aplica, ele é **executado** — não declarado como aplicável e
  pulado;
- ✅ nada foi implementado para famílias sem domínio definido fora dos primos.

## Limite

O artefato vive na camada nova e **não** substitui o original em `obsidian/`. Trocar o
detector do lab é ato do dono. Enquanto os dois coexistirem, o do lab continua emitindo
`PASSOU` sobre os mesmos cinco campos — e esse é o argumento mais forte para trocá-lo.
