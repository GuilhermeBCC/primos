---
id: RC-T-054
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-054
severidade: maior
estado: aberta
ator: agente-3
origem: T-054, ordem de revisor-critico de agente-3 em 2026-08-17
criado_em: 2026-08-17
atualizado_em: 2026-08-17
---

# RC-T-054 — o cross-check Legendre x carries de Kummer nao e independente: a identidade vale em base composta (45/45 testes), entao zero divergencias em 6 degraus e tautologia, nao evidencia — e o texto proposto para o REGISTRY e a Rota 22 afirma 'dois mecanismos independentes'

Parecer integral em `research/tarefas/T-054/outbox/revisao-critica.md`. Este documento é o
registro na fila; o de lá traz as tabelas e os comandos.

## Contrato e execução

A entrega promete: regenerar a medição de `MED-C093`, decidir se o `3/2` da Rota 22 ou o
`2ln2` do item 7 de `C-093` é o valor correto, dizer se o item 7 sobreviveu como candidato a
originalidade, e redigir (sem aplicar) o texto da correção.

Medi tudo de novo, do disco, sem reusar número da entrega: recompilei `omega-central-binomial.c`
com `gcc -O2` e rodei em `n = 10⁸`, e **as 6 linhas do CSV saem idênticas, com o mesmo
`sha256 = aca7a05…52d1c`** publicado no §1.4; `rc = 0`; `sha256` do fonte confere
(`e42398…3938f`, 3.553 B). Reescrevi e rodei os dois scripts auxiliares do §9 e ambos
reproduzem as tabelas do §3 e do §4 em todos os dígitos publicados. Refiz cada `grep` da
entrega e do manifesto, arquivo por arquivo.

**Lacuna:** nenhuma no que foi medido. A lacuna está no que a entrega *afirma sobre a força*
da própria verificação, e no texto que ela propõe para a superfície canônica.

## Achados

1. **`maior` — "dois mecanismos independentes" não são independentes.** O caminho de Legendre
   (`(2s_b(n) − s_b(2n))/(b−1)`) e o de carries de Kummer são a **mesma identidade de base**:
   testei 45 pares `(base, n)` com bases **compostas** (4, 6, 8, 9, 10, 12, 15, 100, 1000) e
   houve **0 falhas**. No `.c` os dois ainda são computados no mesmo laço (linhas 70–78), sobre
   o mesmo `primes[]` do mesmo crivo. Logo `if (om != om2)` (linha 79) só dispara por bug de
   implementação — nunca por erro de modelo, de crivo ou de fronteira. "Zero divergências em 6
   degraus" é tautologia, não evidência, e chamá-la de "modelo nulo" (frase do manifesto §8,
   repetida pela entrega em §1.2) é erro de categoria. Agrava porque o texto proposto em §10.2,
   destinado ao `REGISTRY` e à Rota 22, diz *"verificada por dois mecanismos independentes"*.
   **Menor conserto:** trocar por *"dois caminhos de cálculo da mesma identidade de base —
   checagem de implementação, não de modelo"*, e mover o peso probatório para o ground truth de
   `π(n)`, que é real e está medido.
2. **`menor` — os dois modelos do `.c` não são a fórmula da Rota 22.** §1.5 afirma que são "a
   mesma fórmula da Rota 22 avaliada em `n` finito". A Rota 22 dá `+0,5·s` (modelo `3/2`) e
   `+(1−(2ln2−1))·s` (modelo `2ln2`), com `s = π(√2n)/π(n)`; o `.c` escreve `+s` nos dois.
   Instrumentei e medi: Δ = 0,0322 e 0,0417 em `n = 10³` (**28–37% da lacuna em disputa**),
   caindo a 1,1e−4 e 1,4e−4 em `n = 10⁸`. Refiz o argumento direcional do §1.5 com a fórmula
   literal: erro do `2ln2` continua caindo (0,0507 → 0,0062) e o do `3/2` continua crescendo
   (0,0536 → 0,1075). **A conclusão não muda.** **Menor conserto:** afirmar apenas que o termo
   de primos pequenos entra idêntico nos dois — que é o que o comentário do próprio `.c` diz, e
   é o que sustenta o discriminante.
3. **`menor` — declarou não medido o que o programa já media.** §11.5 e §13 listam `Ω_small` e a
   hipótese da região 1 como não medidos, e a proposta 5 da outbox chega a dizer que "o programa
   já tem a estrutura para separar `Omega_small`". Com 3 linhas na mesma fonte e o mesmo tempo
   de execução: `Ω_small = 1.928` contra `π(√2n) = 1.663` em `n = 10⁸` — a estimativa da região 1
   é **16% baixa** (43% em `n = 10³`). Efeito na razão: 4,6e−5, tão irrelevante quanto a entrega
   previu. **Menor conserto:** reportar o número medido em vez de listá-lo como não medido; a
   hipótese distributiva mais ampla continua aberta e continua valendo como oportunidade.
4. **`menor` — "documento superado" é inferência cronológica sem cronologia.** §8 escolhe a
   leitura de superação e declara não ter datas, mas a concessão não migra para o texto
   proposto: §10.1 escreve no `REGISTRY`, como fato, *"está superada pela §4.7 da Rota 24"*, e
   §10.2 se intitula "Nota de superação". A rival mais barata — **a Rota 22 sempre esteve errada
   e ninguém a jusante adotou o número dela** — explica os mesmos três sinais (índice, roadmap,
   script) sem afirmar ordem de escrita, e explica melhor o fato, medido pela própria entrega,
   de o script que a Rota 22 cita como sua validação já implementar `2ln2`. **Menor conserto:**
   "contradiz esta linha; o valor correto é o da §4.7 da Rota 24, medido" — ou aplicar a moldura
   de superação só por quem tem o histórico de git, única evidência que a decide.

## Explicação rival

A mais barata: **o limite não é nem `3/2` nem `2ln2`, e `0,392` é constante genuína** — o platô
lido como limite, que é exatamente o que `R-08` retratou (`disp_min = 0,3921`, idêntico até a
quarta casa).

**Excluída, e por medição exata, não por ajuste.** Instrumentando o programa medi a decomposição
exata `Ω = 1.928 + 2.260.425 + 5.317.482 = 7.579.835` em `n = 10⁸`, e duas identidades exatas em
**todos os seis degraus**: `Ω_big = π(2n) − π(n)`, e `Ω_mid = meia` (62 / 477 / 3761 / 30852 /
261056 / 2.260.425). A segunda **prova por medição o "se e somente se" da linha 55 da Rota 22**,
que a entrega endossa em §2 sem medir. Com ela a pergunta assintótica se reduz, sem modelo
nenhum, a `lim Σ_k [π(n/(k+½)) − π(n/(k+1))]/π(n)`, que pelo TNP vale `2ln2 − 1`. A constante
rival exigiria que o TNP falhasse.

Apliquei também o **gate de tautologia**, que a entrega não menciona. Perna 2: polinômios de
grau 1, 2 e 3 em `1/ln n` ajustados a `razao` deixam resíduo relativo de 1,2e−2 / 1,0e−3 /
6,8e−4 — sete ordens acima do gatilho de 1e−9, **o gate não dispara**. Perna 1: a identidade da
§3.1 continua valendo em base composta, o que a torna identidade sem conteúdo aritmético como
enunciado isolado (teto R0) — isto não rebaixa a entrega, cujo claim é a assintótica, e de
quebra **confirma por medição o §6.1**, que concluíra por atribuição documental que a identidade
do item 7 é Legendre conhecido e não candidata a originalidade.

## O que não caiu

- a medição **regenera byte a byte**, incluindo o `sha256` do CSV; `rc = 0`;
- **ground truth de `π(n)`** exato em 10⁶/10⁷/10⁸ — este sim testa o crivo;
- as **sete fontes** do §8, verbatim, arquivo e linha, conferidas uma a uma;
- **§5 exato**: as únicas ocorrências de `1.5` no script `18_kummer_central_valuation_sum.py`
  são `linewidth=1.5`; a linha 55 é `c1 = 2 - 2 * math.log(2)`. A §4 da Rota 22 realmente não é
  sustentada pelo script que ela nomeia;
- as **duas discordâncias contra o montador estão certas**, e reproduzi ambas: são **5**
  ocorrências de `3/2`/`1.5` na Rota 22 (18, 30, 64, 65, 73), não 3; e `Teorema demonstrado` é
  **21 e 21**, não 19 e 11, com `Teorema conhecido` em **0 e 0**;
- **§12 exato**: zero `uniforme`/`uniformidade`/`equidistrib` nas seis Rotas; 3 ocorrências de
  `independentes`, em 17:82, 18:71 e 20:61;
- **disciplina de escopo**: nada fora de `outbox/`, nenhum claim promovido, `C-093` continua 🟡;
- **§6.2 recusa concluir originalidade a partir de ausência de precedente dentro do bundle**, e
  recusa o argumento "parece fácil, logo é antigo". É por isso que este parecer não é bloqueante.

## Menor conserto

O parecer é `maior`, não bloqueante — não impede integração, exige reescrita de escopo. Para
fechá-lo bastam os quatro consertos acima, e **dois são pré-requisito para o texto do §10 tocar
qualquer superfície canônica**: o Achado 1 (retirar "dois mecanismos independentes" do texto
destinado ao `REGISTRY` e à Rota 22) e o Achado 4 (retirar a afirmação de superação, que não tem
cronologia que a sustente). Os Achados 2 e 3 são correções de texto na entrega e não tocam
`obsidian/`.
