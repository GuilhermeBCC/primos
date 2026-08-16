---
id: montagem:T-042:6a447cf4-45df-41c5-b762-164bf9d23cfe
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-15
atualizado_em: 2026-08-15
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-042
papel: agente-cientifico
tarefa_sha256: 40cfd53973f598d2abdc8ce641ab803efe7a2aef72a9fe640e47b9d61cec3f02
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-042

## Instrucoes

Oportunidade de origem: `research/oportunidades/OP-024-a-rota-crt-do-fronteira3-e-circular-e-quem-a-refuta-e-c-109-.md` (`OP-024`),
aceita pelo planejador em 2026-08-15. Papel do executor: `agente-cientifico`.
### 1. Objetivo unico e verificavel

Medir, **textualmente**, se a passagem de `fronteira3_limite_crt.md` (linhas 104-107, o bloco
"Pelo Bombieri-Vinogradov (mais forte, em media)" mais a linha "(via Barban-Davenport-Halberstam)")
assume o objeto de `C-109` — a variancia $V_q$ com modulo $q$ **fixo** — e, em caso afirmativo,
registrar em `research/` o confronto entre a rota e o Corolario 2 de
`obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md`.

A medicao e de **quantificador**, nao de tema: qual e o alcance da soma e do bound na linha 105,
e se ha ou nao media sobre modulos escondida na notacao.

### 2. Escopo — o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas verbatim, com caminho e linha;
- comparar o enunciado da linha 105 com o Corolario 2 e com o enunciado de `C-109` no `REGISTRY.md`;
- conferir, pelo mesmo metodo textual, as duas linhas da tabela de "Status Formal" que `OP-024`
  aponta (Gap 1 marcado `FECHADO` via Siegel-Walfisz; Gap 3 alegando exigir a Montgomery Pair
  Correlation Conjecture);
- escrever `outbox/resultado.md` e, se houver o que decidir, `outbox/propostas.md`.

### 3. O que NAO esta autorizado

- **escrever em `obsidian/`** — o legado e intocavel por todos os papeis do fluxo. A anotacao que
  `OP-024` pede e ato do dono, ou entra como documento em `research/` que aponta para la;
- **promover claim, retratar claim ou classificar rigor** — a barra e `AGENTS.md` secao 2.5 e quem
  a atravessa e o `revisor-integrador`. Voce mede e registra; nao decide status de `C-109`, de
  `F-03` nem da rota;
- **matematica nova**. `OP-024` estima o custo como baixo *"e nao envolve matematica nova"*. Se a
  medicao exigir provar algo que nao esta nas fontes congeladas, isso e lacuna a registrar, nao
  trabalho a fazer;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`.

### 4. Entradas — o que esta no bundle e para que serve

| arquivo congelado | serve para |
|---|---|
| `obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md` | **o alvo da medicao.** Linhas 104-107 e a tabela de "Status Formal" |
| `obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md` | **o refutador.** Corolario 2 (secao 4) da a equivalencia; Corolario 3 da o no-go de reorganizacao primorial |
| `obsidian/artigos/10_rh_primorial_obstructions/literatura_17.md` | **o limite do que se pode afirmar sobre originalidade.** Foi o documento que rebaixou `C-109` no mesmo dia |
| `obsidian/brain/REGISTRY.md` | enunciado autoritativo de `C-109` (linha 154), `C-110`, `C-111`, e o `Status` do `obj_6` (linhas 41-44) |
| `obsidian/brain/.research/RETRACTIONS.md` | o ledger de retratacoes usado no portao da secao 6 |
| `research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md` | **a origem do achado.** Erratas 2 e 3 (secao 7) ja mediram parte disto; leia antes de remedir |

O ultimo item esta aqui por licao de `OP-027`: em `T-032` o bundle omitiu a entrega que ja
localizava o artefato e o executor concluiu que ele nao existia. O cruzamento automatico deste
bundle **nao** alcanca `AUD-ZETA23` (sem campo `alvo_entidade`, e o H1 nao cita `C-109`), entao
ele entra como fonte, a mao.

### 5. Saidas

- **`outbox/resultado.md`** (obrigatoria) — o registro da medicao;
- **`outbox/propostas.md`** (opcional) — se houver decisao a pedir ao dono, use o canal proprio
  (`propor.js`), nao paragrafo dentro do resultado. Em `T-033` tres propostas foram escritas
  dentro do `resultado.md`, a porta `PROPOSTAS_PENDENTES` nunca disparou, e ninguem ficou
  obrigado a decidi-las.

### 6. Portao de precedencia — o que o montador mediu, e como

**Tema toca claim CONFIRMADO.** `C-109` esta no `REGISTRY.md` com marca de confirmado, e o
`Status` do `obj_6` ja declara *"RESOLVIDA POR TEOREMA (2026-07-20)"*. Logo esta tarefa **nao e
descoberta**: e confronto documental entre dois artefatos internos que ja existem. Nada aqui
autoriza enunciar claim novo.

**Ressalva de originalidade, na leitura conservadora:** o proprio `REGISTRY.md` marca `C-109`
como *"REBAIXADO no mesmo dia por varredura de literatura"* — a identidade e a consequencia sao
publicadas (Fiorilli-Martin, arXiv 2008.05837). `C-109` vale como reconstrucao independente e
diagnostico interno. Nao escreva que o projeto descobriu o teorema.

**Varredura de `RETRACTIONS.md`.** O arquivo tem 2.593 B e foi lido **inteiro** — o negativo
abaixo e sobre o arquivo todo, nao sobre uma janela. Termos buscados, em todas as grafias que o
corpus usa (unicode, ASCII e LaTeX), por licao de `OP-074` e `OP-093`:

    C-109, C-110, C-111, V_q, V_{q}, $V_q$, Parseval, Plancherel, Hooley, Bombieri, Vinogradov,
    Barban, Davenport, Halberstam, BDH, Siegel, Walfisz, Koch, Montgomery, Pair Correlation,
    Landau, Phragmen, primorial, Primorial, P_k, CRT, fronteira3, psi, ψ, varphi, φ, spoke,
    Theta, Θ, Omega, Ω, Delta, Δ, variancia, variância, GRH, RH

Resultado: **zero ocorrencias para todos**, exceto `RH`/`GRH`, que aparecem em tres linhas —
`R-03` (*"CLT -> |π-li| bounded -> RH"*), `R-09` e `R-10` (somas de $a_p/\sqrt p$ e $\theta_{S1}$
em curvas elipticas). Nenhuma das tres toca a rota CRT/BDH nem $V_q$.

**Colisao de notacao registrada, para voce nao cruzar:** `R-04` retrata *"C_k = O(k) forte"*. O
`C_k` de `R-04` e a constante da cadeia CRT da fronteira `F-01`; nao e o `C-109` nem o $c$ de
nenhuma formula deste bundle. Simbolos parecidos, objetos distintos.

**O que o portao NAO cobre, e e limite conhecido:** a varredura e sobre `RETRACTIONS.md`. Um
enunciado pode estar superado por documento que nao passou pelo ledger — foi o que `AUD-ZETA23`
errata 1 mediu em outro eixo. Se voce achar isso, e oportunidade, nao conserto seu.

### 7. Modelo nulo

**Nao se aplica, e a ausencia e deliberada.** A secao 4 do papel `montador-contexto` exige modelo
nulo quando a tarefa propoe **estatistica candidata**. Esta tarefa nao propoe nenhuma: a medicao e
textual e exata (qual quantificador esta escrito na linha 105). Nao ha R-quadrado a reproduzir por
replica de mesma densidade. Se durante a execucao a tarefa virar estatistica, ela saiu do escopo
montado — registre e pare.

### 8. Criterio de morte — pre-registrado, nao negociavel depois de ver o resultado

Vem de `OP-024` e esta no `tarefa.md`. Repetido aqui porque e vinculante:

> A medicao e **textual e exata**: o quantificador sobre $q$ nas linhas 104-107. Se a releitura
> mostrar que o bound alegado **nao** e $V_q$ com $q$ fixo — por exemplo se houver media sobre
> modulos escondida na notacao, ou se $P_k\#$ ali variar com $N$ de modo a cair no regime legitimo
> de BDH —, entao nao ha circularidade, a tarefa **falha** pelo proprio criterio, e o registro fica
> como leitura errada de quem abriu esta oportunidade.

**Tentativas antes de pivotar: uma.** A medicao e uma leitura de quatro linhas contra um corolario;
nao ha espaco para segunda tentativa com outra interpretacao. Se a primeira leitura nao decidir,
isso e a propria resposta — registre a indecisao e o porque.

Falhar pelo criterio de morte e **resultado**, nao erro: use `--por-criterio-de-morte` na
transicao.

### 9. Criterios de aceitacao

1. a entrega cita **verbatim** o trecho medido de `fronteira3_limite_crt.md`, com o intervalo de
   linhas, e o trecho do Corolario 2 contra o qual o comparou;
2. a entrega declara explicitamente qual e o quantificador sobre $q$ que leu na linha 105, e se ele
   e "$q$ fixo" ou "media sobre $q \le Q$";
3. a entrega reporta as duas linhas da tabela de "Status Formal" (Gap 1 e Gap 3) pelo mesmo metodo,
   ou declara que nao as mediu e por que;
4. a entrega declara **o que mediu, o que nao mediu, e o limite do que afirma** — inclusive que nao
   promove, nao retrata e nao classifica nada;
5. nenhuma escrita fora de `outbox/`.

O criterio 4 e o que `OP-024` pediu. Nenhum criterio aqui obriga voce a repetir afirmacao do
montador: se a secao 6 estiver errada em algo que voce conferir no bundle, contradiga-a e diga
onde — foi por criterio de aceitacao obrigar a repeticao de um negativo mal fundado que `OP-082`
nasceu.

### 10. Exclusoes desta montagem, e por que

- **`research/evidencias/brain/C-109/evidencia.md` fica de fora de proposito.** `C-109` esta na
  fase `preparada` em `research/migracao/propriedade.md`, e nessa fase o lado autoritativo e
  `obsidian/`. Incluir os dois lados seria dual-write. O enunciado autoritativo de `C-109` esta no
  `REGISTRY.md`, linha 154, que **esta** no bundle;
- `experiments/exp04_parseval_identity.js` (a validacao numerica de `C-109`) nao entrou: a tarefa e
  textual e nao manda reexecutar nada. Se voce concluir que precisa dela, isso e lacuna de montagem
  — registre, nao busque.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| LEG-OBJ6-fronteira3-limite-crt | obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md | cb622f7ad20065f50b1a4297078075c3f757a3263bb336d20ce04105ff4d8f24 | alvo da medicao: linhas 104-107 e tabela de Status Formal |
| LEG-ART10-theorem1-proof | obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md | 7954f074ff5b215fd7b5aeadda30b2cc5395fb38ec99f5de3bceafd1eb913fa2 | refutador: Corolario 2 (equivalencia RH e GRH) e Corolario 3 (no-go primorial) |
| LEG-ART10-literatura-17 | obsidian/artigos/10_rh_primorial_obstructions/literatura_17.md | 6b20d3d88c5b51066434a05a4cf4ab764b57823e185562c8a5b53bbf993d765e | limite de originalidade: documento que rebaixou C-109 no mesmo dia |
| AUD-ZETA23 | research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md | 40ee97a439c2c530797b3457c50b364a6db6d7aba62ea1ff1b62318a5a426089 | origem do achado: erratas 2 e 3 ja mediram parte; incluido a mao (cruzamento automatico nao alcanca) |
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | ee1c03ccab36167913fe37999a4beb4c30de2a3018fe2a05d56eea5346a6033f | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 4f9f9dfd6a6da2c085c98371cd6ff4dcaabbe09b7d75030c6ec4df9cc62eaf49 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | ab2a2ce97b45111414a345f98712f53b816ff9a8abf87b20cdc40cb19b34dff0 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/brain/C-109/evidencia.md | C-109 esta na fase preparada em propriedade.md; nessa fase o lado autoritativo e obsidian/. Incluir os dois lados seria dual-write. Enunciado autoritativo entra via obsidian/brain/REGISTRY.md linha 154 |
| obsidian/artigos/10_rh_primorial_obstructions/experiments/exp04_parseval_identity.js | validacao numerica de C-109; a tarefa e textual e nao manda reexecutar nada |
| obsidian/artigos/10_rh_primorial_obstructions/README.md | sumario do paper 10; o enunciado e a prova que a tarefa compara ja entram por theorem1_proof.md |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-024-a-rota-crt-do-fronteira3-e-circular-e-quem-a-refuta-e-c-109-.md | C-109 | titulo | OP-024 — a rota CRT do fronteira3 e circular, e quem a refuta e C-109 do proprio projeto |
