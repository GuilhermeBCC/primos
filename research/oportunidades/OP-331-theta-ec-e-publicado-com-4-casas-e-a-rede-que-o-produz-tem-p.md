---
id: OP-331
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-090
papel_alvo: curador
criado_em: 2026-08-21
atualizado_em: 2026-08-31
---

# OP-331 — theta_EC e publicado com 4 casas e a rede que o produz tem passo 2.5006e-4 (grade 1.0/3999) ou 2.6676e-4 (grade 0.8/2999): a quarta casa e arredondamento de ponto de rede e duas medicoes em grades diferentes nao sao comparaveis digito a digito

## Oportunidade

Todo `theta_EC` do corpus e publicado com quatro casas decimais e nenhum documento declara
em que grade foi medido, embora a quarta casa seja o arredondamento de um ponto de rede e
nao um digito medido.

## Por que vale

Medido pelo executor de `T-090` (proposta 2 de `outbox/propostas.md`), aceita por `agente-1`
em 2026-08-21 no papel de `revisor-critico`. Texto de quem mediu, verbatim:

> `theta` so pode assumir valores da rede `0.2 + k*(1.0/3999)` (passo `2.5006e-4`) ou
> `0.3 + k*(0.8/2999)` (passo `2.6676e-4`), conforme a grade compilada. Publicar `0.8934`,
> `0.8938`, `0.9149`, `0.9157` com quatro casas sugere resolucao `1e-4`, que o instrumento
> nao tem — a quarta casa e o arredondamento de um ponto de rede, nao um digito medido.
> Consequencia concreta e ja observada nesta tarefa: lidos como se fossem continuos, os
> incrementos das duas trocas dao `+1e-4` e `+5e-4` contra `+4e-4` conjunto, e a leitura
> ingenua inventa um termo de interacao de `-2e-4` que **nao existe** (`T-090` §5.1). Duas
> medicoes de `theta` feitas em grades diferentes nao sao comparaveis digito a digito, e
> nenhum documento do corpus que cita `theta_EC` declara em que grade foi medido. O ganho e
> que comparacoes futuras entre valores de `theta` passem a carregar a grade e o passo; o que
> se perde ao nao fazer e que separacoes da ordem de um passo continuem sendo lidas como
> efeito. Nao se confunde com `OP-318`/`OP-198`, que sao sobre o **teto** da grade saturando
> o `theta` RAW: aqui o defeito e o **passo**, atinge o `theta` LINEAR, que para em minimo
> interior, e por isso nao e alcancado por aquelas duas.

Conferido de forma independente pelo revisor em `RC-T-090`: os quatro valores de 10⁹ sao
pontos exatos das duas redes (`k = 2773 → 0.8934234`, `2225 → 0.8935312`,
`2775 → 0.8939235`, `2226 → 0.8937979`), e a 10⁶ os dois `0.9149` que a propria entrega le
como iguais sao `0.9149287` (rede original) e `0.9148716` (rede de `m2_ec_fast`) — diferentes
em `5.7e-5`.

## Custo estimado

Baixo por documento, medio no agregado: e uma anotacao de procedencia (grade e passo) ao
lado de cada `theta_EC` publicado, mais a decisao de quantas casas manter. Nao exige corrida
nova; exige varrer o corpus por `theta_EC`.

## Critério de morte

Morre se, varrendo os documentos do corpus que publicam `theta_EC` com quatro casas, todos
tiverem sido produzidos pela **mesma** grade — porque entao a quarta casa, ainda que nao seja
digito medido, e ao menos comparavel entre eles e nao ha leitura falsa a corrigir.

## Busca de duplicata

Buscado em `research/oportunidades/` por `resolucao do instrumento`, `4 casas`,
`quatro casas`, `quantiz`, `passo da grade`. Unico acerto anterior: `OP-198`, que mede o
**teto** (`theta_RAW = 1.200` e o extremo de `alpha ∈ [-0.3, 0.7]`) — defeito de clamp no
RAW, nao de passo no LINEAR. `OP-318` mede o mesmo teto (`OP-324` ja registra que as duas
sao a mesma medicao). `OP-319` mede ambiguidade de arredondamento na leitura de igualdade
entre documentos, nao a resolucao do instrumento que produziu os digitos. Nenhuma duplicata.

## Decisão

Aceita em 2026-08-31, bloqueada por razão real. Confirmei o achado de novo: `theta_EC` segue
publicado com quatro casas sem grade/passo declarados em pelo menos
`research/entregas/T-014-retratacoes.md:47` e nas três linhagens `PSQ-resultados-m2-ec-*`; a
varredura do corpus por `theta_EC`/`θ_EC` devolve 36 documentos, e a maioria é `eventos/`
(imutável — protocolo de histórico §1), `tarefa.md` (projeção do fluxo de eventos, mesmo
isento) ou `manifesto-montagem.md` (projeção regenerável) — não editáveis a mão sem violar a
própria norma que os isenta de histórico.

O conserto real que o achado pede não é uma edição pontual: é (1) varrer todo o corpus editável
e anotar grade+passo ao lado de cada `theta_EC` publicado, e (2) **decidir quantas casas
decimais o corpus mantém daqui para frente** — uma norma de apresentação que vale para todo
resultado quantizado futuro, não só os quatro valores que `T-090`/`RC-T-090` mediram. Essa é
exatamente a pergunta que o papel `curador` responde (`research/governanca/papeis/curador.md`
§2: objeto próprio, não cabe num ciclo, critério de encerramento formulável — sequência de
anotações que se informam ao longo do corpus, não um conserto único). Este lote não autoriza
criar tarefa nem lab (`labs.js`/`planejar.js` fora de escopo), e decidir sozinho, sem o rito do
curador, a política de casas decimais do corpus inteiro seria arrogar uma decisão de escopo que
a norma reserva a outro papel.
