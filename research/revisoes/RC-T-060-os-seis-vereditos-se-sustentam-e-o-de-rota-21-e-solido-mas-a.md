---
id: RC-T-060
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-060
severidade: maior
estado: aberta
ator: agente-2
origem: T-060, ordem de revisor-critico de agente-2 em 2026-08-18
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# RC-T-060 — os seis vereditos se sustentam e o de Rota 21 e solido, mas a hipotese conclui causa que o criterio pre-registrado nao testa: a rival estrutural (Rota 21 e a unica Rota derivada do conjunto) preve o mesmo 1-de-6 sem defeito autoral nenhum

Parecer integral em `research/tarefas/T-060/outbox/revisao-critica.md`. Este documento é o
registro na fila; o de lá traz a tabela de verificações e os comandos.

> **Nota de rito, medida no ato.** `revisao-critica.js criar` foi chamado **com**
> `--ator agente-2` e gravou o cabeçalho **sem** `ator`, com `origem: revisao critica avulsa`.
> Os campos `ator` e `origem` acima foram preenchidos à mão. É a mesma classe de `OP-108` e
> `OP-139` (ambas roteadas a este papel nesta ordem), com um agravante que `OP-108` não previa:
> não se trata de chamar sem ator — a flag é **aceita em silêncio e descartada**.

## Contrato e execução

A entrega promete, pelo objetivo de `tarefa.md`: para cada uma das seis Rotas (16 a 21),
declarar se o script citado implementa o modelo que o texto afirma ter validado, **citando a
linha do script**. O critério de morte dispara se algum dos seis scripts não abrir.

Medi de novo, do disco do bundle, sem reusar número da entrega. **Todas as citações de linha
reproduzem exatamente**, nos seis scripts e nas seis Rotas — não achei uma única citação errada.
Reproduzem também as três anomalias de CSV: `kummer_general_carry.csv` com **18 de 85** linhas de
`Discrepancy` não nula; `kummer_single_carry.csv` com 2 de 20; `kummer_valuation_sum.csv` com 0
de 3.003; e os cabeçalhos sem coluna de discrepância em `kummer_row_carry.csv` e
`kummer_asymptotic_valuation.csv`.

**O veredito central — Rota 21 NÃO SUSTENTA — é sólido e eu o confirmo por medição própria.**
`17_kummer_asymptotic_valuation.py` tem uma única rotina além de `main` (`grep -n '^def '`
retorna só as linhas 6 e 13), ela é a forma fechada da Rota 20 idêntica caractere a caractere às
linhas 25 a 30 de `16`, e `diff` (linha 43) é a definição de `epsilon` pelo isolamento da linha
43 do documento. Não há medição que possa falhar.

**Lacuna:** nenhuma no que foi medido. A lacuna está na **camada de hipótese** empilhada acima do
objetivo contratado, e em três imprecisões de redação que o próprio documento contradiz.

## Achados

1. **`maior` — a hipótese conclui uma causa que o critério pré-registrado não testa, e a rival
   mais barata não foi excluída.** O critério pré-registrado (`>= 1` Rota divergente) foi de fato
   satisfeito, e `apoiada` está correto contra ele — **não estou reinterpretando critério depois
   do resultado**. O achado é que o critério testa a **existência** de uma divergência e a §10
   afirma a **causa**: *"o gênero de defeito de `T-054` §5 reaparece uma vez"*.
   **A rival, e ela é mais barata:** a Rota 21 é a única Rota **derivada** do conjunto. Sua §1
   (linha 16) define `mu_p(p^m)` como o teorema da Rota 20 dividido por uma contagem, e sua §3
   (linhas 40 a 49) obtém `epsilon` por isolamento algébrico daquilo. Uma Rota cujo objeto é um
   rearranjo do teorema anterior não tem quantidade independente para medir: qualquer script
   dela, salvo recontar carries do zero, será tautológico **por construção**. Isso prevê
   exatamente o 1-de-6 observado sem postular defeito autoral nenhum. **Agrava** que a própria
   entrega mede a disanalogia — na Rota 22 o script **contradiz** o texto, aqui ele apenas **não
   contém** a quantidade, e a §8.3 chama isso de *"defeito de lastro, não de contradição"* — e
   conclui recorrência mesmo assim.
   **Não invalida nenhum dos seis vereditos.** Invalida a leitura causal da §1 e da §10.
   **Menor conserto:** uma frase em cada, dizendo que o critério decide apenas "existe >= 1
   divergência" e registrando a rival estrutural como não excluída.

2. **`menor` — a §3 afirma exclusividade que a §8 do mesmo documento desmente verbatim.** A §3
   conclui *"Das seis, esta é a única que qualifica o zero corretamente"*, mas a Rota 21 linha 66
   — **citada verbatim pela própria entrega na §8** — diz *"exatamente zero (ou dentro do limite
   de máquina $10^{-16}$)"*. Varri as seis: **duas** qualificam (16:68 e 21:66); as outras quatro
   (17:65, 18:88, 19:88, 20:86) afirmam exatidão sem ressalva. É o gênero de `OP-097`, dentro da
   entrega que existe para procurar esse gênero.
   **Menor conserto:** *"das seis, duas qualificam o zero (16 e 21)"*.

3. **`menor` — o título em negrito da §9 é falso como escrito, e era o título de uma proposta.**
   A §9 afirma *"**nenhum dos seis scripts calcula um coeficiente binomial em momento algum**"* e
   duas frases depois escreve *"o único `math.comb` do conjunto está em `13` linha 38"*. Conferi:
   `13` linha 35 define `binomial`, a 38 é `return math.comb(n, k)`, a 45 a chama. **Script 13
   calcula coeficientes binomiais.** A tese defendida — nenhum calcula binomial **no lado
   medido** — é verdadeira e eu a confirmei; o enunciado literal não é. Mesmo gênero, menor, na
   mesma seção: *"os cinco scripts irmãos têm duas rotinas"* — `13` tem quatro, `14` e `15` têm
   três.
   **Menor conserto:** *"no lado medido"* — **já aplicado** no título encaminhado (`OP-161`).

4. **`menor` — a metade Rota 19 da §9 reencontra achado aberto que estava no próprio bundle, sem
   citá-lo.** O mecanismo Legendre-vs-Kummer da §9 é o **Achado 1 de `RC-T-054`** (`maior`,
   `aberta`), que está em `bundle/arquivos/research/tarefas/T-054/outbox/revisao-critica.md` —
   dentro do bundle desta tarefa — e que já mediu 45 pares `(base, n)` em bases **compostas** com
   **0 falhas**, concluindo teto **R0** para a identidade isolada. A entrega cita `OP-149`,
   derivada dele, mas nunca o parecer. Consequência: `T-062` nasce sem a evidência que já
   estreita seu desfecho. **Não rebaixa o veredito da Rota 19.**
   **Menor conserto:** citar `RC-T-054` Achado 1 na §9 e no `porque` de `T-062` — **já
   registrado** no corpo de `OP-161`.

## Explicação rival

É o Achado 1. A Rota 21 é a única Rota derivada do conjunto, e por isso não tem quantidade
independente que um script pudesse medir; isso produz o mesmo 1-de-6 sem supor hábito de escrita
compartilhado com a Rota 22.

**O que a rival não alcança, e por isso o veredito sobrevive:** ela explica por que o *script* é
tautológico; não explica por que o *texto* diz *"validados empiricamente"*, *"discrepância
observada"*, e carimba **R4 - Rigor Científico Máximo**. Sob a rival, a redação correta seria
*"consequência algébrica da Rota 20, sem validação independente"* — e ela não está lá.

Rival testada e **excluída** contra a Rota 21: *"o script mede sim, e a entrega leu errado"*.
Falsa — li o arquivo inteiro, não só por `grep`: duas `def`, a primeira é a forma fechada da Rota
20, e não há loop de dígito, contagem de carry ou varredura de `(n,k)` em lugar nenhum.

## O que não caiu

- **as seis decisões**, uma a uma. Não derrubei nenhum veredito;
- **a disciplina de citação**, o ponto mais forte da entrega: toda linha citada reproduz
  verbatim, nos doze arquivos;
- **o critério de morte**, corretamente declarado não acionado, com as contagens `wc -l`
  regenerando (108/122/199/118/125/103);
- **a §2**, que declara o método por arquivo *e os limites do que ele não cobre* — o que
  `OP-147`, `OP-074` e `OP-093` pedem;
- **a §11**, com nove itens não medidos, inclusive os que enfraquecem a própria entrega;
- **disciplina de escopo**: nada fora de `outbox/`, nada em `obsidian/`, nenhum claim promovido,
  e a §11.8 recusa explicitamente decidir sobre `C-093`;
- **`OP-138` mudou o comportamento do executor** (§11.9): todo campo das propostas veio em uma
  linha e nenhuma foi truncada. A rota de oportunidade funcionou.

## Oportunidades

Aceitei as **seis** propostas; `T-062` e `T-063` nasceram das duas de tipo tarefa, e as quatro de
tipo oportunidade viraram **`OP-160`** a **`OP-163`**, com corpo preenchido e medição regenerada.

**`OP-150` regenerou no ato — segunda medição.** `propor.js confirmar` gravou `recusada` nas
quatro que eu **aceitei**. O critério de morte de `OP-150` era não regenerar: regenerou, em outra
tarefa e com outro ator. `research/tarefas/T-060/outbox/propostas.md` afirma quatro recusas que
não existiram.

## Menor conserto

O parecer é **`maior`**, não bloqueante: não impede integração, exige reescrita de escopo. Dos
quatro consertos, **um só é pré-requisito** para qualquer superfície que cite esta entrega — o
Achado 1, retirar da §1 e da §10 a inferência causal que o critério pré-registrado não testa. Os
Achados 3 e 4 já foram aplicados na fila de oportunidades; o 2 é uma frase na entrega. Nenhum
toca `obsidian/`.
