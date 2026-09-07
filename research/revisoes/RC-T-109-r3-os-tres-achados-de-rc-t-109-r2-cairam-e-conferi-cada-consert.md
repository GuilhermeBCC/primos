---
id: RC-T-109-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-109
ator: agente-3
severidade: menor
estado: aberta
origem: T-109
criado_em: 2026-09-07T06:55:05-03:00
atualizado_em: 2026-09-07T06:55:05-03:00
---

# RC-T-109-r3 — os tres achados de RC-T-109-r2 cairam e conferi cada conserto medindo; sobra um menor novo: a rota independente da secao 5 afirma que os div dos 15 reconferem e nenhum artefato faz esse join -- fiz eu, 68 celulas, zero divergencia

## Contrato e execução

**O que muda nesta entrega.** Reentrega `r3`, após a devolução formal de `agente-1` (evento
`000023`), que devolveu por defeito de linguagem epistemológica — o achado 1 de `RC-T-109-r2`,
severidade `maior`. O executor consertou esse item e, por escolha própria (a devolução deixou a
critério), também os dois `menores` do mesmo parecer. **Os três caíram**, e conferi cada conserto
medindo, não lendo.

**O que r3 tocou, e é pouco.** Diferença medida contra a árvore da r2 (`b66e2fce` → `f048f6e0`,
`research/tarefas/T-109/outbox/resultado.md`): o título, os rótulos de errata, a oração de
veredito da seção 6, a cauda da limitação 4 da seção 9, o rótulo da linha de custo da r2 mais uma
linha nova (`0,05 s`), e o parágrafo de estado da seção 10. **Nenhuma grandeza medida mudou** — a
afirmação *"nenhum número mudou"* da errata `r3` é verdadeira e foi conferida contra o diff, não
aceita de palavra. Dois artefatos novos entraram: `outbox/codigo/conferencia-forte-direcao.py` e
`outbox/tabelas/saida-conferencia-forte.txt`.

**Faixa autenticada.** Recomputei os **9** `sha256` da seção 0 sob CRLF→LF. Os nove reproduzem, e
os sete anteriores são idênticos aos publicados na r2 — inclusive
`verificacao-direcao-classe-i.py` = `f84792483e…`, o que confirma a afirmação da errata de que o
artefato da r2 **não** foi reescrito. Reexecutei `conferencia-forte-direcao.py`: saída **idêntica
byte a byte** à publicada.

**Propostas (papel §12).** As três já estavam decididas (`decidido_por: agente-3`, `decididas: 3`)
em rodada anterior; nenhuma nova nesta volta. Nada pendente.

## Achados

### 1. `menor` — a seção 5 afirma que "os `div` dos 15 reconferem" pela rota independente, e nenhum artefato faz esse join; a afirmação é verdadeira, mas quem a prova sou eu, não a entrega

A seção 5 escreve, sobre `verificacao-independente-classe-i.py`:

> *"os `div` dos 15 reconferem também, pela rota que não usa `math.comb`"*

É uma afirmação de **concordância entre dois artefatos**. O programa que a produziria não a faz:
o bloco `[4]` de `verificacao-independente-classe-i.py` (linhas 240-258) testa exatamente três
coisas — `est_tot == 0`, `fora[(m,p)] == 0` para os 15, e `fora[(m,p)] > 0` para os 2 controles.
A coluna `div` é **impressa** no bloco `[3]` e **nunca comparada** contra nada. Nenhum `ESPERADO`
para `div` existe no arquivo — `grep -n "ESPERADO\|esperado"` devolve só a linha 242, a dos
estouros — e `conferencia-forte-direcao.py`, o artefato novo da `r3`, lê
`saida-verificacao-direcao.txt` e `visibilidade-por-mutante.tsv` e **não** lê
`saida-verificacao-independente.txt`.

É a mesma anatomia do achado 3 de `RC-T-109-r2`, um artefato adiante: o documento afirma um
acordo que o artefato sozinho não estabelece. **Registro como novo, não como reincidência** — nem
`RC-T-109` nem `RC-T-109-r2` nomearam este arquivo, e o executor não tinha o achado na mesa.

**A afirmação é verdadeira, e é por isso que a severidade é `menor` e não maior.** Fiz o join eu
mesmo, `saida-verificacao-independente.txt` `[3]` contra `visibilidade-por-mutante.tsv`, em `div`
e em `fora_da_diagonal` = `suporte_dif`: **34 linhas × 2 grandezas = 68 números, zero
divergência**. O acordo existe; o que não existe é o artefato que o exibe. **Não altera a
conclusão**, nenhum número cai, e a classe I segue com 15 membros.

**Menor conserto:** três linhas em `conferencia-forte-direcao.py` — um terceiro leitor para o
bloco `[3]` de `saida-verificacao-independente.txt` e a mesma chamada de `comparar` restrita a
`div` e `suporte_dif`. O maquinário já está escrito, e o `sha256` do artefato congelado da `r1`
não precisa ser tocado, exatamente pela razão que o executor invocou em `r3` (papel §9.1).

**Nota anexa, sem peso de severidade própria.** O bloco `[4]` de `saida-conferencia-forte.txt`
imprime *"a reconferencia de direcao passa a provar, **sozinha**, o valor de todos os 17 alvos"*.
Estritamente, a reconferência de direção continua provando sozinha só o balde de 14 e o valor de
`C3`; quem prova o valor dos 17 são os **dois** artefatos juntos. A frase admite a leitura benigna
(*"a entrega passa a provar, sem depender de um revisor fazer o join à mão"*), que é o que ela
quer dizer e é verdade. Registro por precisão, não como defeito separado.

## Explicação rival

Ataquei o que é novo — a conferência forte — com quatro rivais. Nenhuma sobreviveu, e três
custaram medição.

**Rival 1 — a conferência é circular: as duas fontes não são independentes.** Se
`verificacao-direcao-classe-i.py` lesse o TSV ou importasse o `CATALOGO` congelado, comparar (A)
contra (B) seria comparar o arquivo consigo mesmo. **Excluída por medição:**
`grep -n "^import\|^from\|open(\|tsv\|visibilidade-por-mutante"` sobre o arquivo devolve **dois
hits, `import sys` e `import time`** — ele não abre arquivo nenhum e não importa o catálogo. Os 17
mutantes são retranscritos à mão no fonte (o confronto linha a linha contra `enumeracao-mutantes.py`
já está em `RC-T-109-r2`), e o lado (A) vem de Legendre/soma de dígitos. A independência é real.

**Rival 2 — o parser do comparador descarta linhas em silêncio, e "136 números" é o que sobrou.**
`ler_direcao` só guarda o que casa com `LINHA_3`; uma linha não-casada some sem aviso, e o veredito
`ok` compara `celulas` contra `len(direcao) * 4`, que encolhe junto — seria autoconsistente com
cobertura menor. **Excluída por contagem do bloco bruto:** o `[3]` de
`saida-verificacao-direcao.txt` tem **40 linhas não vazias**, das quais 6 são título, descrição,
cabeçalho de coluna e régua; sobram **34 linhas de dado**, e o parser capturou 34. Reparseei o
bloco com um parser meu, por `split()` em vez de regex: **34 linhas**, mesmas chaves.
`faltando = 0` e `celulas = 136 = 34 × 4`. Nada foi descartado.

**Rival 3 — a partição 3/11/1 é artefato de somar os dois primos antes de classificar.** Já
excluída em `RC-T-109-r2` e **reconferida aqui** sobre as 34 linhas: recomputei os baldes exigindo
a condição **em cada primo** — `só sobe` = `{C4, E6, E10}` (mais o controle `E2`), `só desce` = os
11, `ambos` = `{C3}` (mais o controle `E4`). Os mesmos conjuntos, membro a membro.

**Rival 4 — a `r3` mexeu num número e a errata não conta.** **Excluída pelo diff** `b66e2fce` →
`f048f6e0`: as linhas removidas de `resultado.md` são o título antigo, três rótulos de errata,
duas linhas da tabela de `sha256` (só o rótulo *(reentrega)* → *(reentrega r2)*), a oração de
veredito da seção 6, o rótulo da linha de custo e a cauda da limitação 4. **Nenhuma delas carrega
grandeza medida.**

## O que não caiu

Quase tudo, e cada item por recomputação minha.

**Achado 1 de `RC-T-109-r2` (`maior`) — caiu, e caiu no conteúdo certo.** A seção 6 não declara
mais qualificação exaustiva: o *"O sentido é esse e só esse"* saiu, entrou uma lista numerada de
**duas** restrições — de **domínio** (66 mutantes, `p = 7` e `p = 11`, `n` de 201 a 2000) e de
**objeto** (generaliza a **cegueira** de `T-086` §7, não o **mecanismo**, que cobre 3 dos 15) — e
o fecho é *"O sentido é esses dois. Não declaro exaustiva nenhuma lista maior que esta"*. A porta
que o achado apontava — a leitura *"cegueira mais mecanismo"* — está explicitamente fechada no
próprio parágrafo.

**A premissa que o executor diz ter reconferido, eu reconferi também.** Ele afirma ter lido a
seção 7 da cópia congelada de `T-086` e recomputado o digest, `3a42125be8db8dd3…`. Recomputei:
`tr -d '\r' < bundle/arquivos/research/tarefas/T-086/outbox/resultado.md | sha256sum` =
`3a42125be8db8dd36d31fa8389d1bc73c5d5e2e9aecad4699fe6e616191ccc46`, **idêntico**. E a §7 daquele
arquivo de fato amarra as duas coisas: a cegueira (*"seria cego a este mutante em 100 % dos
pares"*, linha 20 da seção) e a dominação monótona como **predição** (*"`desce = 0` é predição do
mecanismo, não coincidência"*, linha 30). A premissa procede.

**Achado 2 (`menor`, título) — caiu.** O título agora diz *"nenhum dos **8** mutantes `carry` que
terminam e acusam é visível"*. Recontei do TSV, sem usar número da entrega: 66 mutantes distintos;
família `carry` = **14**; com estouro dentro da família = `{C5, C6, C7, C8}` (**4**); `div = 0` nos
dois primos = `{C1, E12}` (**2**); restam **8** — `C2, C3, C4, C9, C10, E9, E10, E11` — e **os 8
estão na classe I**. O título passou a afirmar exatamente o que as definições da entrega definem.

**Achado 3 (`menor`, força da reconferência) — caiu, e caiu medindo.** Refiz o join eu mesmo, com
parser próprio, sem executar o programa do executor: **17 alvos × 2 primos × 4 grandezas = 136
células, zero divergência**, e a identidade `sobe + desce + estouro = div` fecha nas 34 linhas.
Depois executei `conferencia-forte-direcao.py` e a saída **reproduz byte a byte** a publicada. O
ground truth do bloco `[1]` faz o que diz: planta em memória a perturbação que o achado 3 nomeou
(`V5`/`p = 7`, `desce` e `div` −1, `sobe` intacto em 0, balde inalterado) e o comparador acusa as
2 células — comparador de sinal diria `RECONFERE`.

**Qualificação honesta do "136 números", que a entrega não faz e que não a prejudica.** Dos 136,
**72 são não-zero e 64 são `0` contra `0`** (os 34 `estouro`, mais os `sobe` estruturalmente nulos
dos 11 que só descem e os `desce` nulos dos que só sobem). Isso **não** esvazia a conferência: um
erro de transcrição que tornasse não-zero uma célula estruturalmente zero seria pego igual, e os
72 não-zero carregam **35 valores distintos**, incluindo todas as contagens grandes. Registro o
número porque *"136"* sozinho sugere 136 magnitudes independentes, e não é isso. **Não é achado**:
a contagem de células está correta e a discriminação existe nas duas metades.

**A recontagem das classes reproduz sem tocar na entrega.** Direto do TSV: **6** não terminantes,
**13** que não acusam, **15** classe I, **32** visíveis — soma **66**, sem sobra. Classe I por
família: `carry` 8, `limiar` 4, `val` 3 — os *"7 dos 15 vêm de `val` e de `limiar`"* da seção 0
conferem.

**A limitação 4 ganhou cauda verdadeira.** Ela agora diz que desde a `r3` há segunda via **no
valor exato** para os 17 alvos, *"não só no balde"*. Confere, e é a redação correta: a segunda via
do `suporte_dif` continua sendo a matriz 2×2 do programa da `r1` (`fora_da_diagonal = 0`), e essa
eu conferi contra o TSV nas 34 linhas — zero divergência, que é a metade boa do achado 1 acima.

**O portão de tautologia (papel §3) segue inaplicável, reconferido.** Não há fórmula fechada
promovida sobre quantidade aritmética; Legendre entra como ground truth (12 pares, 12 `CONFERE` em
`[1]`) e o resultado é contagem de pares em domínio fechado. Nenhum alvo que polinômio de grau
baixo na variável de escala reproduza.

**Pergunta 9 — nenhuma afirmação de ausência nova ficou sem lastro.** As três da `r3` são internas
e congeladas, e conferi as três contra o corpo: *"não alterei `verificacao-direcao-classe-i.py`"*
(`sha256` idêntico ao publicado na `r2`, e o arquivo não aparece no diff), *"nenhum número mudou"*
(diff), *"o corpo `## Instrucoes` de `tarefa.md` continua truncado"* (reli o arquivo: continua).

**Pergunta 10 — seleção de fontes não produziu achado.** A `r3` não remontou o bundle nem tocou
`prova-contexto.md`; a leitura completa das dez exclusões está em `RC-T-109` e nada nesta volta
depende de fonte nova.

**Controles do papel §5 e §4.** Enumeração exaustiva e determinística, sem amostragem e sem seed —
o piso de 20 realizações não se aplica, e a seção 8 declara isso em vez de omitir. Rigor `R2`
declarado, com dois primos e uma faixa, coerente com a tabela do papel §4. Nenhuma palavra de
esconderijo (*trivial, óbvio, claramente*) sustentando passo de prova.

**Não houve reinterpretação de critério depois do resultado.** As duas leituras seguem
pré-registradas no evento `000011`, anteriores ao resultado, e `|classe I| = 15` e
`|classe I sem E10| = 14` seguem publicados lado a lado. A `r3` mexeu na oração de **veredito**,
que está fora do pré-registro — conferido no diff.

## Oportunidades

**Nenhuma nova encaminhada.** O achado 1 cabe inteiro no próprio conserto — três linhas no programa
que a `r3` já escreveu —, e transferir isso para a fila trocaria minutos de outbox por uma tarefa a
mais.

Sobre as oportunidades que a rota desta ordem trouxe:

- **`OP-645`** e **`OP-646`** nomeiam `T-109` no título e **continuam de pé**, ambas fora do
  alcance do executor: `OP-645` (corpo `## Instrucoes` truncado) exige editar `tarefa.md`, que está
  fora da outbox — reli e o corpo segue truncado; `OP-646` (o critério tem duas leituras e a
  literal não pode disparar) é exatamente o que a seção 6 documenta, com pré-registro anterior ao
  resultado. **Nenhuma das duas é achado contra esta entrega**;
- **`OP-582`** chegou por `papel_alvo` e descreve com precisão o que faço a seguir com o achado 1
  deste parecer: achado de pé, artefato byte-idêntico, conserto barato — e nem `resolver` nem
  `retirar` seriam verdadeiros para ele. Deixo-o **`aberta`** deliberadamente, com severidade
  `menor`, que por definição *registra e segue* e não impede integração. Registro o caso como
  instância medida de `OP-582`, sem encaminhar oportunidade nova;
- `OP-580`, `OP-586`, `OP-592`, `OP-604`, `OP-613`, `OP-617`, `OP-624`, `OP-625` e `OP-631`
  chegaram por `papel_alvo` ou por menção de ferramenta e descrevem o **fluxo**, não esta entrega.
  Não se reproduzem aqui e não as julgo.

**Fecho `RC-T-109-r2` no mesmo ato.** O achado 1 daquele parecer (`maior`) caiu por conserto medido
na seção 6, e os dois `menores` caíram por conserto medido no título e por artefato novo. Nada nele
continua de pé.
