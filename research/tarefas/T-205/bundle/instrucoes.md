---
id: bundle:cac3b085-4c76-4f9e-b26e-7582fe371c0b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:cac3b085-4c76-4f9e-b26e-7582fe371c0b
---

# Instrucoes

Oportunidades de origem: research/oportunidades/OP-772-*.md e research/oportunidades/OP-774-*.md. As duas sao precondicao da instalacao que T-199 (criada) faz; T-199 nao as cobre (lido o objetivo dela em 2026-09-24). Entradas: research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js (o gate), research/ferramentas/preparar-linhagem.js (writeFileSync em 353, registrarPropriedade), research/ferramentas/recertificar.js (writeFileSync em 132), research/migracao/propriedade.md linha 712 (`grep -n "Hash legado"`, 2026-09-24). Saidas na outbox: (1) fixture por escritor, rodada contra o gate corrigido, com comando e saida; (2) texto novo da linha 712 e a entrada de propriedade.log.md correspondente, como proposta — a escrita no ledger e de quem instala T-199, no mesmo ato. NAO fazer: nao instalar o gate de T-186 (e T-199); nao escrever em research/migracao/propriedade.md nem nos escritores; nao mudar a obrigatoriedade das colunas. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

### Montagem (etapa 0, por agente-3, 2026-09-25)

Montado por `agente-3` sobre o commit `8f104def8ae58060d79ff626210f2ac5f4b17f5e` (`git log -1 --format=%H` no
instante da montagem). Classe `plataforma`: o objeto e codigo de escrita do ledger e uma linha de norma, nao
claim. Portao de precedencia (papel secao 0.2): **nao se aplica** — a tarefa nao afirma novidade cientifica.

#### 1. Objetivo (unico, da tarefa)

Medir, numa copia isolada do repositorio, se os dois escritores de `research/migracao/propriedade.md` fora de
`migrar.js` — `preparar-linhagem.js` (`registrarPropriedade`, linha 353 do congelado; caminho sem `--destino`
e caminho `aplicar`) e `recertificar.js` (linha 132 do congelado) — podem gravar linha que o
`validateOwnership` de `propriedade-corrigido.js` (T-186) recuse; e redigir, como proposta, o texto novo da
linha de `## Regras da tabela` (hoje linha 712: "`Hash legado` usa SHA-256 hexadecimal quando `Origem legada`
for informada") e a entrada correspondente de `propriedade.log.md`.

#### 2. Entradas (todas em `arquivos/`)

- `research/tarefas/T-186/outbox/codigo/propriedade-corrigido.js` — o gate (T-186 `concluida`: imutavel);
- `research/ferramentas/propriedade.js` — o gate vigente (controle);
- `research/ferramentas/preparar-linhagem.js`, `research/ferramentas/recertificar.js` — os objetos medidos;
- `research/migracao/propriedade.md` e `research/migracao/propriedade.log.md` — o ledger e seu historico
  (formato de entrada do log para a proposta);
- `OP-772`, `OP-774` — origem; `RES-T-186` e os pareceres `RC-T-186` e `RC-T-186-r2` — contexto do gate;
- `research/tarefas/T-199/tarefa.md` — a instalacao que esta tarefa precede (estado `criada` na montagem).

#### 3. Como medir (o instrumento)

Copia isolada do repositorio no subdiretorio proprio de scratchpad (`<scratchpad>/agente-3-T-205/`), no `HEAD`
do momento, conferindo que o `sha256` dos arquivos do bundle bate com a copia (divergencia declarada antes de
qualquer resultado). As duas ferramentas resolvem `PROJECT_ROOT` por `__dirname`, entao rodadas na copia so
escrevem na copia. Rodar a copia e usar o instrumento, nao ler fonte fora do bundle. Nunca rodar escritor nem
trocar arquivo no diretorio real do repositorio.

#### 4. Criterios de aceitacao (cada um com comando e saida na entrega)

1. **Escritor `preparar-linhagem.js`, caminho canonico (sem `--destino`).** Fixture minima na copia (uma
   origem legada existente, lista JSONL com `migrar: sim`), rodar, e passar o ledger resultante no
   `propriedade-corrigido.js` (CLI `node propriedade-corrigido.js <propriedade.md> <raiz>`). Publicar a linha
   gravada e o `ok`/`issues`.
2. **Escritor `preparar-linhagem.js aplicar`.** Mesmo, pelo caminho `--destino` + `aplicar`. Se o caminho
   `aplicar` nao passar por `registrarPropriedade`, dizer por qual funcao ele escreve.
3. **Escritor `recertificar.js`.** Fixture em que uma origem mude (na copia), rodar a recertificacao e passar
   o ledger no gate corrigido. Publicar a linha antes/depois e o `ok`/`issues`.
4. **Tentar refutar o "grava sempre as duas".** Para cada escritor, dizer por leitura do codigo congelado de
   onde vem cada coluna e montar ao menos uma fixture adversarial (por exemplo, entrada sem origem, origem
   vazia, digest ausente) — se a ferramenta a aceitar e gravar coluna vazia, a OP-774 sobrevive; se recusar
   antes de gravar, dizer com que mensagem. O zero ("nenhum caminho grava vazio") so vale com o denominador
   declarado (quais caminhos foram exercitados).
5. **Controle.** Ao menos uma linha sem `Hash legado` inserida a mao na copia tem de ser RECUSADA pelo gate
   corrigido (e aceita ou nao pelo vigente, publicar) — sem isso o gate nao foi exercitado.
6. **Proposta de norma.** Texto novo da linha 712 que nao admita linha sem `Origem legada` nem sem `Hash
   legado` (criterio de morte, ramo 2), e a entrada de `propriedade.log.md` no formato da tabela congelada,
   como **proposta** em `resultado.md` — nao escrever no ledger. Conferir que o texto novo nao contradiz as
   outras linhas de `## Regras da tabela` (por exemplo, a de `Hash legado` informativo em `legado`).
7. **Ramo 3 do criterio de morte.** No instante da entrega, `grep -n "quando .Origem legada. for informada"
   research/migracao/propriedade.md` e leitura fora do bundle; o executor registra a saida desse comando
   rodado na copia isolada (que reflete o `HEAD`), e declara que e a copia.
8. **Suite.** `npm test` e `npm run research:preflight` rodados na copia depois da medicao, com a saida.
9. Fechar com o que mediu, o que nao mediu, o limite do que afirma, e a pergunta de transferencia (papel
   secao 8).

#### 5. Criterio de morte (pre-registrado, copiado da tarefa)

Falha se a outbox nao trouxer, com comando e saida, a rodada de `preparar-linhagem.js` e de `recertificar.js`
sobre fixture contra o gate corrigido de T-186; ou se a redacao proposta para `## Regras da tabela` ainda
admitir linha sem `Origem legada` ou sem `Hash legado`; ou se, no instante da entrega, o `grep` acima nao achar
a linha.

#### 6. Oportunidades que a ordem trouxe

`OP-786` (subator null para pai fora do padrao de nome), `OP-784` (formula de c3 no lab sato-tate) e `OP-785`
(outbox de T-198): lidas pelo titulo na montagem, sem relacao com escritores do ledger; nao entram.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
