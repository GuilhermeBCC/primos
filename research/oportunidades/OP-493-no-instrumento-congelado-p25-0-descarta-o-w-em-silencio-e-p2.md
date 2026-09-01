---
id: OP-493
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-118
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-493 — no instrumento congelado p25=0 descarta o W em silencio e p25=0,1 faz dele o argmax: a distancia entre ser ignorado e ser escolhido e um decimo de hora

## Oportunidade

O tratamento de um `W` sub-amostrado e **oposto** dos dois lados de uma fronteira que ninguem
escolheu: `calcularQ` devolve `Infinity` quando `p25` e exatamente zero e `ordenarPor` filtra
por `Number.isFinite`, entao esse `W` sai da ordenacao e **nao pode ser argmax**; quando `p25`
vale `0,1` — o menor valor nao nulo que `horas()` produz — o mesmo `W` recebe `Q` entre `48` e
`88` e **vira argmax**. A fronteira cai onde o arredondamento a cair: a duracao ser menor ou
maior que 3 minutos.

## Por que vale

**Medido.** `RES-T-118` secao 7.1 mede o lado `0,1`: `S12` (`Q = 88,0000`), `S13` (`79,2500`) e
`S14` (`48,0000`) tem `p25 = 0,1000` e os tres argmax sao inadmissiveis por `C1` — isto e, as
tres **entram** em `POS_Q` e sustentam 3 das 12 grades da intersecao. `RES-T-114` secao 7.4 e
`RES-T-118` secao 7.2 registram que a borda `Infinity` **nunca ocorreu** nas 25 grades, entao
isto ainda nao produziu numero errado — e por isso e **passivo** e nao regressao.

As duas situacoes descrevem a mesma janela fisica: uma janela sub-amostrada com fechamentos
quase instantaneos. O que as separa nao e uma propriedade do dado, e sim `horas()` arredondar
para `0,0` ou para `0,1`.

O ganho concreto: quem consertar o piso — `T-120`, criada nesta revisao — vai mudar exatamente
essa fronteira, e precisa saber que ela e uma **descontinuidade** e nao um limite suave. Uma
resolucao mais fina torna `p25 = 0` **mais** provavel, nao menos, e o conserto do piso pode
ativar em silencio o ramo `Infinity` que nunca rodou em 25 grades.

O que se perde ao nao fazer: `T-120` roda com a resolucao a 3 casas, o ramo `Infinity` ativa
pela primeira vez, e a queda de grades sera lida como efeito da resolucao quando for efeito de
uma convencao de borda que nunca foi exercida.

## Custo estimado

**Baixo para instrumentar, medio para decidir.** Contar os pares `(grade, W)` com `p25 = 0` sob
resolucao fina custa o mesmo replay determinista (0,3 s). Decidir qual dos dois tratamentos e o
correto e normativo e nao e medicao: `Infinity` como "dispersao infinita, logo o maior" e
`Infinity` como "indefinido, logo fora" sao leituras defensaveis e opostas.

## Critério de morte

Se, sob a resolucao de 3 casas de `T-120`, nenhum par `(grade, W)` das 25 grades produzir
`p25 = 0`, entao a descontinuidade continua nao exercida mesmo no regime que a torna mais
provavel, e a tarefa derivada **falha** por medir uma borda que o dado nao alcanca.

## Busca de duplicata

Buscado em `research/oportunidades/` por `Infinity`, `borda`, `p25` e `descartado`.
Relacionada e NAO duplicata: `OP-491` caracteriza o **herdar** do piso pelo estimador; esta e
sobre a **fronteira** entre descartar e escolher. `T-120` mede a resolucao; nenhuma das duas
decide qual tratamento de `p25 = 0` e o correto.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado (a propria oportunidade
declara ser passivo, sem numero errado hoje). O que falta e uma decisao normativa entre dois
tratamentos defensaveis e opostos para `p25 = 0` (`Infinity` como "dispersao infinita, logo o
maior" versus "indefinido, logo fora") — a propria oportunidade classifica isso como "medio para
decidir... e normativo e nao e medicao", explicitamente fora de medicao/replay. `T-120`, a tarefa
que mudaria a fronteira ao afinar a resolucao de `horas()`, esta `devolvida` e tem papel e lease
proprios; nao e decisao nem escrita de quem executa fila de oportunidades. Fica para o
`agente-cientifico` (papel_alvo ja declarado) que retomar `T-120` decidir o tratamento antes de
afinar a resolucao, conforme o criterio de morte proprio da oportunidade.
