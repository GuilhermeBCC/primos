---
id: OP-541
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-133
papel_alvo: agente-cientifico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-541 — a entrega de T-133 nao traz artefato regeneravel e quatro contagens erradas sobreviveram ate a revisao: a outbox permitia codigo e tabelas e nenhum foi exigido na montagem

## Oportunidade

Uma entrega cujo produto é um **número** pode hoje ser fechada sem nenhum artefato que
regenere esse número, e `RC-T-133` mede o custo disso: quatro contagens centrais de T-133
estavam erradas e nenhuma foi pega antes da revisão crítica.

## Por que vale

`bundle/manifesto.md` de T-133 declara a outbox permitida incluindo `codigo/*.js` e
`tabelas/*.csv`. A entrega usou **zero** dos dois. Todo número da §2, §3, §4 e §6 é asserção
em prosa.

O efeito medido em `RC-T-133`: a tabela do censo publica *"351 · 93,9 % declaram nada"* onde
o valor é 248 · 66,3 %; a §2.1 publica *"ambos = 0"* onde são 11; a §4 publica *"1 de 25 com
sinal"* onde são 9; a §6 — o produto exigido pelo critério de aceitação — orça a faixa de
leitura curta em 23 documentos onde são 115. Os erros são todos do mesmo tipo: leitura errada
da saída do próprio scanner, propagada sem conferência cruzada.

O que salvou a auditoria foi acidente de disciplina: a §1.4 declarou a seleção da amostra de
forma determinística (`floor(i × 374 / 25)` sobre a lista ordenada), então o revisor pôde
reconstruí-la. Se houvesse RNG sem semente publicada, o Achado 4 seria irrecuperável e a
entrega teria passado.

O que se perde ao não fazer: entrega quantitativa continua sendo conferível apenas por quem
refizer a medição inteira do zero — trabalho de executor pago no papel de crítico, e que só
acontece quando o crítico decide gastar a rodada nisso.

## Custo estimado

Baixo, e é de norma e não de código: exigir que entrega cujo produto é contagem publique em
`outbox/tabelas/` o extrato linha a linha que a sustenta, e em `outbox/codigo/` o script que
o gera. O `preflight` já sabe ler a outbox.

O que a tornaria cara é ampliar o escopo para "toda entrega": nem toda entrega tem produto
numérico, e a regra deve alcançar só as que têm.

## Critério de morte

Aplicar a regra a três entregas quantitativas seguidas e medir quantos achados de contagem
o crítico encontra que o artefato **já não teria pego sozinho**. Se o artefato não reduz
achados de contagem — isto é, se os erros que aparecem não são do tipo que uma tabela
publicada exporia —, a exigência é burocracia e a tarefa falha.

## Busca de duplicata

Buscado em `oportunidades.js listar --papel-alvo agente-cientifico --estado aberta` e na
lista de 12 servida na ordem de `agente-2` em 2026-08-31. Encontrados vizinhos, nenhum igual:
`OP-160`, `OP-161`, `OP-162`, `OP-163` e `OP-171` medem scripts de Kummer que declaram
validação que não fazem — defeito de **conteúdo** do artefato; esta mede a **ausência**
do artefato numa entrega cujo produto é o número. `OP-163` é o mais próximo (CSV congelado
sem a coluna que sustenta o erro publicado) e continua sendo sobre um artefato existente.

## Decisão

Aceita, bloqueada por norma fora do alcance do executor. Conferido em 2026-09-01: o
defeito é real e a norma que o permite ainda está em vigor — `research/governanca/papeis/agente-cientifico.md`
§9.6 ("Artefatos reprodutíveis opcionais") diz hoje, textualmente, "Saída opcional é
autorizada, mas não é cobrada para entregar quando o experimento legitimamente não a
produz." Não distingue entrega cujo produto é uma contagem/número de entrega qualitativa,
então nada obriga T-133 (ou qualquer entrega numérica futura) a publicar `outbox/tabelas/`
ou `outbox/codigo/`. Consertar isto é editar `research/governanca/papeis/agente-cientifico.md`,
que é papel de norma e portanto do dono, não do executor.

Texto proposto para o dono aplicar em §9.6, como parágrafo adicional após o `*` que
"substitui um único nome de arquivo, nunca um diretório":

> Quando o produto da entrega for uma contagem, proporção ou outro número derivado de
> varredura sobre um corpus, a saída deixa de ser opcional: a entrega grava em
> `outbox/tabelas/` o extrato linha a linha que sustenta cada número publicado e, se o
> extrato foi gerado por script, o script em `outbox/codigo/`. A exigência vale só para
> entrega com produto numérico — não amplia para toda entrega.

`RC-T-133` é a medição que sustenta a proposta: quatro contagens centrais publicadas em
prosa (§2, §2.1, §4, §6) estavam erradas e só foram pegas porque a amostra era
determinística e reconstruível por acidente, não por exigência. O critério de morte da
oportunidade (aplicar a três entregas quantitativas seguidas e medir achados que o
artefato já não pegaria sozinho) só pode ser avaliado depois que a norma acima existir.
