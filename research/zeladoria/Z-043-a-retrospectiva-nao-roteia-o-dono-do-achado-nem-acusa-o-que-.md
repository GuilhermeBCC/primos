---
id: Z-043
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/retrospectiva.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Z-043 — a retrospectiva nao roteia o dono do achado nem acusa o que piorou: papel_alvo existe e nao e passado na emissao, e pioraram sai como numero sem nomear a medida

## O que esta errado

Dois defeitos no mesmo arquivo, os dois achados por revisão adversarial em 2026-09-02, e os dois pequenos porque **a metade cara já está construída**.

**1. O dono do achado não é endereço.** `createOpportunity` (`oportunidades.js`) aceita `papelAlvo`, recusa caminho, recusa papel aposentado e exige documento em `research/governanca/papeis/`; `despertar.js` roteia a oportunidade ao ator pelo campo `papel_alvo`. A retrospectiva **não passa o campo**: `emitir()` escreve o dono em prosa, dentro da seção `porque` ("Dono nomeado pela medicao: ..."), e a oportunidade nasce sem rota.

Dos 12 achados, só 4 declaram um dono que é nome de papel válido (`planejador`, `diretor`, `curador`). Os outros são frases: *"quem cria a tarefa: planejador ou diretor"* (4 achados), *"quem formula a tarefa"*, *"quem consegue produzir o artefato"*, *"diretor do lab"*, *"planejador e diretor"*, *"curador e diretor"*. Ninguém acorda como "quem consegue produzir o artefato".

**2. O acúmulo é medido e jogado fora.** `medirEncerrados` compara os contadores de hoje com os da retrospectiva anterior (marcador `<!-- medidas ... -->`) e já separa o que caiu do que subiu. O que caiu vira tabela nomeada; **o que subiu vira só um número** (`pioraram`), e a projeção imprime "N medida(s) subiram" sem dizer quais. Nenhum dos 12 achados lê `m.encerrados`, então crescimento de passivo nunca vira achado.

O custo disso está medido: **`bloqueios-abertos` disparou em 23 de 23 retrospectivas**, de 2026-08-12 a 2026-09-01, com o contador indo de 3 para 37 — e nenhuma rodada acusou o crescimento. A retrospectiva sabia o número em cada rodada e nunca disse "isto está piorando".

## O menor conserto

Duas mudanças em `research/ferramentas/retrospectiva.js`, mais os testes.

**1.** Cada achado ganha `papel_alvo` com um papel **válido e único** (a prosa do `dono` fica, porque explica a escolha). `emitir()` passa `papelAlvo` a `createOpportunity`. Onde o dono hoje nomeia dois papéis, escolher o que executa o **ato**, não o que tem opinião:
`bloqueios-abertos` → `revisor-critico` (é quem fecha parecer, por `resolver`/`retirar`);
`criterio-decorativo`, `ma-formulacao`, `fila-parada`, `gargalo-*`, `vazao-gargalo-trocou`, `regra-do-vazio` → `planejador` (é quem cria tarefa a partir da fila);
`falha-nao-absorvida`, `labs-sem-objeto` → `diretor`; `op-para-lab`, `funil-de-pesquisa-seco` → `curador`.

**2.** `medirEncerrados` devolve `pioraram` como **lista** (`chave`, `rotulo`, `antes`, `agora`, `alta`), a projeção nomeia cada uma, e nasce o achado `passivo-crescendo` quando o número de medidas que subiram cruzar o limiar. Severidade `media`, para emitir oportunidade.

**Risco declarado, e ele é real:** `emitir()` deduplica por chave contra oportunidades não encerradas, e `OP-018` (de `bloqueios-abertos`, 12/ago) está aberta desde então — enquanto ela não fechar, aquela chave não emite de novo. O achado novo tem a mesma trava. Ele **não** conserta o laço de melhoria; só torna visível, com nome, a medida que está subindo. Fica escrito no código para ninguém confundir uma coisa com a outra.

**Verificação:** teste de que `emitir()` grava `papel_alvo` no front matter da oportunidade criada e que ele passa pela validação de `createOpportunity`; teste de que todo achado declara `papel_alvo` existente em `research/governanca/papeis/` (falha se alguém acrescentar achado sem rota); teste de que `pioraram` nomeia as medidas e que o achado dispara no limiar. O teste existente de `encerrados` afirma `pioraram === 1` e muda junto, porque o contrato é que muda. `npm test` e `validar.js` verdes.

## Correção posterior — 2026-09-02, revisão adversarial

Três afirmações desta rodada foram derrubadas por medição. O texto acima fica como foi escrito;
o que vale é o que segue.

**1. "A emissão estava morta por 20 dias" — FALSO como enunciado.** O defeito de `classe` era real
e a chamada teria lançado, mas **ninguém chamava `--emitir`**: nenhum script de `package.json`,
nenhum protocolo, nenhum arquivo de papel e nenhuma rotina agendada passam a flag. A única rodada
que já a usou foi a de 2026-08-12, que a implementou. O defeito era **latente**, não manifesto.
A frase honesta: *"o `classe` faltando teria derrubado a emissão na primeira chamada — chamada que
nunca veio depois de 12/08."* O defeito maior, e que este item não tocou, está em `OP-569`:
a emissão não está no ciclo de ninguém, e consertar `classe` sem ligá-la não faz nascer uma OP.

**2. "Derrubava a emissão inteira" — forte demais.** Existem dois achados de `tipo: registro`
emitíveis, e um deles (`labs-sem-objeto`) é precedido só por defeitos — poderia nascer antes do
throw se nenhum dos anteriores disparasse. Medido nas 22 rodadas sob o campo obrigatório: o throw
seria alcançado em **14**; nas outras 8 a emissão produziria zero por severidade e deduplicação,
sem defeito nenhum. E "23 retrospectivas" é **21 a 22** — a de 12/08 é anterior à exigência.

**3. "A deduplicação por chave é a jusante, não a causa" — INVERTIDO.** No laço, o `continue` da
dedup roda **antes** de `criar`. As duas causas são independentes e agem sobre conjuntos disjuntos:
o `classe` abortava todas as chaves; a dedup trava só as que têm OP viva — hoje uma,
`bloqueios-abertos`, presa em `OP-018` desde 12/08. **Consertar `classe` em 13/08 não teria feito
`bloqueios-abertos` emitir.** Este item não reescreveu o diagnóstico anterior: acrescentou um
segundo defeito, independente e mais barato.

**4. Dois `papel_alvo` estão errados, e um deles contradiz o que este mesmo ator escreveu um commit
antes.** `bloqueios-abertos` foi para `revisor-critico`, mas `revisor-critico.md` não menciona
`resolver` nem `retirar` — é exatamente o que `OP-566` mediu 24 h antes ("um ato que ninguém é
mandado fazer"). E `funil-de-pesquisa-seco` foi para `curador`, quando o ato que falta é **produzir
oportunidade de pesquisa**, que é do `diretor` por contrato. Corrigidos em `Z-044`.

**5. O achado `passivo-crescendo` nasceu sobre um caminho morto.** `medidasAnteriores` usa `match`
não-global e captura a **primeira** ocorrência de `<!-- medidas ... -->`; três das quatro projeções
com marcador contêm antes a prosa literal que a própria ferramenta imprime quando não há base.
Resultado: `valores` vazio, não-nulo, e toda medida pulada. **`pioraram` nunca foi não-vazio em
produção**, e o limiar foi calibrado sobre algo que nunca rodou. Corrigido em `Z-044`.

**6. São 13 achados, não 12.** O teste passa porque assere `>= 12`.

Sustentam-se: o defeito de `classe` é real e o throw foi provado; `nao-classificada` é a escolha
certa (21 dos 21 usos no acervo são defeito novo, e `propor.js` manda usá-la assim); a injeção de
dependência não mudou produção; e a divisão com `OP-568` é honesta.
