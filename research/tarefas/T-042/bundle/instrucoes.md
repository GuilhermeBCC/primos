---
id: bundle:6755541b-a126-4196-9939-11b5d53f919d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:6755541b-a126-4196-9939-11b5d53f919d
---

# Instrucoes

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
