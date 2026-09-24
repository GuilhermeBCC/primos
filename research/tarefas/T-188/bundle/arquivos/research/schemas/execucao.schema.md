---
id: research.schemas.execucao.v1
tipo_documento: governanca.norma
estado_documental: arquivado
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-09-10
---

# Schema canônico de execução de grafo de solução

**Autor intelectual:** Guilherme Farias Lima

> **Arquivado em 2026-09-10 por `T-181`.** O registro que este schema descreve deixou de ter produtor: o driver e a copia congelada do motor que o geravam foram removidos do repositorio por ordem do dono. O corpo abaixo fica como registro; os wikilinks para os arquivos removidos viraram caminho em codigo, sem outra mudanca, para nao acusar link morto.

Aplicável a `tipo_documento: investigacao.execucao`.

Uma execução é o registro de **uma** pergunta levada ao motor de grafo de solução
congelado em `research/ferramentas/harness/` (origem, digests e comando de
conferência em `research/ferramentas/harness/PROVENIENCIA.md`). O motor decide se
um destino **segue de um corpus declarado por métodos citados**, e separa "provei
que não há caminho" — `search_exhaustive: true` com
`termination_reason: frontier_exhausted` — de "desisti".

O documento é escrito por `node research/ferramentas/execucoes.js nova`, nunca à
mão: todo digest do front matter vem do `saida/resumo.json` da própria corrida, e
digest transcrito por humano é digest que ninguém confere.

## Front matter obrigatório

```yaml
---
id: HX-<NNNN>
tipo_documento: investigacao.execucao
estado_documental: <rascunho|em_revisao|ativo|final|substituido|arquivado>
autoria: Guilherme Farias Lima
lab: LAB-<ID do lab que fez a pergunta>
gatilho: <encerrar|auditar_cadeia|antes_de_gastar|controle>
par_de_controle: <HX-NNNN | pendente>
revisor_da_entrada: <ator, obrigatoriamente diferente de quem escreveu a entrada>
status: <plan_found|no_verified_path>
search_exhaustive: <true|false>
termination_reason: <razão de parada devolvida pelo motor>
toca_conjectural: <true|false>
run_id: <run id do relatório>
input_sha256: <digest do problema montado>
contract_sha256: <digest do contrato origem-destino>
motor_sha256: <engine_sha256 dos três ENGINE_SOURCES>
verdict_epoch: <inteiro>
medido_em:
  - <caminho relativo ao raiz do projeto>@<sha256 truncado em 12>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`medido_em` é a aferição de `research/ferramentas/evidencia.js`, com os vereditos
`intacto | movido | sumido | sem_base`. Declara os quatro artefatos versionados da
corrida — `entrada/entrada.json`, `entrada/problema.json`, `entrada/contrato.json`
e `saida/resumo.json`. **Não** declara `relatorio.json`: é derivado, gitignorado e
regenerável, e um digest sobre arquivo que não está no repositório aferiria sempre
como `sumido` em qualquer clone.

## Vocabulários fechados

### `gatilho` — por que esta corrida foi paga

| valor | quando |
|---|---|
| `encerrar` | decidir se o corpus declarado já estabelece o objeto do lab, e o lab pode fechar |
| `auditar_cadeia` | conferir se uma cadeia já escrita se sustenta sobre as citações que ela alega |
| `antes_de_gastar` | antes de comprar computação ou tempo, perguntar se o destino já segue do que está publicado |
| `controle` | o par deliberado de outra execução, com uma escolha de modelagem trocada de propósito |

**`nomear_fronteira` não existe, e a ausência é medida.** O proponente do motor é
determinístico e só oferece passo que um método declarado sustenta — logo nunca
propõe passo que falhe, e portanto **nunca gera obstáculo**. No piloto de
2026-08-26, duas corridas terminaram em `frontier_exhausted` com **zero**
obstáculos. `blocking_frontier` vazio significa "nenhuma rota declarada", não
"achei o que falta". Nomear o que falta exige um proponente que TENTE, e isso hoje
quer dizer modelo de linguagem, com custo e com o corpus inteiro exposto. Nenhum
documento desta classe promete `blocking_frontier`.

### `status`

`plan_found` | `no_verified_path`.

**`plan_found` sozinho engana.** A regra do motor é evidência **não-vazia**, não
evidência boa: no piloto, uma corrida chegou ao destino por um único passo marcado
`conjectural:` e o motor aceitou. Por isso `toca_conjectural` é campo próprio do
front matter, e a projeção
`research/projecoes/execucoes.md` marca `plan_found ⚠` toda linha em que ele é
verdadeiro. `plan_found` com `toca_conjectural: true` nunca é lido igual a
`plan_found` limpo.

**A forma de `citation:` e o que é conferido dela, atualizado desde `T-135`.**
Até 2026-08-31 o motor nunca abria o arquivo citado — `caso.json` com citação
para linha errada, ou para arquivo inexistente, produzia `plan_found`
idêntico (`OP-526`,
[[research/oportunidades/OP-526-o-harness-carrega-a-citacao-pelo-caminho-e-nunca-abre-o-arqu.md]]).
Isso mudou: `motor.py:355` fixa a gramática —

```
citation:<caminho>[#L<a>[-L<b>]]
```

— `<caminho>` relativo à raiz do projeto, e o sufixo `#L<a>-L<b>` opcional (sem
ele, o arquivo inteiro conta como corpus do método). `conferir_citacoes`
(`motor.py:440`) roda **na porta**, antes de o motor ver o problema, e
**RECUSA** — não avisa — quando: o arquivo citado não existe; `a < 1`;
`a > b` (intervalo invertido); ou `b` passa do fim do arquivo. Referência que
não começa com `citation:` (ex. `claim:0`, gerada pelo próprio motor) não
passa por esta conferência. Recusa aqui aborta a corrida com código de saída
`2`, antes de qualquer custo do motor.

Depois de `T-135` veio a Camada 1 (`conferir_numeros`, `motor.py:371`,
também na porta): todo número com 2+ dígitos que aparece no `efeito` de um
método tem de aparecer em alguma citação **daquele mesmo método** — presença
de dígito, comparação de string, determinística, sem modelo de linguagem.
Um método pode declarar `numeros_nao_conferiveis: "<motivo>"` para escapar
desta camada com o escape auditável na saída.

**O que continua NÃO garantido, e é o limite que segue de pé:** nem a
conferência de existência nem a Camada 1 conferem que a linha citada
**sustenta** o efeito declarado — número certo em contexto errado passa, e
negação passa igual. A única propriedade adicional que o motor mede é
presença (de arquivo, de intervalo, de dígito), nunca sentido. Julgar sentido
exige leitor — hoje isso quer dizer modelo de linguagem, com custo por
corrida e com o corpus exposto — e está fora de propósito deste driver
determinístico. Registrado em
[[research/oportunidades/OP-536-conferir-existencia-da-citacao-nao-confere-sentido-e-esse-de.md]].

**O veredito é invariante à verdade do `efeito` declarado — o critério é sempre
uma frase que o próprio autor da entrada escreveu.** Em `motor.py:216-236`
(`ProponenteCorpus.structured`) a aplicabilidade de um método é
`set(pre) <= set(afirmado)` e o avanço é comparação de **strings**; o
`criterio` da entrada vira `success_criteria` do problema
(`motor.py:150-168`), e o último método declarado tem esse mesmo texto como
`efeitos`. Medido em `RC-T-126`: trocando a forma fechada verdadeira de um
caso por uma fórmula inventada e falsa, nos dois lugares em que ela aparece
(o efeito do passo e o `criterio`), o motor devolveu saída **idêntica** —
`plan_found`, mesmos passos, mesmo `toca_conjectural`, mesmo auditor.
Nenhuma aritmética é avaliada; fechar o destino é reencontrar a própria
frase. Registrado em
[[research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md]].

### grau de leitura, em `## Corpus declarado`

`integral | trecho_citado | abstract | nao_lido`.

O gerador escreve `a_declarar` em cada item, e `a_declarar` é recusa de registro,
não neutralidade: quem não diz o grau está declarando corpus sem dizer o que leu.

## Seções obrigatórias

- `## Pergunta` — enunciado, destino e critério de sucesso, como foram dados ao motor;
- `## Corpus declarado` — **um item por afirmação do corpus, cada um com o grau de leitura**;
- `## Decisões de modelagem` — ver abaixo; é a seção que existe por causa de um defeito medido;
- `## Resultado` — status, exaustividade, caminho com as referências de cada passo;
- `## Limitações`;
- `## Proveniência e reprodução` — comando, entrada congelada, selo do motor, autor e revisor.

## `## Decisões de modelagem`, e por que ela é obrigatória

**A modelagem decide o veredito, e o auditor independente não pega.** Demonstrado
em 2026-08-26: trocando **uma string** da entrada — de
`"C4-parcial: entropia aplicada a classes de gaps"` para
`"C4: quantidade informacional equivalente a H(G) - H(G|assinatura)"` — o mesmo
corpus saiu de `no_verified_path`/`frontier_exhausted` para `plan_found` com quatro
passos, todos com `citation:` e `toca_conjectural: false`. **O auditor aprovou as
duas.** Ele confere consistência interna do relatório; não confere se a redação
representa a fonte com fidelidade.

Daí as duas exigências, que são controle humano e não têm substituto mecânico:

1. `revisor_da_entrada` é **obrigatório** e tem de ser ator **diferente** de quem
   escreveu a entrada. `execucoes.js nova` recusa sem revisor, e recusa revisor
   igual ao autor;
2. cada escolha de redação que foi carga — como um efeito foi nomeado, o que uma
   pré-condição exigiu, o que ficou de fora do corpus — é escrita nesta seção, por
   extenso. É ali que o veredito se decide.

## `par_de_controle`

Presente e não-vazio em todo documento desta classe. Aceita `HX-NNNN` quando o par
já existe, e `pendente` enquanto a corrida de controle não foi feita. A guarda de
`validar.js` é piso, não prova: ela obriga a **responder** sobre o controle, e não
estabelece que ele exista. Execução sem par ainda é execução de uma redação só, que
é exatamente o modo de falha da seção anterior.

## Condicionais

- `status: plan_found` com `toca_conjectural: true` exige que `## Resultado` diga
  qual passo é conjectural e que `## Limitações` conserve a ressalva. Não é
  confirmação de claim;
- `search_exhaustive: true` só se lê como "não há caminho pelo corpus declarado"
  quando `termination_reason` é `frontier_exhausted`;
- `motor_sha256` diferente do digest de hoje suspende o veredito até re-execução —
  ver o passo 3 de "Atualizar" em `research/ferramentas/harness/PROVENIENCIA.md`.
  `execucoes.js aferir` é quem faz essa comparação;
- nenhum documento desta classe converte `plan_found` em claim confirmado.
  `PASSOU` não é prova — princípio 4 do [[research/MANIFESTO.md]].
