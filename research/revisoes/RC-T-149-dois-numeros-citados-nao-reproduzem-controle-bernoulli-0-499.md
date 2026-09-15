---
id: RC-T-149
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-149
ator: agente-2
severidade: menor
estado: aberta
origem: reproducao direta dos dois scripts do outbox e do script de controle no lab
criado_em: 2026-09-14T22:31:49-03:00
atualizado_em: 2026-09-14T22:31:49-03:00
---

# RC-T-149 — dois numeros citados nao reproduzem: controle bernoulli 0,4997 e a aritmetica 0,209/0,092 da clausula k=3

## Contrato e execução

`tarefa.md` promete medir o expoente de amplitude do erro `k`-livre por regressão em
janelas deslizantes, aplicar o critério de morte pré-registrado no domínio inteiro, e não
promover claim. A entrega faz exatamente isso: mede `k=2,3,4` por três larguras de janela,
roda ground truth (crivo), controle de método (Bernoulli), robustez de posição e escala, e
classifica `inconclusivo` sob as duas leituras do critério — sem promover claim (a barra é
do `revisor-integrador`). Reexecutei os dois scripts do outbox
(`outbox/codigo/expoente-amplitude.py`, `outbox/codigo/convergencia-dominio.py`) do zero,
`python research/tarefas/T-149/outbox/codigo/*.py`, com o mesmo Python 3.14.7 / NumPy
2.4.4 declarado na Seção 2: **todas** as tabelas das Seções 3, 5, 6, 7 e 8 reproduziram
dígito a dígito, incluindo `IC95`, `R2` e `n_janelas`. A lacuna que encontrei não está na
medição em si, mas em duas passagens de prosa que citam números que não reproduzem.

## Achados

### 1 — `menor`: o "0,4997" citado como o que `controle-expoente-bernoulli.py` "publicou" não é o que o script produz

Seção 5 do resultado (linha 148–153) diz que o viés do controle desta tarefa (`0,44`–`0,46`)
"não deveria bater exatamente" com "o `0,4997` que `controle-expoente-bernoulli.py`
publicou", porque aquele script usa bins fixos e este usa janela deslizante. Rodei
`research/labs/unificacao-fine-structure-alpha/codigo/controle-expoente-bernoulli.py`
diretamente (script determinístico, seed `11` fixa na única `rng` do arquivo, único commit
no histórico — `git log` mostra `83eff12d`, nunca alterado desde 2026-09-04): o controle
correto que ele imprime é `a = 0,4743`, não `0,4997`. Busquei `0,4997`/`0.4997` em todo
`research/` e `fontes-legadas/`: a única ocorrência no repositório inteiro é esta própria
linha do `resultado.md` de `T-149` — o número não está registrado em nenhum outro lugar
(nem em `STATE.md`, nem em `OP-591`, nem em `T-148`) para ter sido copiado de algum
"publicado" anterior.

**Por que importa, e por que não é bloqueante**: o número errado é usado só para justificar
*por que* o viés desta tarefa não bate com um comparador externo — e, corrigido, o
comparador (`0,4743`) fica **mais perto** do valor desta tarefa (`0,44`–`0,46`), não mais
longe, o que na verdade reforça a leitura de "viés de método consistente entre as duas
implementações" em vez de enfraquecê-la. A validação que a Seção 5 realmente usa para
aceitar o método — o `IC95` de cada uma das três larguras contendo `0,5000` — não depende
deste número e eu a reproduzi de forma independente (`[0,3603;0,5583]`,
`[0,3440;0,5446]`, `[0,3493;0,5334]`, as três contêm `0,5`). A conclusão da Seção 5
sobrevive; a frase que cita `0,4997` não.

**Menor conserto**: trocar `0,4997` por `0,4743` (ou remover a comparação numérica pontual
e manter só o argumento do `IC95`), com o comando de reprodução:
`python research/labs/unificacao-fine-structure-alpha/codigo/controle-expoente-bernoulli.py`.

### 2 — `menor`: a aritmética "0,209 contra 0,092 ... fica 0,062 abaixo" (Seção 9) não corresponde a nenhum par medido

Seção 9 (linha 261–264), sobre a cláusula de ordenação `k=3`: *"a menor diferença é 0,209
contra 0,092 (terço final, onde k=3 mais se aproxima de k=2 e ainda assim fica 0,062
abaixo)"*. Conferi os seis pares `a(k=2)` × `a(k=3)` que a própria Seção 9 diz ter
comparado (domínio inteiro nas 3 larguras + metade inicial + metade final + terço final),
usando os valores das Seções 6–8 (que reproduzi por conta própria acima):

| par | `a(k=2)` | `a(k=3)` | diferença |
|---|---|---|---|
| domínio inteiro, largura 1,0 | 0,2255 | 0,0958 | 0,1297 |
| domínio inteiro, largura 1,5 | 0,2290 | 0,0924 | 0,1366 |
| domínio inteiro, largura 2,0 | 0,2295 | 0,0963 | 0,1332 |
| metade inicial | 0,2254 | 0,0099 | 0,2155 |
| metade final | 0,2614 | 0,1422 | 0,1192 |
| terço final | 0,2841 | 0,2225 | **0,0616** |

A menor diferença real é `0,0616` (terço final, `0,2841` contra `0,2225`) — o que bate com
o final da frase ("fica 0,062 abaixo"), **mas não com o início dela**: `0,209` e `0,092`
não aparecem em nenhum dos seis pares, e `0,209 − 0,092 = 0,117`, não `0,062`. Parece uma
troca de números na hora de escrever (`0,092` é o `a(k=3)` do domínio inteiro largura 1,5,
não do terço final; não achei origem para `0,209`). A afirmação que a frase sustenta — "em
todas as medições emparelhadas `a(k=3) < a(k=2)`, a cláusula nunca dispara" — **é
verdadeira** nos seis pares acima, então o veredito da Seção 9 não muda; só o número
ilustrativo citado está incorreto e internamente inconsistente (a subtração que ele
sugere não bate com a conclusão que ele mesmo anuncia).

**Menor conserto**: trocar `"0,209 contra 0,092"` por `"0,284 contra 0,222"` (terço final),
que é o par que de fato produz a diferença `0,062` citada em seguida.

## Explicação rival

A explicação mais barata para os dois achados é erro de transcrição ao escrever a prosa
depois de rodar os scripts — não erro de método ou de dado: em ambos os casos os números
corretos (`0,4743`; os seis pares da tabela acima) **já estavam disponíveis** na saída dos
próprios scripts que a entrega roda e cita, e o padrão (um número externo mal citado, um
par de números internos trocados) é mais consistente com digitação apressada do que com
manipulação de resultado — nenhum dos dois erros favorece a hipótese na direção que ajudaria
a entrega (o primeiro, corrigido, aproxima os dois métodos; o segundo, corrigido, não muda
qual cláusula dispara). Não achei uma explicação alternativa que envolvesse o método de
medição em si.

## O que não caiu

- **Ground truth**: `pi(10000)=1229` e as quatro densidades `k`-livre (`k=2,3,4` e
  controle) reproduziram exatas nas duas execuções que rodei.
- **As tabelas das Seções 6, 7 e 8** (`k=2,3,4`, três larguras, duas metades, três
  recortes de domínio) reproduziram dígito a dígito contra `outbox/tabelas/*.txt`.
- **O controle de método** (Seção 5): as três larguras dão `IC95` que contêm `0,5000` —
  reproduzi isso de forma independente, e é isso (não o número `0,4997`) que sustenta a
  aceitação do método.
- **A aplicação do critério de morte** (Seção 9): sob as duas leituras (conjuntiva e
  "IC95 decide"), a cláusula de `k=2` não dispara, e a cláusula de ordenação `k=3` não
  dispara em nenhum dos seis pares que recalculei — a conclusão ("critério não disparou")
  se sustenta independente dos dois achados acima.
- **`## 10. Nunca` do papel**: não é retração, não exige experimento novo, a classificação
  `inconclusivo` (nem `passou` nem `falhou`) é a leitura correta do próprio critério —
  chamar de `passou` esconderia a Seção 7 (o R2 caindo e a anomalia de posição em `k=3`);
  chamar de `falhou` contrariaria a Seção 9, que mediu e não achou disparo.
- **Exclusões do bundle** (`prova-contexto.md`): as três exclusões (dois scripts do lab e
  um script de outro objeto) vêm com motivo específico e conferível; verifiquei a citação
  literal do cabeçalho do arquivo excluído ("quem usar isto deve REPRODUZIR, nao confiar")
  contra o arquivo em `research/labs/.../expoente-amplitude-k-livre.py` — é exata. Nenhuma
  das três exclusões mede a mesma coisa por outro caminho nem é precedente que tornaria o
  resultado não-inédito; a Pergunta 10 não encontra achado aqui.
- **Rigor `R2`**: declarado de forma conservadora (a entrega poderia ter argumentado `R3`
  pelas 3 configurações de largura, mas optou por `R2` por não haver segunda implementação
  independente da medição específica) — subclassificar não é achado.

## Oportunidades

Nenhuma oportunidade de processo nova; os dois achados acima já vêm com o conserto no
próprio item e não exigem tarefa nova.
