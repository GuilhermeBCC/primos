---
id: OP-027
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-032, revisao critica de merito por opus-rodada-3
papel_alvo: montador-contexto
criado_em: 2026-08-13
atualizado_em: 2026-08-13
---

# OP-027 — Bundle de T-032 omitiu os 3 pareceres RC-C-* e as 3 entregas que ja tinham localizado os artefatos de C-020, C-043 e C-097

## Oportunidade

O montador entrega ao executor o **enunciado** da entidade e nunca o **dossiê de disputa**
que já existe sobre ela: `T-032` foi montada sem `research/revisoes/RC-C-020…`,
`RC-C-043…` e `RC-C-097…` — os três pareceres que a própria tarefa cita como bloqueantes —
e sem `research/entregas/T-008-c-043.md`, `T-009-c-020.md` e `T-011-c-097.md`, que em
2026-08-11 já haviam localizado em disco os artefatos das três entidades.

Falseável: se a especificação de montagem de uma tarefa cujo escopo é a entidade `X`
incluísse todo documento com `alvo_entidade: X` e toda entrega que a cite, o manifesto de
`T-032` teria seis arquivos a mais e a tabela `Referências não resolvidas` continuaria
vazia.

## Por que vale

O custo já foi pago uma vez, e é mensurável: `T-032` concluiu que *"para `C-020` não há o
que procurar"* e a registrou como **sustentada por evidência inexistente**, dois dias
depois de `T-009` ter registrado no mesmo repositório o título *"o artefato de `C-020`
existe, e o claim não o cita"*, apontando
`obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`. As
duas entregas são do mesmo fluxo, e a segunda não podia ver a primeira.

O executor não errou por descuido: o papel o proíbe de sair do bundle, e ele declarou o
limite. **Quem escolhe o que ele pode ver é a montagem** — e ela lhe deu o objeto a julgar
sem o histórico do julgamento anterior. Enquanto durar, cada tarefa sobre entidade já
disputada recomeça do zero e pode contradizer o que o repositório já mediu, gastando uma
rodada de executor mais uma de crítico para descobrir isso.

Não é o mesmo defeito de `OP-025` (encerrada): aquele é sobre entidade **ausente de
`propriedade.md`** travar a montagem. Este é sobre entidade **resolvida** ser montada sem
os documentos que já a discutem — `C-097` resolveu normalmente e mesmo assim veio sem
`RC-C-097` nem `T-011`.

## Custo estimado

Baixo em execução, e a escolha é normativa. A regra candidata — *"inclua todo documento
cujo `alvo_entidade` seja a entidade em escopo, e toda entrega que a cite"* — é uma
varredura que `revisao-critica.js bloqueios()` já sabe fazer. O que precisa de decisão é o
teto: o dossiê de uma entidade muito discutida pode estourar o limite de bytes do bundle, e
aí a escolha entre truncar e recusar a montagem é de quem tem autoridade sobre a norma, não
do montador.

## Critério de morte

Se, ao aplicar a regra às tarefas já montadas, **nenhuma** delas tiver deixado de fora
documento com `alvo_entidade` igual à entidade em escopo, o defeito é isolado de `T-032` e
não vale mudança de norma: fecha-se com a correção pontual do manifesto de `T-032`.

## Busca de duplicata

Buscado em `research/oportunidades/`: `OP-025` (montador trata entidade ausente do
manifesto como irresolúvel — **outro defeito**, encerrada), `OP-016` (`T-001` não cabe em
bundle único — teto de bytes, não seleção), `OP-017` (`preparar-linhagem.js` escreve fora
de outbox), `OP-021` (tarefas de linhagem mandam escrever onde a rota não deixa). Nenhuma
trata da **seleção** de documentos de disputa para o bundle. Sem duplicata.

## Decisão

**Consertada em 2026-08-14, e o último sexto exigiu um terceiro sinal.**

O cruzamento de registro (`cruzarRegistro`) nasceu desta oportunidade e cobria dois
sinais — campo `alvo_entidade` e menção no título H1. Medido contra as **seis** fontes
que esta oportunidade nomeou, achava **cinco**:

| fonte omitida em `T-032` | sinal que a pega |
|---|---|
| `RC-C-020…` | `alvo_entidade` |
| `RC-C-043…` | `alvo_entidade` |
| `RC-C-097…` | `alvo_entidade` |
| `T-008-c-043.md` | título |
| `T-009-c-020.md` | título |
| `T-011-c-097.md` | **nenhum** — agora: nome do arquivo |

`T-011-c-097.md` não tem o campo **e** o H1 não cita a entidade: *"T-011 — a barreira
espectral é resultado próprio, e o enunciado é maior que a prova"*. Quem batiza um
arquivo de `T-011-c-097.md` está declarando o alvo no nome, e o nome é tão deliberado
quanto o campo — só não é legível por schema.

**Custo do terceiro sinal, medido:** o cruzamento das três entidades de `T-032` passou de
11 para **12** achados. Exatamente o documento que faltava, e nenhum falso-positivo.
Entidade que ninguém cita continua devolvendo lista vazia.

O resultado vai ao `MANIFESTO` como **referência**, nunca para dentro do bundle: listar
custa bytes desprezíveis, incluir custaria um terço do teto que `OP-016` mediu.

**Rota de fluxo, de quebra:** esta oportunidade recebeu `papel_alvo: montador-contexto`
ao consertar `OP-028`, e hoje chega sozinha a quem monta — foi ela que motivou a rota.
