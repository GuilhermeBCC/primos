---
id: OP-382
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-086 / RC-T-086 achado 2
papel_alvo: diretor
criado_em: 2026-08-25
medido_em:
  - research/tarefas/T-086/bundle/arquivos/research/tarefas/T-083/outbox/enumeracao-mutantes.py@55a17bc41f74
atualizado_em: 2026-09-01
---

# OP-382 — o comparador de verificacao-kummer-estendida.py e igualdade exata sobre enumeracao exaustiva e nao tem piso de deteccao (menor taxa detectavel 5,044e-7), mas RES-T-064 7.2, RES-T-083 6.1 e RES-T-086 10.1 tratam poder contra erro raro como propriedade graduavel do instrumento quando a taxa medida e do mutante

## Oportunidade

O comparador de `verificacao-kummer-estendida.py` acusa um mutante **se e somente se** ele
diferir em pelo menos 1 par de 1.982.700 — é `if a != b: div += 1` sobre enumeração exaustiva de
um domínio fechado, sem amostragem, sem limiar e sem estatística. Sua **menor taxa detectável é
`1/1.982.700 = 5,044e-7`**, e não existe faixa de taxa em que ele fique cego. Logo "poder contra
erro raro" não é uma grandeza que ele possua em graus, e a taxa `0,006718` mede a raridade de
`E10`, não a sensibilidade do instrumento.

Três documentos da linha escrevem o contrário, e é sempre a mesma troca de sujeito:

- `RES-T-064` §7.2 — o poder do comparador está demonstrado contra erro grosseiro **e não contra
  erro raro**;
- `RES-T-083` §6.1 — a atenuação favorável que `RC-T-083` (achado 1, `maior`, aberta) já mediu
  como mais forte que a evidência;
- `RES-T-086` §10.1 — *"O poder de taxa baixa está medido em `p=7` e `p=11`"*.

## Por que vale

A limitação de `RES-T-064` §7.2 é o texto que as outras duas citam, e foi ela que gerou `T-083`
e depois `T-086` — duas tarefas, três rodadas de execução e dois pareceres, para exibir um alvo
de taxa baixa a um instrumento que já detectaria um alvo 13.320 vezes mais raro. O trabalho não
foi inútil: exibir `E10` afasta a hipótese de que a **implementação** do comparador tivesse um
ponto cego para perturbações pequenas, e `RES-T-086` §7 mediu algo genuinamente novo — um
comparador de **suporte** (`v > 0`) seria cego a `E10` em 100 % dos pares, enquanto o de
**valor** o pega inteiro. Esse é o eixo em que o instrumento tem poder graduável, e nenhum dos
três textos o nomeia.

O que se perde ao não fazer: `RES-T-064` §7.2 continua produzindo tarefas contra uma limitação
que não existe na forma escrita, `RC-T-083` continua aberta com uma rota (`T-086`) que fecha o
alvo mas não a grandeza, e a próxima tarefa desta linha herda a mesma troca de sujeito.

Relacionada a `OP-284` (aptidão de controle positivo julgada por duas propriedades, faltando a
taxa): a terceira propriedade que `OP-284` pede foi medida por `T-086`, e esta oportunidade diz
o que ela **não** significa.

## Custo estimado

Baixo, e é de texto. Nenhuma medição nova: os dois números que a reconciliação precisa já estão
medidos e reproduzidos por terceira via em `RC-T-086` — piso `5,044e-7` e gatilho `val >= 2p-2`
presente em 100 % das divergências (13.320 de 13.320 em `p=7`; 3.690 de 3.690 em `p=11`).

O que a torna cara se mal escopada: `RES-T-064` e `RES-T-083` são entregas fechadas com pareceres
próprios, e reescrever o texto delas não é edição livre — cabe a quem tem autoridade sobre
entrega integrada decidir se a reconciliação vira nota, errata ou tarefa. É por isso que isto
chega como `papel_alvo: diretor` e não como conserto dentro de `T-086`.

## Critério de morte

Falha se, lido o corpo dos três documentos, **algum dos três** já distinguir explicitamente a
raridade do mutante da sensibilidade do comparador — isto é, se algum deles já declarar que a
detecção é exata e exaustiva e que por isso não há taxa mínima; nesse caso o resultado é a citação
literal do trecho, em qual documento e em que linha, e a declaração de que a troca de sujeito é
leitura minha e não defeito do corpus.

Falha também se a medição do piso estiver errada: se existir mutante que o comparador **não**
acuse apesar de diferir do lado (A) em ≥ 1 par da faixa `n ∈ [201, 2000]`; nesse caso o resultado
é esse mutante, o par, e a declaração de que o comparador tem sim um piso a caracterizar.

## Busca de duplicata

Buscado na fila aberta, pelos dois eixos que a rota de `DESPERTAR.md` usa:

- por artefato — as oportunidades que citam `verificacao-kummer-estendida.py`,
  `enumeracao-mutantes.py`, `T-064`, `T-083` ou `T-086`;
- por conteúdo — `poder`, `erro raro`, `taxa`, `controle positivo`, `piso`.

Encontrado e **não** é duplicata:

- `OP-284` — *a aptidão de um controle positivo é medida por duas propriedades*: pede a terceira
  propriedade (a taxa). Esta oportunidade não pede a taxa; diz o que a taxa já medida não
  sustenta. São complementares, e `OP-284` deve continuar aberta pelo seu próprio motivo;
- `RC-T-083` achado 1 (`maior`, aberta) — mede que `RES-T-083` §6.1 sai mais forte que a
  evidência **porque o comparador não foi executado**. Causa diferente: lá o defeito é execução
  ausente, e `T-086` a supriu; aqui o defeito sobrevive à execução, porque é de sujeito e não de
  cobertura;
- `OP-164` — *controle positivo entra como prova de poder sem que ninguém meça se o mutante é
  degenerado*. É a vizinha mais próxima e vale dizer por que não é a mesma: `OP-164` mede o
  **mutante** pelo eixo "saídas distintas" e mostra que um alvo constante (`v=0` em 20.301 de
  20.301 pares, `p=2`) passava como prova de poder. Ela já corrige o lado do alvo — e `T-086`
  aplica a correção: `[3c]` reporta 4 saídas distintas e `degenerado: nao` nos dois primos.
  Esta oportunidade é o lado do **instrumento**: mesmo com o alvo não degenerado, a taxa dele
  não mede sensibilidade do comparador, porque não há sensibilidade a medir. `OP-164` conserta
  o que o controle prova; esta conserta a quem a taxa pertence;
- `OP-174` / `OP-179` — fonte ausente e caminho que não resolve. Outro assunto.

Comandos da busca: `grep -l -i "piso de deteccao|taxa minima detect|menor taxa detect"` sobre
`research/oportunidades/*.md` devolveu **zero** arquivos; `grep -l -i
"verificacao-kummer|enumeracao-mutantes|erro raro|controle positivo"` devolveu 22, todos lidos
pelo título e os cinco acima pelo corpo. Não foi encontrada oportunidade aberta que afirme a
ausência de piso de detecção.

## Decisão

**aceita, bloqueada.** Achado correto e a própria oportunidade nomeia por que não é conserto de
executor: `RES-T-064` e `RES-T-083` são entregas fechadas com pareceres próprios, e decidir se a
reconciliação vira nota, errata ou tarefa nova é "de quem tem autoridade sobre entrega
integrada" — por isso o `papel_alvo` já é `diretor`, não `agente-cientifico`. É decisão de outro
papel, explicitamente declarada como tal pela própria oportunidade, e não uma correção mecânica
que este lote de conserto de defeitos possa tomar por conta própria. Nada foi alterado em
`RES-T-064`, `RES-T-083` nem `RES-T-086`.

Achado colateral, registrado por honestidade: esta oportunidade nasceu (commit `21862189`,
2026-08-25) sem a seção `## Decisão` que o template exige — ela foi acrescentada agora, nesta
triagem, e não existia antes.
