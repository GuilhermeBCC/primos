---
id: montagem:T-064:28d440b0-236d-4a67-bb14-015f06930355
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-064
papel: agente-cientifico
tarefa_sha256: 4174e4f6a3c7404eb010da15723dccf42ae3f67e0bc221afd269f1438ff3852d
outbox: [resultado.md, verificacao-kummer-estendida.py]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-064

## Instrucoes

Proposta pelo executor de T-062, confirmada por agente-3. Motivo declarado: `T-062` mediu 0 divergencias em 60.903 pares, mas com `n <= 200` e tres primos, e a secao 6.2 do resultado mostrou que o unico mutante usado e degenerado em `p = 2`; estender a faixa e caro em nada (o trecho de comparacao de `T-062` roda em 0,092 s medido com `time.perf_counter()`) e trocar o mutante por um nao degenerado — por exemplo `carry = val // p` virando `carry = 1` — testaria o comparador contra um erro sutil em vez de um contador morto. CRITERIO DE MORTE: a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte. NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Objetivo unico

Para `p` em {2, 3, 5, 7, 11} e `n` de **201 a 2000**, e para todo `k` de 0 a `n`: decidir se
`v_p(binom(n,k))` — obtido dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente
ate o resto ser nao nulo — continua igual a contagem de carries do laco de
`12_kummer_single_carry.py`. E, na mesma rodada, exibir um controle positivo cujo mutante
**nao seja degenerado em nenhum dos cinco primos**.

Conte e reporte, por primo, o numero de pares efetivamente comparados.

**O titulo da tarefa diz "nos tres primos" e o objetivo diz cinco.** Isso e residuo da
proposta, que nasceu dentro de `T-062` (tres primos). Vale o **objetivo**: cinco primos,
{2, 3, 5, 7, 11}. Nao entregue tres.

### Escopo — o que esta dentro e o que esta fora

DENTRO: (a) a igualdade numerica entre as duas computacoes nos pares acima; (b) a
construcao e a medicao de um controle positivo nao degenerado nos cinco primos.

FORA: julgar as Rotas 16 a 21 (foi `T-060`), reexecutar a faixa `n <= 200` (foi `T-062` e
o numero dela nao precisa ser refeito), reescrever qualquer script do lab, tocar em
`legacy/`, e promover ou rebaixar claim — inclusive `C-093`. Quem julga merito e o
`revisor-critico`.

### Onde o legado mora agora — leia antes de procurar arquivo

O commit `425706c` (2026-08-18) renomeou `obsidian/` para `legacy/`, rename puro de 3.695
arquivos. O texto da tarefa que voce recebeu ainda diz "nao escrever em obsidian/" porque
foi escrito antes; a pasta com esse nome **nao existe mais no repositorio**. Dentro do
bundle as copias congeladas estao sob `bundle/arquivos/legacy/...`. A proibicao continua
valendo com o nome novo: nao escreva em `legacy/`. Registrado em `OP-233`, e o motivo de
ele estar aqui e que em `T-045` procurar um caminho `obsidian/` e nao achar ficou
indistinguivel do negativo limpo que um criterio de morte mandava registrar.

### Entradas congeladas

Em `bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/`: os
seis scripts `12_kummer_single_carry.py` a `17_kummer_asymptotic_valuation.py`, os mesmos
`sha256` de `T-062` (o rename nao mudou conteudo — conferido na montagem).

Em `bundle/arquivos/research/tarefas/T-062/outbox/`:

- `resultado.md` (`RES-T-062`) — a origem declarada desta tarefa. A secao 6.2 e o achado que
  a motivou, a secao 6.3 declara o limite de faixa, a secao 5 traz os numeros que voce
  **estende e nao refaz**;
- `verificacao-kummer.py` — **o programa que produziu aqueles numeros**. Ele esta aqui de
  proposito, para voce estender em vez de reescrever do zero. Voce **pode** copiar dele.

Em `bundle/arquivos/research/tarefas/T-060/outbox/resultado.md` (`RES-T-060`): o avo desta
linha. Entra por causa da secao 9, que `RES-T-062` secao 6.4 cita como o limite que o acordo
numerico **nao** resolve; sem ele voce nao consegue ler aquela secao.

`research/migracao/propriedade.md` esta congelado em `bundle/arquivos/` e tem 188.923 B. Ele
**esta presente** — em `T-063` um manifesto o listou nas Exclusoes e nas Fontes ao mesmo
tempo e o executor o leu como ausente (`OP-175`). Aqui ele so aparece nas Fontes.

### O que a montagem ja mediu — nao remeca, e nao suponha o que nao foi medido

**(1) A instrucao afirma que estender a faixa "e caro em nada". A montagem mediu, e a
afirmacao esta errada por cerca de tres ordens de grandeza — mas a tarefa continua barata em
termos absolutos.**

Os 0,092 s citados sao de `T-062`, com `n <= 200` e tres primos. Aqui a faixa e outra:

- pares por primo = `sum_{n=201}^{2000} (n+1)` = `sum_{j=202}^{2001} j` =
  `(202 + 2001) x 1800 / 2` = **1.982.700**;
- total nos cinco primos = `1.982.700 x 5` = **9.913.500**.

Sao 163 vezes mais pares que `T-062`, **e** cada par e mais caro, porque `math.comb(n,k)`
cresce com `n` — `math.comb(2000,1000)` tem cerca de 600 digitos. Medido nesta montagem com
`time.perf_counter()`, lado (A) apenas, `p = 2`:

| `n` | pares na linha | tempo | por par |
|---:|---:|---:|---:|
| 250 | 251 | 0,0005 s | 2,2 us |
| 500 | 501 | 0,0028 s | 5,7 us |
| 1000 | 1.001 | 0,0126 s | 12,6 us |
| 1500 | 1.501 | 0,0341 s | 22,7 us |
| 2000 | 2.001 | 0,0770 s | 38,5 us |

Extrapolando por amostragem de 1 linha a cada 100 e integrando: **~39 s por primo** em
`p = 2` e **~37 s** em `p = 11`, ou seja **~3,2 min** para uma varredura completa dos cinco.
O lado (B) e desprezivel: 1.001 pares de carries em `p = 2`, `n = 1000`, rodam em 0,0009 s.

**Consequencia de desenho, e ela e sua:** o custo esta quase todo em `math.comb`. Se voce
computar o lado (A) **uma vez por par** e comparar o mesmo valor contra o contador original
**e** contra o mutante na mesma passada, a rodada inteira — comparacao real mais controle
positivo — cabe nos mesmos ~3,2 min. Duas passadas independentes dobram para ~6,5 min, o que
tambem e aceitavel. Nao troque `math.comb` por recorrencia multiplicativa dentro da linha
para economizar: o valor do teste esta em os dois lados nao compartilharem ideia, e uma
recorrencia sobre o proprio binomial e uma terceira coisa que ninguem pediu. Se voce achar
que precisa, diga no resultado e mostre que mediu a alternativa.

**(2) O mutante que a instrucao manda usar e equivalente ao original. Ele acusa zero. Nao o
use como controle positivo.**

A instrucao sugere trocar `carry = val // p` (linha 18 de `12_kummer_single_carry.py`) por
`carry = 1`. Isso **nao muda comportamento nenhum**, e a causa e aritmetica: dentro do ramo
`val >= p` tem-se `rx, ry <= p-1` e `carry` em `{0,1}`, logo `p <= val <= 2p-1`, logo
`val // p` **ja vale 1** sempre que aquele ramo executa.

Medido nesta montagem, sonda `n` de 201 a 400, todos os `k` (40.500 pares por primo),
comparando o laco original contra cada mutante candidato:

| mutante (uma edicao no laco) | metrica | p=2 | p=3 | p=5 | p=7 | p=11 |
|---|---|--:|--:|--:|--:|--:|
| `carry = 1` — **o sugerido pela instrucao** | divergencias acusadas | **0** | **0** | **0** | **0** | **0** |
| `carry = 1` | saidas distintas | 9 | 6 | 4 | 4 | 3 |
| `val > p` — o mutante de `T-062` | divergencias acusadas | 52.794 | 42.485 | 27.442 | 26.659 | 10.725 |
| `val > p` | saidas distintas | **1** | 6 | 4 | 4 | 3 |
| `val = rx + ry` (perde o carry de entrada) | divergencias acusadas | 38.790 | 22.509 | 11.010 | 11.053 | 3.025 |
| `val = rx + ry` | saidas distintas | 8 | 6 | 4 | 4 | 3 |
| `val >= p-1` | divergencias acusadas | 60.300 | 47.190 | 30.100 | 27.293 | 11.220 |
| `val >= p-1` | saidas distintas | 9 | 6 | 4 | 4 | 3 |

Leia a tabela pelas duas linhas de cada mutante, nao por uma so. **Um controle positivo util
precisa das duas propriedades ao mesmo tempo**, e elas sao independentes:

1. **acusa divergencia** — senao o comparador nao foi aferido por ele. `carry = 1` falha
   aqui, nos cinco primos;
2. **nao e constante** (mais de uma saida distinta) — senao o alvo detectado e trivial, o
   contador que nunca conta. `val > p` falha aqui, em `p = 2`, e e exatamente a limitacao
   que `RES-T-062` secao 6.2 registrou e que esta tarefa existe para corrigir.

O criterio de morte, na letra, so nomeia a propriedade 2 ("nenhum mutante nao degenerado").
Isso e defeito de formulacao, registrado em **`OP-282`** nesta montagem. Nao contorne o
criterio nem o reescreva: **exija as duas**, que e a leitura conservadora — um mutante que
acusa *e* nao e constante satisfaz o criterio literal e mais um pouco. Declare no resultado
qual definicao voce usou, e por que.

**Duas linhas da tabela ja satisfazem as duas propriedades em `p = 2`** — `val = rx + ry` e
`val >= p-1`. Portanto a segunda metade do criterio de morte ("se nenhum mutante nao
degenerado for construivel para `p = 2`") tem, pela medicao da montagem, expectativa
pre-registrada de **nao** ser acionada. Isto e medicao de viabilidade de entrada, feita numa
sonda de 200 linhas, nao o seu resultado: **refaca no seu proprio programa, na faixa inteira,
e reporte os seus numeros.** Se os seus discordarem dos meus, o achado e esse e ele vem
primeiro.

A escolha do mutante e sua — o montador nao desenha o teste. O que a montagem entrega e a
medicao dos candidatos e o criterio pelo qual julga-los.

**(3) Portao de precedencia — o que a montagem olhou.**

Busca por constante e termo tecnico exato, nao por tema. Em
`legacy/brain/.research/RETRACTIONS.md`, contagem case-insensitive para cada uma das grafias
`Kummer`, `kummer`, `carry`, `carries`, `binom`, `valuation`, `v_p`, `C-093`, `F-08`,
`\binom`, `v_{p}`: **zero** em todas. As duas ultimas cobrem a grafia LaTeX, que `OP-093`
registra como o furo de uma varredura anterior. Nenhum claim retratado toca isto.

Em `legacy/brain/REGISTRY.md`, `grep -in "kummer"` devolve a fronteira **F-08** e o claim
**C-093** (linha 208), "Sete Teoremas Analiticos de Carries e Valoracoes de Kummer mod
$p^2$ no Pascal", estado amarelo sub-R3, artefato citado `16_kummer_cumulative_valuation.py`
— um dos seis desta tarefa. A linha 70 registra a auditoria `P-012`, que ja atribui os itens
1-2 ao **Teorema de Kummer (1852)** e 3-4 a **Legendre** como conhecidos, e diz "nao promover
sem forma fechada".

Portanto: o tema toca claim existente e **nao confirmado**. Esta tarefa **nao afirma
novidade** — e conferencia interna estendida. Nada aqui promove `C-093`.

Limite declarado desta varredura, e ele e real: ela mede **simbolo**, nao **forma**.
`OP-247` registra uma colisao que so aparecia por forma e passou por uma varredura de
simbolo. Kummer (1852) e Legendre sao referencias externas, citadas por `REGISTRY` linha 208
como prosa; nenhuma copia delas esta congelada neste bundle, e nao ha hash para elas
(`OP-265`).

### Permissoes

Voce **pode e deve rodar codigo**. Python 3.14.7 medido como disponivel nesta montagem
(`python --version`); `math.comb` e biblioteca padrao desde 3.8.

O programa que voce rodar e **entrega obrigatoria**: grave-o como
`outbox/verificacao-kummer-estendida.py`. Numero sem fonte regeneravel e nao-verificado.

Escreva **somente** em `outbox/`. A allowlist do bundle esta em `bundle/outbox/MANIFESTO.md`
e a entrega e resolvida em `outbox/` — escrever no caminho errado e indistinguivel de outbox
vazia (`OP-179`). Obrigatorios: `resultado.md` e `verificacao-kummer-estendida.py`. Opcional:
`propostas.md`, que e o canal de proposta do seu papel; use `propor.js` se tiver o que propor.

### Ground truth no output

O programa comeca conferindo valor conhecido, e a conferencia aparece no output, nao num
teste separado. Reuse as duas ancoras baratas de `T-062` — `v_2(binom(4,2)) = v_2(6) = 1` e
`v_5(binom(10,5)) = v_5(252) = 0` — e acrescente ao menos **uma dentro da faixa nova e nos
primos novos**, porque ancora fora da faixa nao afere a faixa. Falhou a ancora, nenhum numero
daquela rodada vale, e o estado e `erro`.

### Criterios de aceitacao

1. o numero de pares comparados aparece no resultado, por primo, e e recomputavel da faixa
   declarada — a conta e `sum_{n=201}^{2000}(n+1) = (202+2001) x 1800/2 = 1.982.700` por
   primo e `9.913.500` no total, e ela aparece no output do proprio programa;
2. o veredito e um dos quatro de `passou | falhou | inconclusivo | erro`, com o rigor
   alcancado;
3. as ancoras de ground truth aparecem no output do proprio programa, incluindo ao menos uma
   na faixa nova;
4. o controle positivo aparece no output, **acusa divergencia** e **nao e constante**, nos
   **cinco** primos, com a contagem de saidas distintas do mutante por primo e o menor par
   divergente. Se o mutante escolhido nao acusar, ele nao serve como controle: troque de
   mutante e diga que trocou — nao declare `passou` com controle que nao acusou;
5. o resultado declara explicitamente que a mutacao sugerida pela instrucao (`carry = 1`) foi
   testada e e equivalente, ou declara por que nao a testou. `OP-282` e a referencia;
6. o resultado declara o custo real medido (tempo de parede, com o metodo), contra os
   "0,092 s" que a instrucao herdou de `T-062`;
7. todo numero nomeia o script que o gerou, e o script esta em
   `outbox/verificacao-kummer-estendida.py`;
8. `17_kummer_asymptotic_valuation.py` continua declarado como nao comparavel, e nao como
   sexto acordo.

### Criterio de morte, verbatim do cabecalho da tarefa

a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e
os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em
que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como
forte.

Leia com cuidado: "falha" aqui e **resultado**, nao acidente. Divergencia encontrada e a
entrega mais valiosa que esta tarefa pode produzir — ela derrubaria o lado medido dos cinco
vereditos de `sustenta` de `T-060` e o acordo de `T-062`. Reporte antes de interpretar, e nao
a limpe. Sobre a segunda metade do criterio, veja o item (2) de "o que a montagem ja mediu":
a definicao de "nao degenerado" que ele usa e insuficiente, e a correcao esta em `OP-282`.

### Limites conhecidos que voce vai encontrar — nao os registre como achado novo

- **`OP-174`**: `montar-contexto.js` nao congela `.py` de outbox de tarefa concluida pela via
  normal, porque o resolvedor exige metadado que arquivo `.py` de outbox nao tem. Como o
  `verificacao-kummer.py` de `T-062` chegou a este bundle esta descrito em
  `prova-contexto.md`. Se o caminho parecer irregular, e porque e — o achado ja esta na fila;
- **`OP-143`**: `bundle/papel.md` e um ponteiro curto, nao o papel integral. O seu papel
  integral esta em `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`. Leia
  esse;
- **`OP-232`**: `--reservar` nao adquire lease quando `proximo_estado` e `null`, que e o caso
  do degrau de montagem. Se voce encontrar sinal de duas montagens concorrentes nesta pasta,
  e esse defeito e nao corrupcao;
- **`RES-T-062` secao 6.4 continua de pe e esta tarefa nao a resolve.** Estender a faixa
  responde "o laco conta carries corretamente em mais pares". Nao responde a circularidade:
  se os dois lados sao a mesma identidade classica, erro zero era garantido de antemao. Nao
  escreva que a extensao de faixa reduz aquele problema. Ela nao reduz.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |

| LEG-EXP-12-KUMMER-SINGLE-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py | 89aef4d7998652f2667e1297468b322dab2b1846f5b9fc0d4ecd87ac62479dc9 | alvo: define val_p na linha 6, laco de carries na linha 12. E o laco de referencia contra o qual math.comb sera conferido, e a linha 18 (carry = val // p) e o alvo da mutacao que a instrucao sugere e que a montagem mediu como equivalente |
| LEG-EXP-13-KUMMER-GENERAL-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py | ec3afd1923df7ba16b5900d930e8a5ab036b330cd964781f44393124ea2fdb07 | segunda e ultima definicao de val_p (linha 6, laco na 11); congelado para conferencia textual, nao para execucao |
| LEG-EXP-14-KUMMER-ROW-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py | d758f6cd591a8045886a98b6c443c648c7a292c9643e8436e4652002266ca160 | mesmo laco sob o nome get_exact_row_carries (laco na linha 46); nao ha val_p aqui |
| LEG-EXP-15-KUMMER-VALUATION-SUM | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py | b0fc5509b301fdba4b3314ec80692e9e975356e3e54d12b925cb654f46a39307 | mesmo laco sob o nome get_row_valuation_sum_exact (laco na linha 28); nao ha val_p aqui |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | mesmo laco sob o nome sum_valuations_brute (laco na linha 12). E o artefato que REGISTRY linha 208 cita para o claim C-093 |
| LEG-EXP-17-KUMMER-ASYMPTOTIC-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py | 3ffa442a03b92358495ed06f04ade87d2f4ee7e6e2da03e7c26901aad1831a4f | o sexto script, congelado para conferir e NAO para comparar: grep -c carries devolve 0, ele so avalia forma fechada. Criterio de aceitacao 8 |
| RES-T-062 | research/tarefas/T-062/outbox/resultado.md | 494a1b7703cd8f401f294ad21575bb1c589c02dc97029cef197fad2d9753a431 | origem declarada desta tarefa: secao 6.2 e o achado que a motivou (mutante degenerado em p=2), secao 6.3 declara o limite de faixa que T-064 estende, secao 5 traz os numeros que NAO devem ser refeitos, secao 6.4 e o limite que esta tarefa nao resolve |
| RES-T-060 | research/tarefas/T-060/outbox/resultado.md | 317922a18b47a9d8e15f8967fead412b1a624a33e95d569a643b515c07175217 | avo da linha: a secao 9 e o que RES-T-062 secao 6.4 cita como circularidade nao resolvida, e a secao 10 traz os cinco vereditos de sustenta que o criterio de morte alcanca |

## Exclusoes

| caminho | motivo |
|---|---|
| legacy/labs_archive/relacao_primo_quadrado_avancado/16_Rota_Teorema_Carry_Unico_Kummer.md e as outras cinco Rotas 16 a 21 | fora de escopo: se o texto da Rota descreve bem o metodo foi decidido em T-060. Esta tarefa compara duas computacoes, nao le prosa. Os seis vereditos chegam por RES-T-060 |
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_single_carry.csv e as outras cinco saidas CSV | a comparacao e math.comb contra o laco, recomputada do zero pelo executor na faixa nova; as CSV publicadas cobrem a faixa antiga e conferi-las e outra pergunta |
| legacy/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md e experiments/18_kummer_central_valuation_sum.py | mesma exclusao de T-062: o 18 nao esta entre os seis e a Rota 22 nao esta entre 16 e 21 |
| research/tarefas/T-062/outbox/propostas.md | a proposta que originou esta tarefa ja esta transcrita verbatim no campo Instrucoes de tarefa.md e reproduzida acima; incluir o arquivo duplicaria texto sem acrescentar medicao |
| research/tarefas/T-062/bundle/ (o bundle inteiro de T-062) | as fontes que importam dele — os seis scripts e RES-T-060 — estao congeladas aqui a partir da origem autoritativa, com hash reconferido. Congelar bundle de outra tarefa apontaria o executor para pasta de tarefa, que nao e superficie permanente (OP-271) |
| Kummer (1852) e Legendre, referencias externas | citadas como prosa em REGISTRY linha 208 e na auditoria P-012; nenhuma copia esta no repositorio e portanto nenhuma tem hash. A precedencia desta tarefa e decidida por fonte interna (REGISTRY), e o limite disso esta declarado nas Instrucoes item (3) — OP-265 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| COD-T-062-VERIFICACAO-KUMMER (research/tarefas/T-062/outbox/verificacao-kummer.py) | OP-174: o resolvedor de montar-contexto.js exige metadado que arquivo .py de outbox nao tem, entao ele nao pode entrar pela tabela de Arquivos. A copia foi congelada em bundle/arquivos/ por copia direta apos o build, com sha256 d93c0a084962234e0c29659045ca15fd4afd929cdf367ed6e3b7e8a9ea4e6cc8 registrado em prova-contexto.md e em manifesto.md. Declarado aqui, e nao omitido, porque o digest dele nao e coberto pelo digest automatico do bundle |
