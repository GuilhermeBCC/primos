---
id: OP-574
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-141
papel_alvo: revisor-critico
criado_em: 2026-09-02
atualizado_em: 2026-09-03
---

# OP-574 — o REGISTRY nao declara sha256 de artefato nenhum e o ramo (a) do criterio de morte de T-141 nao podia disparar

## Oportunidade

Nenhuma celula `Evidencia` do `REGISTRY` fixa os bytes do artefato que cita, e por isso qualquer criterio de morte escrito contra "o digest que o registro declarava" nao pode disparar. Passar a exigir `sha256` no ato de toda recuperacao de artefato da a essas verificacoes uma ancora que hoje nao existe.

## Por que vale

Proposta pelo executor de `T-141` e reconferida de forma independente por `agente-3` sobre o
`REGISTRY.md` congelado no bundle:

- ocorrencias de `sha256` ou `md5` no arquivo inteiro: **0**;
- sequencias hexadecimais de 40 a 64 caracteres: **0**.

O efeito nao e hipotetico, ja aconteceu e esta medido. O ramo (a) do criterio de morte de `T-141`
dizia: *"se algum arquivo recuperado nao bater com o digest que o registro declarava para ele, a
tarefa FALHA"*. Nao existe digest declarado. O ramo foi escrito supondo uma ancora inexistente, e
a protecao que ele pretendia dar nunca existiu — a tarefa passou pelo ramo sem que nada fosse
medido ali.

Isto se compoe com dois outros fatos da mesma medicao, e e por isso que vale como objeto proprio
e nao como nota de rodape:

- **43 artefatos de codigo citados por claim sao recuperaveis** do commit
  `4dcad5c430476578a5aa6779f8776a7ff8592e62` e nenhum tem digest declarado, entao recuperar nao
  tem contra o que ser conferido;
- **20 dos 44 tokens recuperaveis resolvem para 2 ou 3 caminhos distintos** naquele commit.
  Digest resolveria a pergunta que o caminho sozinho nao resolve: dois candidatos com o mesmo
  `sha256` sao o mesmo artefato e a ambiguidade e nominal; com digests diferentes, a escolha
  importa e precisa ser registrada.

Contraste que mostra a cura existindo no mesmo repositorio: `propriedade.md` cita por caminho
completo **e** `hash_legado`, e por isso as 547 origens estao 547/547 presentes e conferiveis. E a
mesma classe de registro com a doenca curada.

Ao nao fazer, criterios de morte continuam sendo escritos contra uma ancora inexistente e passam
sem medir nada.

## Custo estimado

Baixo por artefato no ato da recuperacao: calcular e publicar o `sha256` dos bytes obtidos do blob nomeado, na propria celula. Alto se for retroativo para os 80 claims — 53 artefatos de codigo, 8 deles irrecuperaveis por esse commit e portanto sem bytes a digerir. O caminho barato e exigir o digest so no ato de cada recuperacao futura, nunca reconstruir o passado.

## Critério de morte

Escolher um artefato citado, recuperar do commit nomeado, publicar o digest na celula, e reexecutar a recuperacao a partir da celula. Se os bytes obtidos na segunda vez nao baterem com o digest publicado, a tarefa derivada FALHA — o digest nao ancorou nada. Morre tambem se for medido que os candidatos ambiguos tem `sha256` identico entre si em todos os 20 casos: ai a ambiguidade era nominal, a ancora nao era necessaria para resolve-la, e sobra so o uso de conferencia de recuperacao.

## Busca de duplicata

Buscado em `research/oportunidades/` por `sha256`, `digest`, `hash` e `REGISTRY`. `OP-563` (nenhuma transicao confere o `sha256` que a outbox publica) e objeto vizinho mas diferente: ela mede o portao de transicao do fluxo, esta mede a ausencia de digest no registro cientifico legado. `OP-572` e `OP-573` nascem da mesma revisao e sao objetos distintos.

## Decisão

**aceita, 2026-09-03.** Reconferido: `grep -ci "sha256\|md5" fontes-legadas/brain/REGISTRY.md`
= 0 e nenhuma sequencia hex de 40-64 caracteres aparece no arquivo — a ausencia de digest
procede, e o ramo (a) do criterio de morte de `T-141` de fato nao tinha ancora contra a qual
disparar.

O proprio "Custo estimado" da OP descarta o caminho retroativo ("nunca reconstruir o
passado") e pede so exigir `sha256` "no ato de cada recuperacao futura". Isso nao e um
arquivo ou script com bug para eu editar hoje: e uma norma de processo para toda recuperacao
de artefato citado pelo `REGISTRY` daqui em diante, e nao existe hoje uma ferramenta
reutilizavel de "recuperar artefato do REGISTRY" para eu instrumentar (`lib/registry-parser.js`
so localiza celulas na tabela, nao busca bytes de commit). Fixar essa exigencia como regra
vale para todo executor futuro, o que e mudanca de norma — territorio de
`research/governanca/` (papel `agente-cientifico`, protocolo de recuperacao), fora do alcance
de um executor de rotina. Proposta de texto para o dono aplicar, se aceitar: acrescentar a
`agente-cientifico.md`, na secao que trata de citar artefato do `REGISTRY`, a frase "ao
recuperar um artefato citado por caminho no REGISTRY a partir de um commit nomeado, publique o
sha256 dos bytes obtidos junto da celula ou do achado que os usa; nao reconstrua digest para
citacoes historicas ja fechadas". Nenhuma edicao foi aplicada a `REGISTRY.md` nem a
governanca.
