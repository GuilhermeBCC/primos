---
id: OP-010
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: em_tarefa
origem: revisao adversarial do lote 3 de claims, 11/ago
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# OP-010 — C-043 cita como evidencia um script que refuta o proprio claim

## Oportunidade

O `C-043` afirma **`R_crivo = -0.034`** e está marcado `CONFIRMED`. A única evidência que
ele cita, `auditoria_r_crivo.cpp`, é uma auditoria que **conclui explicitamente que esse
número está errado**.

## Por que vale

Verificado por leitura direta de
`obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp`. O script:

1. toma os 10 pontos originais — todos negativos, de `-0.153` (x=10⁹) a `-0.048` (x=10¹⁸),
   subindo monotonicamente em direção a zero;
2. ajusta `R_crivo = L + a/ln(x)` e extrapola;
3. refaz o ajuste sem o outlier de 10⁹;
4. imprime, textualmente:

```
Limite x->inf: R_crivo -> %+.6f  <<< POSITIVO!
...
AMBOS contradizem 'R_crivo -> -0.034'
O relatório original tinha ERRO DE SINAL no limite!
```

Nenhuma das duas leituras salva o claim. Como **limite**, o ajuste dá valor positivo — o
oposto do sinal afirmado. Como **valor medido**, `-0.034` não corresponde a nenhum dos 10
pontos (o mais próximo é `-0.048`).

**Correção de 11/ago, ao reproduzir os ajustes:** a redação anterior desta seção dizia que
este era "o achado mais grave da migração" e que o script refutava o claim. **Refuta o
valor, e corrobora o sinal.** Refiz os dois ajustes fora do C++:

| ajuste | L (limite) | RMSE |
|---|---:|---:|
| 10 pontos | **+0,034148** | 0,0195 |
| 9 pontos (sem x=10⁹) | **−0,028887** | 0,00065 |

A conclusão impressa pela auditoria — *"AMBOS contradizem"* — **é falsa para o ajuste de 9
pontos**, que dá o mesmo sinal do claim e ~15% de diferença em magnitude. E o ajuste que
contradiz é o pior dos dois por 30× em RMSE, porque x=10⁹ é um outlier claro.

O que sobra, e continua grave: `|+0,034148| ≈ 0,034` com cinco casas de coincidência — o
número do claim é o limite do ajuste ruim, com o sinal invertido. Segue sendo defeito de
rastreabilidade, deixa de ser caso de retratação, e produz um defeito novo na própria
auditoria (`OP-015`).

O mecanismo provável, e ele importa para a correção: a auditoria foi feita, encontrou o erro
de sinal, e foi arquivada como evidência do claim **em vez de** disparar a correção. O
artefato que deveria ter corrigido o claim virou a citação que o sustenta.

## Custo estimado

A correção **não é de migração** — é decisão do dono sobre o registro canônico, com três
saídas:

1. **retratar** `C-043`, com a auditoria como artefato regenerável da retratação — ela já
   satisfaz o piso de retratação confirmada (script nomeado, comando, saída);
2. **corrigir o enunciado** para o que os dados sustentam: os valores medidos são negativos
   e crescentes, e o limite extrapolado é positivo — o que é uma afirmação diferente, e
   possivelmente mais interessante;
3. **contestar a auditoria**, se houver razão para crer que o ajuste linear em `1/ln(x)` é
   a forma errada de extrapolar. Nesse caso a contra-auditoria é que precisa de artefato.

A saída (1) é a mais barata e a que o piso de rigor já cobre. Nenhuma delas é ato de
migração, e por isso `C-043` ficou **fora** desta leva.

## Busca de duplicata

Buscado por `C-043`, `R_crivo` e `auditoria_r_crivo` em `research/`: aparece na auditoria do
lote 3 e nesta oportunidade. Nenhuma anterior. `OP-008` é o vizinho mais próximo — evidência
que não sustenta o número — mas lá o dado existia noutro script; aqui o script citado
**contradiz** o dado.

## Decisão

**Decidida em 11/ago pelo arquiteto, por delegação explícita do dono** ("decida da melhor
forma sobre as OP abertas").

**Não é retratação.** O sinal negativo sobrevive aos dados; retratar afirmaria que o
enunciado caiu, e ele não caiu — caiu o número. Ver `RC-C-043`, seção "O que não caiu".

Encaminhada para **`T-008`**, com duas entregas: reescrever o enunciado para o que os 10
pontos sustentam (rigor R2, exclusão do outlier declarada), e corrigir a conclusão da
auditoria. Bloqueio ativo: `RC-C-043`, severidade `bloqueante` — `C-043` não chega a
`migrada` enquanto o parecer estiver aberto.
