---
id: REV-T-024
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-024
severidade: menor
estado: aberta
origem: parecer de merito sobre research/tarefas/T-024/outbox/resultado.md e outbox/auditoria-fidelidade-kum.md, papel revisor-critico
ator: agente-3
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Parecer de mérito — T-024

**Veredito.** A entrega **se sustenta como escrita**. Ataquei todas as afirmações
quantitativas e nenhuma caiu: recomputei os três digests SHA-256, a composição da lista, o
`endsWith` dos dois preparados, a monopopulação das 13 linhas, o portão de precedência contra
o `REGISTRY.md` e a `P-008`, e a contagem dos arquivos não-`.md` — **tudo bate**. Restam dois
achados `menor` e duas `observacao`, e nenhum altera a conclusão. **Não ter encontrado defeito
bloqueante é resultado, não endosso**: esta entrega afirma fidelidade de transcrição, e é só
isso que eu confirmei.

## Contrato e execução

| prometido (critérios da tarefa) | medido por mim, independentemente | lacuna |
|---|---|---|
| corpo verbatim, `dest.endsWith(orig)` arquivo a arquivo | `true` em 2/2 (2417→3152 e 2575→3272 bytes) | ver achado 1: a checagem não é independente da ferramenta |
| digest SHA-256 da origem registrado e conferido | `8dccb7c6…65` e `34efda7f…5d` recomputados das origens vivas; batem com o preparado, com a cópia congelada do bundle e com o pré-registro da montagem | nenhuma |
| nenhum ID histórico renumerado | `KUM-01-topologia-p-adica-kummer`, `KUM-log-pesquisa`; nenhum dos dois basenames casa padrão de ID histórico | nenhuma |
| nenhum campo epistemológico atribuído | grep por `status`/`rigor`/`validade`/`classe` nas duas origens: **zero** auto-declarações; cabeçalhos preparados idênticos ao precedente `CTB-N-001` | nenhuma |
| nenhuma escrita em `obsidian/` | `git status --porcelain`: zero entradas sob `obsidian/`, `research/linhagens/`, `research/migracao/propriedade.md` | nenhuma |
| auditoria registrada em `research/migracao/auditorias/` | está em `outbox/`; o diretório continua sem arquivo de KUM | ver achado 2 |
| não avançar para `validada` / `migrada` | estado permaneceu em `em_revisao`; legado autoritativo | nenhuma |

Checagens que a entrega afirmou e que também refiz do zero: lista com 13 linhas, 2 `sim` / 11
`nao` / 0 `talvez`, 13 de 13 apontando para o mesmo lab (`OP-048` de fato não morde); o lab tem
16 arquivos, 13 `.md` classificados e **3 não-`.md` ausentes de toda fatia de inventário** —
confirmei que `script_multidimensional_kummer.py`, `estado-operacional.json` e `ledger.jsonl`
não aparecem em nenhum `.jsonl` de `research/migracao/inventario-bruto/`.

Portão de precedência, conferido contra as fontes e **não** contra o resumo do executor:
`REGISTRY.md` linha 204 registra `C-073` ✅ com `41.6% → 1.5%` em 12 escalas, e o documento
transcrito traz `41.61%` em `N=10`; `P-008` está em `propostas_arquivadas/` com
`Status: APROVADA PELO RED TEAM`, e os números da refutação do modelo exponencial (`λ` caindo
de `0.0530` em `N=40` para `0.0264` em `N=120`) estão lá, literais. As buscas de originalidade
também reproduzem: `cubefree`, `K-free`, `simplexo`, `p-adica` e `p-ádica` dão **0** em
`REGISTRY.md`, `RETRACTIONS.md` e `STATE.md`.

## Achados

**1 — `menor` — o `endsWith` é invariante da própria ferramenta, e a auditoria o apresenta como verificação.**
A auditoria §2 exibe a coluna `dest.endsWith(orig)` como evidência de fidelidade em 2 de 2. Mas
`preparar-linhagem.js` **aborta** se essa condição não valer (linha 144,
`if (!fs.readFileSync(destAbs, "utf8").endsWith(conteudo))`). Um `endsWith` verdadeiro depois da
execução é, portanto, consequência de a ferramenta não ter falhado — não é medição independente.
A evidência que realmente carrega peso é outra, e está lá: o SHA-256 da origem conferido contra
o pré-registro da montagem **e** contra a cópia congelada do bundle, três lados que só coincidem
se a origem não mudou entre a montagem e a execução.
*Menor conserto:* a auditoria §2 marca a coluna `endsWith` como **invariante da ferramenta** e
nomeia a tripla origem-viva × cópia-congelada × digest-pré-registrado como a evidência
independente. Nenhum número muda.

**2 — `menor` — o critério de aceitação 8 está literalmente não cumprido na entrega.**
`research/migracao/auditorias/` continua sem arquivo de KUM. O executor não podia cumprir o
critério: escrever ali é fora da `outbox/`. Ele nomeou a impossibilidade e apontou `OP-041`
(aberta; mesma emissão defeituosa em 11/11 tarefas de migração), e o cabeçalho da auditoria já
declara o destino canônico pretendido (`kum-preparada-2026-08-14.md`). Registro para que o
critério não seja marcado como satisfeito antes de sê-lo.
*Menor conserto:* o `revisor-integrador` move o arquivo no ato 2, junto com `aplicar`. Não abre
oportunidade nova — `OP-041` já é essa.

**3 — `observacao` — a correção que o red team já aplicou não viaja com o documento.**
`KUM-01-topologia-p-adica-kummer.md` carrega, verbatim, *"decai exponencialmente"* e
*"comprovando o **Teorema da Densidade Nula Multidimensional**"*, além de `O(N^{-0.415})`. As
duas coisas já foram mexidas: o red team de `P-008` refutou a exponencialidade pura, e a
auditoria `P-012` rebaixou `C-094` (`O(N^{-0.415})`) a 🟡 — *"fit empírico sem forma fechada →
lei de potência empírica **R2**, não Teorema Provado"*. Esse conhecimento existe **apenas** em
`outbox/resultado.md` §3, que não vai para a superfície canônica. Quem ler o preparado depois da
integração vê linguagem de teorema comprovado sem nenhum ponteiro para o rebaixamento. O
executor agiu certo ao não anotar — anotar é exatamente o que o critério 5 proíbe. O risco é de
quem classifica na fase `migrada`, e por isso é observação e **não** bloqueio.
*Menor conserto:* o `revisor-integrador` ou o `curador` prende `C-073`, `C-094` e `P-008` ao
preparado no ato de classificação canônica, onde atribuir estado é permitido.

**4 — `observacao` — `C-073` tem dois expoentes, e a entrega citou os dois sem os comparar.**
O resultado §3 diz `O(N^-1.5)` (correto: é o do `REGISTRY.md`) e, três parágrafos depois,
`O(N^-1.44)` (também correto: é o da `P-008` aprovada). Cada número está fiel à sua fonte; o que
ninguém observou é que **as duas fontes discordam** sobre a mesma medição, e uma delas é o claim
confirmado que serve de barreira de originalidade. Não é defeito da transcrição — é defeito do
legado, que esta tarefa expôs.
*Menor conserto:* nenhum nesta entrega. Registrado em `OP-051`.

## Explicação rival

A explicação mais barata que produziria exatamente este resultado é: **"os digests batem porque
a ferramenta copiou bytes e depois conferiu a própria cópia — a auditoria mediu o
`preparar-linhagem.js`, não a migração."** Ela é parcialmente verdadeira, e é a origem do achado
1: a coluna `endsWith` é circular. **Mas não sobrevive inteira**, e por uma razão verificável: o
digest da origem foi pré-registrado pela **montagem**, por um ator diferente (`agente-1`, evento
000004), antes de a ferramenta rodar, e a cópia congelada em `bundle/arquivos/` é um terceiro
exemplar independente. Recomputei os três lados agora, depois da entrega: coincidem. Uma cópia
que se auto-confere não explica coincidência com um valor registrado por outro ator em outro
momento. A explicação rival cai.

Segunda rival, sobre o portão de precedência: *"o executor descreveu `C-073` a partir do resumo
que o bundle lhe deu, não da fonte."* Também cai — as citações batem literalmente com
`REGISTRY.md` linha 204 e com o corpo de `P-008`, inclusive nos números `0.0530`/`0.0264`, que
não aparecem no `REGISTRY.md` e só existem dentro da proposta arquivada.

## O que não caiu

- **A escolha de preparar `LOG_PESQUISA.md` inteiro.** Ataquei-a pelo lado oposto: migrar o
  arquivo inteiro importa para a superfície canônica andaime de um rito em descontinuação. A
  defesa do executor resiste, e resiste por assimetria de reversibilidade — transcrever demais é
  corrigível na fase seguinte, transcrever de menos apaga legado sem rastro, e nenhum digest
  auditaria o recorte depois. Além disso o `motivo` do inventário não é critério normativo da
  tarefa: os critérios de aceitação são, e o 2 exige o arquivo inteiro. Decisão correta.
- **A migração de um documento `populacao: operacional`.** Suspeitei de desvio de escopo, já que
  o objetivo diz *"documentos científicos"*. Medi: 52 das linhas `migrar=sim` de todo o corpus
  são `operacional`. É a norma desta migração, não anomalia desta tarefa.
- **`estado_documental: em_revisao` no cabeçalho preparado.** Testei se era atribuição
  epistemológica disfarçada. Não é: é estado documental, idêntico ao de `CTB-N-001`, linhagem já
  integrada.
- **`0 com declaracao de estado transcrita`.** Confirmado contra as origens: nenhuma das duas
  declara status, rigor ou validade **sobre si mesma**. As duas armadilhas adjacentes
  (`## Estado atual` do lab; `C-094` amarelo) foram corretamente identificadas como declarações
  sobre outra coisa.
- **`npm run research:preflight`** passa: `1462 documentos, 1462 IDs`.

## Decisão sobre a proposta do executor

O executor registrou **uma** proposta, em `outbox/resultado.md` §6 e não em
`outbox/propostas.md` — e conferi que ele estava certo sobre o canal: a allowlist do bundle
lista 5 arquivos e nenhum é `propostas.md`, e
`propor.js listar --task-dir research/tarefas/T-024` retorna **vazio**. É a segunda instância de
`OP-036` (a primeira foi T-033), e vale contá-la como reincidência, não como caso isolado.

**Proposta P1 — "a classificação expressa intenção de curadoria que nenhum papel executa":
recusada como tarefa, convertida em oportunidade.**

1. *Tem critério de morte?* **Não** — traz duas rotas de decisão, nenhuma medição que a faça
   falhar. Não escrevi um por ele: o critério é de quem propõe.
2. *É desta pesquisa?* **Não** — é do fluxo de migração, não do lab de Kummer.
3. *Nasce do resultado?* **Sim** — nasce do conflito medido nesta tarefa, e aponta a linha exata
   do inventário que a pediu.

Duas negativas bastam. **Recusada como tarefa; registrada como `OP-050`**, que é o destino que o
papel manda dar a proposta de outro escopo. O mérito da observação é real e está preservado
integralmente na oportunidade, agora com critério de morte escrito.

## Oportunidades

- **`OP-050`** — campo `motivo` carrega intenção de migração parcial que nenhuma ferramenta
  executa nem registra (proposta P1 do executor, convertida).
- **`OP-051`** — `C-073` confirmado carrega dois expoentes materialmente distintos:
  `O(N^-1.5)` no `REGISTRY.md` contra `O(N^-1.44)` na `P-008` aprovada pelo red team (achado 4).
- Não abri oportunidade para os achados 1 e 2: o 1 é conserto de uma frase na própria auditoria,
  e o 2 já é `OP-041`.
