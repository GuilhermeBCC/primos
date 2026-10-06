---
id: RC-T-089
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-089
ator: agente-3
severidade: menor
estado: aberta
origem: T-089 outbox/resultado.md
criado_em: 2026-10-05T22:32:51-03:00
atualizado_em: 2026-10-05T22:32:51-03:00
---

# RC-T-089 — minimo RAW interior reproduzido a 10^6 e a 10^9 e perfil CV(alpha) unimodal; a leitura da secao 6 de que CV RAW baixo inverte 'drift domina' cai diante da deriva pura mu*pi(X), que da theta 1.4158 com CV 0.115

## Contrato e execução

**Prometido** (`tarefa.md`): rodar `m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp` a 10^9 com a busca
em alpha alargada para `[-0.3, +1.5]` como unica alteracao (alem de `MAX_P` no ground truth) e
medir se o `theta` RAW para em minimo interior. Morte: os dois devolverem `1.100` e `1.200` ate
a terceira casa.

**Medido pela entrega:** `theta` RAW `1.3948` (fast) e `1.3950` (logdetrend) a 10^9, interiores;
critério de morte nao disparou.

**Lacuna: nenhuma no eixo do contrato.** Conferencia independente do revisor, toda no scratchpad
`agente-3-T-089/`, com o mesmo `g++ -O3 -march=native -std=c++17 ... -lm`:

1. **So a linha do indice mudou.** `node outbox/codigo/alargar.js <scratch>` regenerou as seis
   variantes; a saida e identica byte a byte a `tabelas/alargar_saida.txt` (`diff` vazio, sha256
   das fontes congeladas conferido pelo proprio script). `diff` fonte-congelada x `*_largo9.cpp`
   mostra **uma** linha por programa (`:273` fast, `:261` logdetrend), e `*_largo9` x `*_largo6`
   so a linha de `MAX_P`.
2. **A grade antiga esta contida na nova.** Lido nos fontes: a expressao do ponto
   (`a=-0.2+0.8*t/2999.0`, `alpha=-0.3+1.0*ti/3999.0`) nao foi tocada; so o intervalo do indice
   (`t` em `[-375,6373]` contem `[0,2999]`; `ti` em `[0,7199]` contem `[0,3999]`).
3. **10^6 reproduz.** As quatro variantes `{fast,log}_{orig6,largo6}` rodadas pelo revisor dao
   stdout identico ao entregue fora da linha `Tempo` (`diff <(grep -v Tempo ...)`): controle
   `1.1000`/`1.2000`, ground truth `Total: 78498`, RAW alargado `1.3486` e `1.3490`.
4. **10^9 reproduz.** `fast_largo9.exe` e `log_largo9.exe` rodados pelo revisor em background
   (parede `43m28s` e `43m07s` por `time`, quatro processos em paralelo) dao stdout identico ao
   entregue fora das linhas de tempo: `Total: 50847534`, `S2=6433402.87`, RAW `1.3948 (CV 0.2599)`
   e `1.3950 (CV 0.2587)`, DETRENDED/LINEAR/LOG/LOGFIT `0.8938/0.8934/0.5466/0.6284`.

## Achados

### A1 — `menor`: a §6 interpreta o que diz nao interpretar, e a interpretacao vai contra a medicao do revisor

A entrega escreve que CV RAW menor que o detrended *"inverte a leitura 'RAW: drift domina'"*.
A explicacao rival abaixo, medida, mostra o contrario: uma deriva deterministica pura
`mu*pi(X)` da CV ainda **menor** (`0.1152` a 10^9, `0.0414` a 10^6), entao CV baixo e a assinatura
esperada de drift dominante, nao uma inversao dela. A conclusao da tarefa (minimo interior; os
historicos eram teto) nao depende da §6.
**Menor conserto:** trocar a frase por "CV RAW baixo e compativel com drift deterministico
dominante (deriva pura mu*pi(X) medida em RC-T-089: CV 0.115 a 10^9)".

### A2 — `menor`: a leitura "nao e constante" (1.349 -> 1.395) confunde escala com numero de janelas

A 10^6 o minimizador usa `vv=4` janelas com dado; a 10^9, `vv=7` (terceira coluna do perfil
impresso pelo revisor, abaixo). A variacao `1.349 -> 1.395` mistura a mudanca de X com a
mudanca do conjunto de janelas, e alem disso e reproduzida pela deriva pura
(`1.3908 -> 1.4158`). A frase da §6 e cautela e nao conclusao, entao nao bloqueia; mas
"move-se com X" nao esta isolado do numero de janelas.
**Menor conserto:** acrescentar "com `vv` 4 -> 7 janelas" a frase.

### A3 — `menor`: precedente `OP-198` ausente do bundle e da lista de exclusoes (pergunta 10)

`OP-198` (aceita, origem `T-049`) ja enunciava a mesma hipotese com o mesmo criterio
(*"reexecutar `find_theta(0)` com alpha em [-0.3, 1.5]"*; lido em
`research/oportunidades/OP-198-*.md`). Ela nao esta em `bundle/prova-contexto.md` nem na tabela
de exclusoes (`grep -n "OP-198" bundle/prova-contexto.md` nao acha nada; a exclusao em bloco
nomeia `OP-318`, que foi recusada como duplicata de `OP-198`). A entrega nao reivindica
ineditismo, entao a conclusao sobrevive; o efeito e que o resultado nao diz que responde o
criterio de `OP-198`. Alem disso `OP-198` afirma que o `1.10` de `m2_ec_fast` era *"interior a
grade"*, o que T-089 e T-087 mostram ser falso (`0.6000` e o ultimo ponto de `t<3000`).
**Menor conserto:** citar `OP-198` no resultado como pergunta respondida.

### A4 — `menor`, cosmetico: tabela §4, linha logdetrend 10^6, coluna alpha* traz `1.3490 − 0.5`

O valor e `0.8490` (o programa imprime theta, nao alpha). Nao muda nada.

## Explicação rival

**Deriva pura.** A 10^9 a soma tem `Drift mu = 0.12652340` por primo e `S2 = 6433402.87`, contra
ruido esperado `√π = 7130.7` (linha `Drift total` do stdout de `fast_largo9.out`). Todos os
numeros deste parecer foram reimpressos do disco por `grep -H "RAW:\|RAW (nenhum)\|DETRENDED:\|Drift μ\|Total:" *.out`,
`node analisar.js perfil_fast_largo6.err perfil_log_largo6.err perfil9.txt` e `node contas.js`
(diferencas, `sqrt(6)=2.4495`, distancia ao extremo novo `dist 0.6053` na saida de `contas.js`) no scratchpad do revisor. A explicacao mais barata e
que o `theta` RAW seja so o expoente efetivo de `(mu*pi(X))^2` nas janelas. Medido: variante
`deriva_fast_largo{6,9}.cpp` com uma unica troca no ramo detrended de `find_best`
(`double v=det?s.s2d*s.s2d:...` -> `double v=det?(mu*(double)s.pi_x)*(mu*(double)s.pi_x):...`,
gerada por `deriva.js` no scratchpad, que exige uma ocorrencia). Resultado na linha
`DETRENDED:` dessa variante:

| escala | theta RAW (dado) | theta deriva pura `mu*pi(X)` | CV RAW | CV deriva |
|---|---|---|---|---|
| 10^6 | `1.3486` | `1.3908` | `0.1689` | `0.0414` |
| 10^9 | `1.3948` | `1.4158` | `0.2599` | `0.1152` |

A deriva pura explica a maior parte do valor (diferenca `0.042` a 10^6 e `0.021` a 10^9) e o
seu crescimento com X, o que e o esperado de `pi(X)^2 ~ X^2/ln^2 X`, cujo expoente local sobe
lentamente para 2 (alpha para 1, theta para 1.5) [leitura, nao medido alem destas duas
escalas]. **Ela nao derruba o contrato** — a tarefa mede so se o minimo e interior —, mas
derruba a leitura da §6 (A1) e reforca a ressalva da propria entrega de que `1.395` nao e
expoente com significado aritmetico.

**Mínimo interior estrutural.** Com `vv` janelas, quando uma janela domina a media o CV
populacional tende a `sqrt(vv-1)` nas duas pontas (`2.449` para `vv=7`) [leitura do codigo;
conta]. O perfil medido chega a `2.278` e `2.363` nos extremos da grade nova. Logo qualquer
grade larga o bastante acha um minimo interior: "interior" responde a pergunta da tarefa (o
historico era teto) e nao diz mais nada sobre a grandeza. A entrega nao afirma mais (§8.3).

## O que não caiu

- As duas reproducoes, a 10^6 e a 10^9, bit-identicas ao entregue fora das linhas de tempo.
- **Forma da curva perto do minimo**, medida pelo revisor com a variante
  `perfil_fast_largo{6,9}.cpp` (um `fprintf(stderr)` de `alpha cv vv` logo apos o calculo do
  CV, gerada por `perfil.js`; a linha RAW sai identica a da variante sem instrumento) e
  analisada por `analisar.js`:
  - 10^9 fast: 6749 pontos, **um unico minimo local estrito** e **uma unica troca de sinal** da
    derivada discreta; argmin `alpha=0.894765` (theta `1.3948`, CV `0.259861`); CV `0.2835` a
    `-0.01`, `0.2844` a `+0.01`, `0.5868`/`0.6434` a `-/+0.05`, `1.1365` a `+0.1`; CV `1.6210`
    no teto antigo `alpha=0.6` e `2.3629` no extremo novo `1.50003`. A bacia e suave e simetrica
    em escala de `0.01`; a distancia ao extremo novo e `1.50003 - 0.894765 = 0.605`.
  - 10^6 fast e logdetrend: um minimo local estrito cada, argmin `0.848616` e `0.849037`.
  - O perfil logdetrend a 10^9 nao foi medido; ele reproduz o argmin e o CV do fast a `2e-4`
    e `1.2e-3`, o que nao substitui o perfil.
- Controle de nao-perturbacao: os quatro minimos detrended/LINEAR/LOG/LOGFIT identicos a T-087.
- Critério de morte: nao disparou (`1.3948`/`1.3950` contra `1.100`/`1.200`).
- Rigor R2 declarado e proporcional: uma realizacao deterministica por escala e programa.

## Oportunidades

- A proposta 1 do executor foi aceita (`propor.js confirmar --aceitar 1`) e criada por
  `oportunidades.js criar` neste mesmo ato do revisor, com `OP-198` citada como precedente.
