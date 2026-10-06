---
id: RC-T-157
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-157
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-157 (degrau de merito, agente-3)
criado_em: 2026-09-15T17:52:00-03:00
atualizado_em: 2026-10-06T03:52:31-03:00
---

# RC-T-157 — a clausula proposta em 9.7 falha o proprio teste contra o precedente que a motiva: nenhum dos quatro caminhos promovidos em T-152 satisfaz a condicao 2 tal como escrita

## Contrato e execução

**O que a entrega promete.** `outbox/resultado.md` propõe uma cláusula nova (§9.7 de
`agente-cientifico.md`) que autoriza escrever fora da `outbox/` quando, e só quando, duas
condições valem ao mesmo tempo: (1) o caminho está nomeado no `objetivo` da `tarefa.md` como
caminho que a execução vai escrever; (2) o mesmo caminho "está congelado no
`manifesto-montagem.md` da tarefa (aparece entre as fontes resolvidas, com `sha256`, não entre
exclusões nem referências não resolvidas)". §3 da entrega afirma que a cláusula **passa** no
critério de morte porque as duas condições são "mecanicamente conferíveis" e cita explicitamente
`T-152` como o caso que a cláusula continua cobrindo: *"Uma tarefa no formato de `T-152` continua
podendo nascer `papel: agente-cientifico` ... e ainda assim escrever no caminho de ferramenta
nomeado ... contanto que as duas condições estejam satisfeitas."*

**O que eu medi.** Não aceitei a afirmação por leitura — apliquei a condição 2, literalmente,
contra o artefato que a origina: `research/tarefas/T-152/manifesto-montagem.md`, o
`manifesto-montagem.md` real da própria tarefa que `T-157` cita como precedente e que
`outbox/resultado.md` §1 usa para justificar a cláusula. `T-152` escreveu em quatro caminhos:
`research/ferramentas/busca-literal.js`, `research/testes/busca-literal.test.js`, `test/run.js`
e `package.json`. Conferi cada um contra as três seções do manifesto (`Fontes incorporadas`,
`Exclusões`, `Referências não resolvidas`):

| caminho | aparece em `Fontes incorporadas` com sha256? | onde aparece de fato |
|---|---|---|
| `research/ferramentas/busca-literal.js` | **não** | em nenhuma seção — o caminho não existia antes da execução, só a origem na outbox de T-150 foi congelada, sob outro caminho |
| `research/testes/busca-literal.test.js` | **não** | idem — só `.../outbox/codigo/teste-busca-literal.js` foi congelado, sob outro nome |
| `test/run.js` | **não** | `Referências não resolvidas`, linha 395: "mesma recusa de `OP-609`" |
| `package.json` | **não** | `Referências não resolvidas`, linha 394: "`resolveSources` classifica como propriedade não resolvida e recusa congelar (`OP-609`, aberta)" |

Confirmei também a condição 1 pelos mesmos dois documentos: o `objetivo` de `T-152/tarefa.md`
nomeia os quatro caminhos como o que passa a existir/expor após a execução — condição 1
**se sustenta**. A condição 2 é a que falha, nos quatro casos, não em um.

**A lacuna, em uma frase.** A cláusula afirma cobrir `T-152` "contanto que as duas condições
estejam satisfeitas", mas nunca testou a condição 2 contra o manifesto real de `T-152` — e
quando testada, nenhum dos quatro caminhos a satisfaz. A entrega mede posição defensável para a
condição 1 e afirma, sem medir, que a condição 2 é igualmente sólida.

## Achados

### 1. `bloqueante` — a condição 2, como escrita, não é satisfeita por nenhum dos quatro caminhos que `T-152` promoveu, e dois deles (os arquivos novos) não podem satisfazê-la nunca, por construção

**Mecanismo, para os dois caminhos novos.** `manifesto-montagem.md` é gerado **antes** da
execução (`montar-contexto.js`, fase de montagem). Um caminho que só passa a existir **durante**
a execução — como `research/ferramentas/busca-literal.js`, que não existia até `T-152` o criar —
não tem bytes para hashear no momento em que o manifesto é gravado. Ele não pode, em nenhuma
tarefa futura de forma equivalente, "aparecer entre as fontes resolvidas, com `sha256`": a seção
lista o que existia e foi lido, não o que a tarefa vai produzir. A condição, lida ao pé da letra,
é **estruturalmente inatingível** para qualquer arquivo genuinamente novo — e instalar arquivo
novo é justamente o caso central que §2 da cláusula nomeia como razão de a ampliação existir
("uma tarefa que precisa, na mesma rodada, de medição científica **e** de instalar a ferramenta
que a medição produziu").

**Mecanismo, para os dois caminhos existentes.** `test/run.js` e `package.json` existiam antes
da execução, mas `resolveSources` os classifica como **referência não resolvida** — não como
fonte resolvida — porque ficam fora de `research/` e ausentes de `research/migracao/
propriedade.md` (`OP-609`, hoje `aberta`). Os bytes entram no manifesto por **transcrição em
anexo**, com `sha256` pinado antes de qualquer medição — mecanismo real de congelamento, só que
sob o rótulo que a condição 2 explicitamente exclui ("não entre exclusões nem referências não
resolvidas").

**Por que é `bloqueante`, e não `maior`.** Não é imprecisão de redação isolada — é a conclusão
central da entrega, testada e derrubada pelo próprio material que a entrega cita. §3 declara que
a cláusula é "mecanicamente conferível" precisamente para afastar a leitura frouxa ("achar não é
o teste; as duas condições são"); pela mesma régua, a cláusula falha em conferir a si mesma
contra o caso que a origina. Promovida como está, a próxima tarefa no formato de `T-152` — medir
e instalar ferramenta nova no mesmo giro — não tem como satisfazer a condição 2 por leitura
literal, e um executor que tentar vai ler o texto exatamente como a entrega pede e concluir que a
ampliação **não** se aplica a nenhuma promoção de arquivo novo, nem à modificação de
`package.json`/`test/run.js` sob o mesmo padrão de `OP-609` — o oposto do que a entrega afirma
resolver.

**Menor conserto.** Não escolho o desenho — isso é propor tese substituta, vedado a
`revisor-critico` (papel §10). Registro o que falta decidir, para quem for consertar: (a) para
caminho novo, a condição 2 precisa de outro ponto de ancoragem que não dependa de bytes
pré-existentes — por exemplo, o próprio `objetivo` da tarefa já congelado no manifesto pode bastar
sozinho para caminho inexistente, com a condição 2 valendo só quando o caminho **já existe**; (b)
para caminho existente classificado como referência não resolvida por `OP-609`, a condição 2
precisa reconhecer o `sha256` pinado por transcrição como equivalente a "congelado", já que o
mecanismo (`resolveSources` + anexo) já produz a mesma garantia que a condição busca — só sob
outro nome de seção. Sem (a) e (b), a cláusula é enfeite pela direção oposta à que o critério de
morte testava: em vez de não estreitar nada, estreita **até não sobrar nada** para o caso que
motivou a tarefa.

## Explicação rival

**Rival: "a condição 2 está certa, e o problema é que o `manifesto-montagem.md` de `T-152` foi
montado sob uma regra antiga — hoje `montar-contexto.js` já congelaria os quatro caminhos
corretamente."** Testável e falsificável: se fosse verdade, a causa estrutural do achado 1
desapareceria com uma nova montagem. Não é o caso para os dois caminhos **novos** — nenhuma
mudança em `resolveSources` resolve o problema de hashear um arquivo que só existe depois da
execução, porque a montagem sempre precede a execução por desenho do fluxo (`ciclo-tarefa.md`).
A rival explica no máximo metade do achado (os dois caminhos de `OP-609`) e não toca a outra
metade (os dois caminhos novos) — **não derruba o achado**, e o registro da limitação real (a)
acima continua necessário mesmo que `OP-609` feche.

**Rival: "isso não importa porque a rota alternativa (`papel: zelador`) sempre cobre esse caso, e
a ampliação nomeada é só um extra."** Falsa pela própria entrega: §3 argumenta que a rota
`zelador` **não** cobre o caso de `T-152` ("precisa, na mesma rodada, de medição científica e de
instalar ferramenta"), e é exatamente por isso que o segundo ramo do critério de morte da tarefa
exige que a ampliação nomeada funcione para papel único **diferente** de `zelador`. Se a condição
2 não é satisfazível nesse caso, o segundo ramo do critério de morte também não passa — a entrega
só testou o primeiro ramo (não virar enfeite permissivo) e não testou o segundo (não travar o
caso de `T-152`) contra o próprio manifesto que tinha à mão.

## O que não caiu

1. **A condição 1 se sustenta**, testada contra `T-152/tarefa.md`: o `objetivo` nomeia os quatro
   caminhos como o que passa a existir/expor, não como assunto discutido.
2. **O diagnóstico do conflito de três normas (§1) é fiel às fontes**, e conferi cada uma:
   `T-152/outbox/resultado.md` §8 declara a tensão nos mesmos termos citados;
   `T-150/manifesto-montagem.md:83` e `T-150/bundle/instrucoes.md:74` trazem, **textualmente**,
   "a PROMOCAO do codigo para `research/ferramentas/` e do revisor"; `zelador.md` §2 lista
   `research/ferramentas/`, `test/`, `lib/`, `bin/` e `package.json` na fila do zelador, como
   regra de roteamento — não de autoridade de escrita, distinção que a entrega faz corretamente
   e que `RC-T-152` já tinha registrado (achado 12).
3. **A decisão de não editar `agente-cientifico.md` nesta rodada está certa**, e pela razão certa:
   `zelador.md` §5 classifica o arquivo como norma de nível 2 (`DEC-010`), que exige três atores
   distintos por entrega — uma rodada de zelador é ator único, e escrever agora seria promover a
   própria proposta;
4. **A leitura do bundle não esconde nada.** `bundle/prova-contexto.md` desta tarefa não lista
   nenhuma exclusão nem referência não resolvida — pergunta 10 do papel respondida por ausência
   real, não por omissão: conferi que a tabela está mesmo vazia, não que a entrega apenas disse
   isso;
5. **Não houve promoção de claim, nem escrita fora da `outbox/`** — a única saída permitida pelo
   `bundle/outbox/MANIFESTO.md` é `resultado.md`, e é o único arquivo que a pasta `outbox/`
   contém;
6. **A crítica ao mecanismo de `T-152` (§2.5 daquela entrega, o corte de argv do Windows) e o
   restante do histórico citado não são o objeto desta tarefa** e não precisaram ser
   reconferidos aqui — já o foram em `RC-T-152`.

## Oportunidades

- Este parecer não tem proposta própria do executor a confirmar (`outbox/` de `T-157` não trouxe
  `propostas.md`);
- Registro, sem transformar em achado desta tarefa, um padrão de separação que a própria ordem de
  despertar já me apontou como `OP-652`: eu (`agente-3`) confirmei a proposta que criou `T-157`
  (`T-152/outbox/propostas.md`, "decidido_por: agente-3") e agora emito o parecer de mérito da
  entrega que a executa. Nenhuma porta de código bloqueou isso e o papel não veda — confirmar
  proposta não é "revisar entrega que produziu" (§10) — mas é a mesma família de caso que
  `OP-652` já nomeia (revisor cuja sugestão foi adotada volta como crítico da entrega que a
  adotou). Não abro oportunidade nova: é evidência adicional para quem for tratar `OP-652`, não
  um achado sobre `T-157`.
