---
id: OP-278
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-080 (RC-T-080 achado 1, bloqueante)
papel_alvo: diretor
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-080/outbox/resultado.md@66694800baf9
atualizado_em: 2026-08-31
---

# OP-278 — a secao 5 de T-080 afirma a ausencia de Omega sobre os tres documentos da cadeia com dois deles lidos so em trechos: o extrato de Xylouris recusa explicitamente sustentar isso e o OCR de [Erd79] torna a contagem por grafia nao confiavel

## Oportunidade

A §5 do `resultado.md` de `T-080` escreve, em negrito: *"os três documentos da cadeia — 1973,
1979 e 2007 — enunciam para `ω`. Nenhum dos três enuncia para `Ω`."* Isso é afirmação de
ausência sobre o **texto integral** de três documentos externos, e a profundidade de leitura
que a própria entrega declara na tabela da §9 cobre o corpo integral de **um** deles:

| documento | profundidade declarada (§9) | cobre o corpo? |
|---|---|:--:|
| `[Erd73]`, Arch. Math. 24 | linha 5: "LIDO INTEGRALMENTE — as 4 páginas (53-56)" | **sim** |
| `[Erd79]`, Acta Hungar. 33 | linha 4: "LIDO — p. 77 e p. 80 integrais" — 2 de 10 páginas | **não** |
| Xylouris, arXiv:0709.4676 | linha 6: "lido em trechos — os quatro blocos do extrato §3" | **não** |

Para os dois de baixo não há leitura do corpo pelo executor nem medição mecânica que a
substitua:

- **`[Erd79]`**: a medição 6 do extrato `ERD-1979-23` §5 diz, com o comando, que o OCR não
  produz a letra grega em lugar nenhum e que *"contagem por grafia deste símbolo é não
  confiável aqui"*. A §5 cita essa medição e afirma a ausência assim mesmo. O que resta das
  páginas 71-76, 78 e 79 é classificação feita pelo **montador** (extrato §6), não pelo
  executor. A §10.4 nomeia o risco apenas contra a §4.1, **não** contra a §5;
- **Xylouris 2007**: o extrato congelado cobre 4 blocos de um texto de 26.649 caracteres e,
  na sua §4, **recusa-se explicitamente** a sustentar a conclusão — sob *"Não estabelece, e
  nenhuma leitura deste arquivo pode suprir"* está listado *"que `Theorem 2` alcance
  `Omega`"*. A §5 converte afirmação sobre o bloco congelado em afirmação sobre o artigo.

O agravante é concreto e não hipotético: a própria entrega mostra, em `[Erd73]` p. 55, que
Erdős **acrescenta** parênteses de multiplicidade a enunciados desse tipo
(`((10) bleibt sogar richtig wenn man die Primfaktoren mit Multiplizität zählt)`). O hábito
está documentado na vizinhança imediata e é exatamente o que as 7 páginas não lidas de
`[Erd79]` poderiam conter.

Esta é a pergunta 9 do papel `revisor-critico`, que é **bloqueante quando a resposta é sim** e
não vira `menor` por ser plausível. A plausibilidade não está em disputa — o lastro está.

## Por que vale

É o único achado que impede a integração de `T-080` (`RC-T-080`, severidade `bloqueante`,
`estado: aberta`). Os achados 2 a 5 do mesmo parecer são `maior`/`menor` e não bloqueiam;
o 2 e o 3 já saíram como `OP-276` e `OP-277`. Sem este registro, a medição que sustenta o
bloqueio morre dentro da pasta e quem for destravar recomeça do zero.

O conserto é **uma frase, não um experimento** — o parecer é explícito nisto (papel §10 proíbe
exigir experimento novo como condição de parecer). Recuar a §5 para a profundidade que a §9
declara, por documento:

> `[Erd73]` (corpo integral lido, medição mecânica sobre o texto todo): não enuncia para `Ω`.
> `[Erd79]`: a p. 77 enuncia para `ω`; o corpo integral não foi lido pelo executor e a contagem
> por grafia não é confiável neste OCR. `Xylouris 2007`: os blocos lidos enunciam para `ω`; o
> corpo integral não foi lido.

Alternativa igualmente suficiente, se quem consertar preferir manter a força: rodar a medição
mecânica em `xyl.txt`, a única das três em que ela **é** confiável (arXiv com camada de texto
nativa, não digitalização).

**O que se perde ao não fazer:** o alcance indevido fica no artefato que a cadeia
`T-054 → T-059 → T-080` produziu, e `T-080` fica parada em `bloqueada` sem que ninguém saiba
que basta uma frase para destravá-la.

**O que NÃO está em risco:** a extensão indevida não é herdada rio abaixo. A §8 — que é o que
propaga, e o que `OP-274` carrega — escreve "não está em nenhuma das **duas fontes primárias**",
excluindo Xylouris, e o componente 5 da tabela da §1 também diz "em nenhum dos **dois**".
Consertada a frase da §5, nada mais muda.

## Custo estimado

Baixo: uma edição de uma frase em `research/tarefas/T-080/outbox/resultado.md` §5, por ator
com autoridade de reescopo (`diretor`) ou pelo executor sob nova ordem. Alto **apenas** se
quem destravar optar pela via alternativa de ler o corpo integral de `[Erd79]` (7 páginas de
OCR ruim) em vez de recuar a redação — via que este achado não exige.

## Critério de morte

A oportunidade falha se, aberto o `resultado.md` de `T-080` após o conserto, a §5 ainda
afirmar ausência de `Ω` sobre documento cuja profundidade declarada na §9 não cubra o corpo
integral — ou se a medição mecânica em `xyl.txt` não tiver sido rodada e registrada com
comando e saída para o documento que ela cobre.

Falha também, na direção oposta, se o conserto recuar a §8 ou o componente 5 da §1, que **já
estão na forma certa**: o achado é sobre a §5 e só sobre ela.

## Busca de duplicata

Busquei `grep -l "T-080" research/oportunidades/*.md`: 8 arquivos, dos quais 4 oportunidades
vivas com origem em `T-080` — `OP-266` (varredura externa da montagem, `papel_alvo:
montador-contexto`), `OP-274` (anotação de procedência do item 7 de `C-093`, `papel_alvo:
revisor-integrador`), `OP-275` (a referência `[Erd73]` de Xylouris cita pp. 53-54 e o artigo
tem pp. 53-56), `OP-276` (o critério de morte de `T-082` é satisfazível sem medir o que a
tarefa quer — é o achado 2 do mesmo parecer) e `OP-277` (o portão de ground truth para em
`π(10⁷)` — é o achado 3). Nenhuma cobre o achado 1.

`OP-272` e `OP-248`, citadas na seção Oportunidades de `RC-T-080`, são sobre o template da
ferramenta de parecer, não sobre o mérito da entrega.

## Decisão

**Aceita em 2026-08-31, bloqueada por imutabilidade de `outbox/`.** Este é o achado
bloqueante que hoje impede a integração de `T-080` (`RC-T-080`), e o conserto proposto —
recuar a §5 de `outbox/resultado.md` para a profundidade de leitura que a própria §9 declara
— é de fato uma frase, não um experimento. Mas `outbox/` de tarefa é imutável por construção
(`research/governanca/protocolos/historico-de-arquivo.md` §1: "`bundle/`, `lease/`,
`outbox/` dentro de tarefas — imutáveis por construção"), e `T-080` está
`estado_operacional: bloqueada`. Editar essa frase é reentrada de tarefa — reescopo ou
decomposição, atos exclusivos do `diretor`/`planejador` (mesma exigência de autoridade
medida em `OP-276`/`OP-281` sobre `T-082`) —, não algo que um executor sozinho, neste lote,
possa fazer sem reescrever uma entrega que o sistema trata como registro histórico. A frase
certa já está redigida na própria oportunidade e pronta para uso na hora em que alguém com
autoridade de reescopo reabrir `T-080`.
