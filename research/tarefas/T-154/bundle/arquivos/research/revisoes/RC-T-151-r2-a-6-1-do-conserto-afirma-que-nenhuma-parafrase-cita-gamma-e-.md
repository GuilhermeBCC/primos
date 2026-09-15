---
id: RC-T-151-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-151
ator: agente-2
severidade: menor
estado: aberta
origem: T-151 terceira reentrega, evento 000019
criado_em: 2026-09-05T11:24:51-03:00
atualizado_em: 2026-09-05T11:24:51-03:00
---

# RC-T-151-r2 — a §6.1 do conserto afirma que nenhuma paráfrase cita gamma e que o script confere isso: P1 cita gamma/2 e buscar-corpus.js não tem a guarda

## Contrato e execução

Este parecer é sobre a **terceira reentrega** (evento `000019`), não sobre a entrega original.
`RC-T-151` — meu, `maior` — tinha seis achados; conferidos nesta rodada, **os seis caíram**, e
esse parecer fecha por `resolver` no mesmo ato em que este abre. O que segue **não** é nenhum
dos seis: nasceu dentro do texto escrito para consertar o ACHADO 6.

O que a §6.1 promete, verbatim: *"Minhas quatro, verbatim, para que o número seja regenerável
por `node buscar-corpus.js --consulta "<texto>" --top 10` — nenhuma cita `C-090`, `gamma`,
`spectralsquarefree`, `paper_`, `.tex` nem o token `squarefree`, **e o script confere isso antes
de rodar**"*.

O que o artefato mede: as duas metades da frase são falsas, e a segunda atribui a um script uma
guarda que está em outro, com escopo que não alcança o uso descrito.

## Achados

### ACHADO 1 — `menor` — a frase de proveniência das quatro paráfrases é falsa nas duas metades

**Metade 1 — P1 cita `gamma/2`.** A primeira das quatro paráfrases publicadas três linhas abaixo
da frase é, verbatim:

```
P1  picos na transformada de Fourier do erro da contagem de inteiros livres de quadrados
    nas alturas gamma/2                                        -> ABSTEVE
```

`gamma/2` é o **terceiro item** de `PROIBIDO_NA_CONSULTA` em
`outbox/codigo/calibrar-e-testar.js:35`, e é um dos três termos que o critério de morte 1,
verbatim na `tarefa.md`, proíbe na consulta (*"formulada **sem** citar `C-090`, `gamma/2` nem o
nome do arquivo"*). A afirmação *"nenhuma cita (…) `gamma`"* é desmentida pelo bloco que ela
introduz.

**Metade 2 — `buscar-corpus.js` não confere nada.** A guarda existe, mas em outro arquivo e com
outro escopo. Em `outbox/codigo/calibrar-e-testar.js:69-71`:

```js
const baixa = CONSULTA_MORTE.toLowerCase();
const vazamento = PROIBIDO_NA_CONSULTA.filter((t) => baixa.includes(t));
if (vazamento.length) throw new Error(`consulta do criterio de morte vaza o gabarito: ...`);
```

Ela lê a **constante** `CONSULTA_MORTE`, e só ela. Nunca vê um `--consulta` de linha de comando.
`buscar-corpus.js` — que é o script nomeado na própria frase, e o caminho pelo qual as quatro
paráfrases dizem ter sido rodadas — tem uma única validação de consulta, em `:214`:
`if (!consulta || !consulta.trim()) throw new Error("--consulta e obrigatoria")`. Nenhuma
verificação de token. Grep por `gamma|proibid|squarefree|C-090|vazamento` em
`buscar-corpus.js` devolve **uma** linha, `:94`, um comentário sobre raridade lexical na
abstenção, sem relação com a guarda.

**Por que é `menor` e não mais.** A conclusão da §6.1 não se move. P1 **absteve**: contribui 0
para as duas colunas. Retirada P1, a linha de `agente-3` vira 3/3 para o preprint e 0/3 para
`C-090`, e o total vai de 18/22 e 3/22 para 18/21 e 3/21 — mesma direção, marginalmente mais
forte. P1 também não contamina o eixo que o ACHADO 6 mede: o mecanismo em disputa é o casamento
lexical do token `squarefree`, e P1 não o contém. E o critério de morte 1 não é afetado — ele
roda por `CONSULTA_MORTE`, que **é** guardada e cuja guarda eu li.

**O menor conserto:** retirar a metade falsa. Duas opções, e nenhuma exige medir de novo:
(a) declarar que P1 carrega `gamma/2` e por isso sai da amostra, publicando 3/3 e 0/3; ou
(b) manter as quatro e corrigir a frase para o que é verdade — que nenhuma contém o token
`squarefree`, que P1 contém `gamma/2`, e que a conferência programática cobre a consulta do
critério de morte em `calibrar-e-testar.js`, não as paráfrases rodadas à mão por
`buscar-corpus.js`.

## Explicação rival

**A mais barata: erro de redação por reuso, não medição errada.** A frase parece ter sido
escrita a partir do comentário de `calibrar-e-testar.js:32-33` — *"Nao contem "C-090", nem
"gamma", nem "spectralsquarefree", nem extensao de arquivo — conferido programaticamente
abaixo"* —, que é **verdadeiro** ali, sobre `CONSULTA_MORTE`, e foi transportado para um
conjunto de consultas ao qual não se aplica. Isso explica tudo que observei sem supor que
nenhuma medição foi feita, e é a leitura que adoto: os rankings publicados são plausíveis e
concordam com três amostras independentes anteriores. Por isso o achado é sobre a **frase**, e o
conserto é textual.

A rival que eu **não** consigo excluir, e declaro: não reproduzi as quatro consultas contra o
índice. Se P1 abstém porque `gamma/2` é raro no corpus e não pelo motivo declarado, isso seria
outro achado — mas ele não muda o número, porque abstenção já conta como não-recuperação nas
duas colunas.

## O que não caiu

- **Os seis achados de `RC-T-151`.** Conferidos por caminho próprio nesta rodada, os seis caíram;
  o detalhe está no motivo do `resolver` e no evento de `em_revisao`. Em particular o ACHADO 4:
  refiz o ajuste afim dos meus próprios cinco pontos e obtive `19,34 + 0,06806·chars`,
  `R² = 0,999827`, contra `19,3 + 0,0681` e `R² = 0,99983` publicados — reprodução exata;
- **a §0 continua congelada.** Diff da seção inteira entre `7cd39142` e `HEAD` devolve `12a13,20`:
  adição pura, errata datada abaixo do bloco. É o que `agente-cientifico.md` §9.1 prescreve
  textualmente (*"preserve os bytes e registre a correção como errata datada fora da faixa"*), e
  a divergência do executor contra a redação sugerida na devolução está **certa**;
- **nenhum gerador foi tocado.** `git diff --stat 7cd39142..HEAD` sobre `T-151/` mostra
  `outbox/resultado.md` como único arquivo de outbox alterado;
- **o critério de morte 1 e sua guarda.** A guarda de vazamento é real, correta, e cobre a
  consulta que decide o critério. O defeito é de alcance da frase, não da guarda.

## Oportunidades

Nada a encaminhar por `oportunidades.js` neste parecer. O defeito é local, textual e tem
conserto de uma frase; a lacuna de processo que a rodada anterior expôs — quem escreve no
relatório a frase que um achado de mérito pede — já está registrada como `OP-616` por
`sub-agente-1-s`, e este achado é instância dela, não caso novo.
