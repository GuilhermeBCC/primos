---
id: T-042.outbox.resultado
tipo_documento: evidencia.resultado_processado
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
tarefa_id: T-042
papel: agente-cientifico
ator: agente-3
bundle_id: bundle:6755541b-a126-4196-9939-11b5d53f919d
---

# T-042 — resultado: o quantificador sobre $q$ nas linhas 104-107 do `fronteira3_limite_crt.md`

## 0. Classificação da execução

- **Estado de execução:** `passou` — no sentido estrito da §8 do papel: a execução satisfez o
  critério pré-registrado. Não é hipótese provada, não é claim, e não promove nada;
- **Rigor da medição:** exata e reprodutível linha a linha contra fonte congelada. Nenhuma
  matemática nova foi produzida. **Não classifico o rigor de `C-109`, de `F-03`/`F-04` nem da
  rota** — isso é do `revisor-integrador`, não meu;
- **Programa executado:** nenhum. A §3 do papel (ground truth antes de produzir) não se aplica
  porque não há programa: a medição é leitura de texto congelado. Nada aqui foi recomputado;
- **Modelo nulo:** não se aplica, pelo motivo já declarado na §7 das instruções — a medição é
  textual e exata, não propõe estatística candidata.

### Hipótese pré-registrada (§2 do papel)

- **Hipótese:** se a linha 105 de `fronteira3_limite_crt.md` quantifica a soma sobre as classes
  de resíduo $a$ com o módulo $P_k\#$ **fixo**, então o objeto que ela limita é exatamente o
  $V_q(x)$ de `C-109` com $q$ fixo, porque essa é a definição literal de $V_q$ na §1 do
  `theorem1_proof.md`;
- **Predição:** ao reler as linhas 104-107, espera-se encontrar `\sum_{a : \gcd(a,P_k\#)=1}`
  e nenhuma soma ou média sobre módulos $q \le Q$;
- **Critério de sucesso:** apoiada se o alcance da soma na linha 105 for sobre $a$ e o módulo
  for único e não variar com $N$;
- **Critério de morte (vinculante, de `OP-024`):** abandonada se houver média sobre módulos
  escondida na notação, ou se $P_k\#$ ali variar com $N$ de modo a cair no regime legítimo de
  BDH. Nesse caso não há circularidade e o registro fica como leitura errada de quem abriu a
  oportunidade;
- **Tentativas antes de pivotar:** uma, conforme §8 das instruções. Foi usada uma.

**Resultado do critério de morte: não disparou.** O detalhe está na §2.

---

## 1. O trecho medido, verbatim

`bundle/arquivos/obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md`,
**linhas 104-107**, copiadas caractere a caractere:

```
104: Pelo Bombieri-Vinogradov (mais forte, em média):
105: $$\sum_{a : \gcd(a, P_k\#)=1} \left| \psi(N; P_k\#, a) - \frac{N}{\varphi(P_k\#)} \right|^2 \ll N \cdot P_k\# \cdot (\ln N)^B$$
106:
107: (via Barban-Davenport-Halberstam)
```

O trecho do refutador, `bundle/arquivos/obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md`,
**linhas 26-27** (definição do objeto) e **linhas 103-104** (enunciado do Corolário 2):

```
026: **Objeto central — a variância de módulo fixo:**
027: $$V_q(x)\ :=\ \sum_{a}^{*}\Big|\psi(x;q,a)-\frac{x}{\varphi(q)}\Big|^{2}.$$

103: ### Corolário 2 (a conjectura é **equivalente a RH $\wedge$ GRH** — logo, não é atalho)
104: *Para $q$ fixo, $V_q(x)\ll_q x(\log x)^{B}$ (algum $B$) $\iff$ RH $\wedge$ GRH$(\bmod\ q)$.*
```

Enunciado autoritativo de `C-109`, `bundle/arquivos/obsidian/brain/REGISTRY.md`, **linha 154**,
trecho: *"Para $q$ fixo e $V_q(x)=\sum^*_a\|\psi(x;q,a)-x/\varphi(q)\|^2$ vale a identidade
**exata** ... Logo $V_q\ll x\log^Bx \iff$ **RH ∧ GRH(mod q)** — estritamente mais forte que RH"*.

---

## 2. A medição — qual é o quantificador sobre $q$

**O quantificador lido na linha 105 é: $q$ FIXO.** Especificamente, e é isto que a tarefa pediu
que eu declarasse explicitamente:

| pergunta | o que está escrito na linha 105 |
|---|---|
| sobre o que corre a soma? | sobre $a$, com a condição `\gcd(a, P_k\#)=1` — as classes de resíduo coprimas |
| quantos módulos aparecem sob a soma? | **um**: $P_k\#$, o mesmo símbolo nos três lugares da expressão |
| existe soma ou média sobre $q \le Q$? | **não**. Não há `\sum_{q}`, não há $Q$. A linha 91 — que é onde o documento *de fato* enuncia Bombieri-Vinogradov, com `\sum_{q \leq Q}` e $Q = x^{1/2}/(\ln x)^B$ na linha 93 — é uma expressão **diferente** desta |
| $P_k\#$ varia com $N$? | **não** |

O último item é o segundo escapamento previsto no critério de morte, e ele está fechado pelo
próprio documento, em cinco pontos independentes:

- linha 123: *"Para $P_k\#$ fixo, $\sqrt{\varphi(P_k\#) \cdot P_k\#}$ é uma **constante**"*;
- linha 171: *"Gap 1: BDH → módulo individual — FECHADO para $P_k\#$ fixo"*;
- linha 173: *"Para um módulo **fixo** $P_k\#$"*;
- linha 178: *"mas $P_k\#$ é **fixo** e a desigualdade vale para $N$ suficientemente grande"*;
- linha 231 (premissa 2 do teorema da §7): *"Siegel-Walfisz para $P_k\#$ fixo com $k \leq 4$"*.

A §7 fecha em $k=4$ explicitamente — linha 238: $N^{\sigma_0 - 1/2} \leq C(P_4\#) \cdot (\ln N)^{B/2}$.
Um módulo numérico e constante não cai no regime de média de BDH por nenhuma leitura da notação.

**Portanto o critério de morte não disparou:** não há média sobre módulos escondida, e $P_k\#$ não
varia com $N$. A leitura de quem abriu `OP-024` está textualmente confirmada nesta parte.

---

## 3. O confronto — a linha 105 contra o Corolário 2

Comparando os dois enunciados, símbolo a símbolo, com $q := P_k\#$ e $x := N$:

| peça | linha 105 do `fronteira3` | §1 e Cor. 2 do `theorem1_proof` |
|---|---|---|
| somatório | $\sum_{a\,:\,\gcd(a,P_k\#)=1}$ | $\sum_a^{*}$ (definido na linha 21 como soma sobre $a\in(\mathbb Z/q\mathbb Z)^{*}$) |
| somando | quadrado de $\psi(N;P_k\#,a)-N/\varphi(P_k\#)$ | quadrado de $\psi(x;q,a)-x/\varphi(q)$ |
| nome do objeto | (sem nome no documento) | $V_q(x)$ |
| módulo | $P_k\#$, fixo | $q$, fixo |

São o **mesmo objeto**, sem resíduo: a linha 105 limita $V_{P_k\#}(N)$.

Sobre a forma do bound: a linha 105 escreve $\ll N \cdot P_k\# \cdot (\ln N)^B$, e o Corolário 2
pede $\ll_q x(\log x)^{B}$. **Com $P_k\#$ fixo, $P_k\#$ é um fator constante**, absorvível na
constante implícita — e é o próprio documento que faz essa absorção, nas linhas 123-125, ao tratar
$\sqrt{\varphi(P_k\#)\cdot P_k\#}$ como constante e escrever $\ll_{P_k\#}$. Logo a hipótese da
linha 105, na leitura do próprio `fronteira3`, é literalmente a hipótese do Corolário 2.

Pelo Corolário 2 (linha 104 do `theorem1_proof.md`), essa hipótese é **equivalente a
RH ∧ GRH(mod $q$)** — não implicada por ela, equivalente. O que o `fronteira3` toma como
premissa incondicional nas linhas 104-107 é, pelo teorema interno do próprio projeto, a
conclusão que ele pretende obter na §5, **e mais** (GRH para os $\varphi(P_k\#)-1$ caracteres
não principais).

Confirmo também, textualmente, o corolário revelador que `AUD-ZETA23` errata 3 registrou: o
Corolário 1 (linhas 93-99 do `theorem1_proof.md`) já dá RH por von Koch a partir do mesmo bound.
Se a linha 105 valesse para todo $N$, a RH sairia ali, e as §§5-7 do `fronteira3` seriam
supérfluas.

**Isto é registro de confronto documental entre dois artefatos internos, não promoção, não
retratação, e não decisão de status.**

---

## 4. As duas linhas da tabela de "Status Formal" (§9 critério 3)

Medidas pelo mesmo método textual. A tabela está nas linhas 243-249.

### Gap 1 — linha 247

```
247: | BDH para módulo individual | Siegel-Walfisz ($P_k\# \leq (\ln N)^A$) | ✅ Incondicional |
```

O que a linha afirma é `✅ Incondicional`. O bound que Siegel-Walfisz entrega está escrito no
próprio documento, **linha 101**:

```
101: $$\left| \psi(N; P_k\#, a) - \frac{N}{\varphi(P_k\#)} \right| \ll N \cdot e^{-c\sqrt{\ln N}}$$
```

e o que a §5 precisa está na **linha 125**: $|\psi(N)-N| \ll \sqrt{\varphi(P_k\#) \cdot P_k\#}
\cdot \sqrt{N} \cdot (\ln N)^{B/2}$.

**Aqui dou o único passo além do texto puro, e o declaro:** $e^{-c\sqrt{\ln N}} = N^{-c/\sqrt{\ln N}}$,
cujo expoente tende a zero, logo $N e^{-c\sqrt{\ln N}} = N^{1-o(1)}$, que excede $\sqrt N$ por
uma potência de $N$. É comparação de grandezas elementar, não matemática nova, e é a mesma
medição que `AUD-ZETA23` errata 3 já havia registrado — reconferi, não a herdei. **A marca
`✅ Incondicional` da linha 247 é verdadeira sobre Siegel-Walfisz e falsa sobre o que a §5 usa:
o teorema é incondicional, o bound que ele dá não é o bound de que o argumento precisa.**

### Gap 3 — linha 248, e o que a cerca

```
248: | Não-cancelamento de zeros | Number Variance GUE (empírico) | ⚠️ Empírico ($10^{10}$) |
```

A linha 248 **não** menciona a Montgomery Pair Correlation Conjecture. A menção está na linha
252, no bloco `[!IMPORTANT]` imediatamente abaixo da tabela:

```
252: > **O argumento é essencialmente correto.** A lacuna principal é que o não-cancelamento (Gap 3) é verificado empiricamente até $10^{10}$ mas não provado para todo $N$. A prova incondicional do não-cancelamento requer a Montgomery Pair Correlation Conjecture (PCC), que é ela própria equivalente à GUE hypothesis.
```

Registro que `AUD-ZETA23` errata 2 (linhas 165-176) já mediu esta linha e concluiu que a PCC
não é necessária, por Landau/Phragmén. **Não remedi isso** — está fora do meu objetivo único e
exigiria fonte que não está no bundle. Aponto que existe e que é anterior a mim.

---

## 5. Anomalias — reportadas antes de interpretadas (§7 do papel)

### 5.1 O Gap 3 carrega três status diferentes no mesmo documento

- **linha 194** (cabeçalho da §6): *"✅ Gap 3: Cancelamento conspiratório de zeros — FECHADO via Number Variance"*;
- **linha 248** (tabela): `⚠️ Empírico ($10^{10}$)`;
- **linha 252** (bloco `[!IMPORTANT]`): *"não provado para todo $N$ ... requer a Montgomery Pair Correlation Conjecture"*.

**Esperado:** um componente, um status. **Observado:** `FECHADO`, `⚠️ Empírico` e "requer uma
conjectura em aberto", nas três representações do mesmo Gap, no mesmo arquivo. **Por que é
estranho:** o cabeçalho é o que um leitor de índice vê, e é o mais forte dos três. **Teste que
distingue erro de fato:** é textual e já está feito — as três linhas estão citadas acima. Não é
ambiguidade de notação; são três afirmações distintas sobre o mesmo item. Não interpreto qual
delas é a correta: não é minha autoridade e o bundle não traz o que decidiria.

Isto não estava no escopo pedido — a tarefa pediu as duas linhas da tabela. Registro porque a
§7 do papel manda não silenciar, e proponho o encaminhamento na `propostas.md`.

### 5.2 Contradição à §6 das instruções (autorizada pelo critério 4 da §9)

A §6 do `instrucoes.md` diz que *"o `Status` do `obj_6` já declara 'RESOLVIDA POR TEOREMA
(2026-07-20)'"*, citando `REGISTRY.md` linhas 41-44. **Confere o texto, erra o dono.** No bundle,
`REGISTRY.md`:

- **linha 30**: `### F-03: Complexidade NP × Bacias CRT` — **linha 31**: `- **Status**: 🟢 EM FOCO — isomorfismo crivo↔clique + álgebra aritmética de cliques`;
- **linha 40**: `### F-04: Ponte Matemática ↔ Ciência da Computação` — **linha 41**: `- **Status**: 🔒 **RESOLVIDA POR TEOREMA (2026-07-20)** — o gap formal **não** é contingente: C-109 (no-go de Parseval) prova que a rota de variância sobre resíduos **contém** RH ∧ GRH`.

As linhas 41-44 são o bloco de **`F-04`**, não de `obj_6` e não de `F-03`. `F-03` está `🟢 EM
FOCO`. A conclusão operacional da §6 — *"esta tarefa não é descoberta, é confronto documental"* —
**permanece de pé**, porque `F-04` é justamente a fronteira fechada por `C-109`; o que corrijo é a
atribuição. O ponto importa porque o arquivo medido chama a si mesmo `fronteira3` e vive sob
`obj_6_riemann_hypothesis/`, então "fronteira3 ↔ `F-03`" é uma identificação que o bundle **não**
sustenta nem refuta. Não a decido.

### 5.3 O que a §6 das instruções acertou, e reconferi

A ressalva de originalidade está correta e a respeito nesta entrega: `REGISTRY.md` linha 154 marca
`C-109` como *"⚠️ **REBAIXADO no mesmo dia por varredura de literatura**"*, e `literatura_17.md`
linhas 3-5 abrem com *"o Teorema 1 e o Corolário 2 **já estão na literatura**"*, atribuindo a
identidade e a consequência a Fiorilli–Martin (arXiv 2008.05837). **Não escrevo que o projeto
descobriu o teorema.** O confronto desta entrega vale como diagnóstico interno: o projeto tinha
o instrumento e não o havia apontado para esta rota.

---

## 6. O que NÃO foi medido, e por quê

1. **Se a literatura de BDH admite ou não módulo fixo.** Exigiria fonte fora do bundle. Minha
   afirmação é sobre o que a linha 105 escreve, não sobre o teorema de Barban-Davenport-Halberstam;
2. **`experiments/exp04_parseval_identity.js`** não foi executado — a §10 das instruções o excluiu
   de propósito e a tarefa é textual. Nenhum número desta entrega vem de execução;
3. **As outras três linhas da tabela de "Status Formal"** (245, 246, 249). Fora do pedido;
4. **A tabela de verificação computacional das linhas 183-188** e a tabela de Number Variance das
   linhas 199-206 — nenhum daqueles números foi conferido contra fonte. Não os cito como evidência;
5. **A errata 2 de `AUD-ZETA23`** (a PCC não seria necessária) foi **lida e reportada, não
   remedida** — ver §4;
6. **Nada em `obsidian/` foi escrito.** A anotação que `OP-024` pedia no `fronteira3` **não foi
   feita** e não podia ser: é ato do dono. Esta entrega é o registro em `research/` que a §3 das
   instruções autorizou como alternativa;
7. **Nenhum status foi decidido.** Não promovo, não retrato, não classifico rigor de `C-109`,
   `C-110`, `C-111`, `F-03`, `F-04` nem da rota do `fronteira3`.

### `OP-118` — lida, não aplicável a esta ordem

`OP-118` (*"nulo entra como controle sem que ninguém meça o poder dele"*, `papel_alvo:
agente-cientifico`) chegou roteada a esta ordem por declaração de papel. **Ela não morde aqui, e a
razão é estrutural, não conveniente:** T-042 não roda modelo nulo nenhum — a §7 das instruções já
o havia dispensado, e por motivo válido (medição textual e exata, sem estatística candidata). Não
há permutação cujo poder eu pudesse medir. Registro a leitura para que a ausência de menção não
seja lida como omissão.

---

## 7. O limite exato do que esta entrega afirma

**Afirmo:** que a linha 105 de `fronteira3_limite_crt.md`, lida no arquivo congelado do bundle,
soma sobre classes de resíduo com módulo primorial único e fixo; que esse objeto é, símbolo a
símbolo, o $V_q(x)$ definido na linha 27 de `theorem1_proof.md`; que o bound alegado tem a forma
da hipótese do Corolário 2 uma vez absorvida a constante $P_k\#$ — absorção que o próprio
`fronteira3` executa na linha 123; e que a linha 247 marca `✅ Incondicional` um componente cujo
bound disponível ($N e^{-c\sqrt{\ln N}}$) é maior, por potência de $N$, que o bound de que a §5
precisa.

**Não afirmo:** que o Corolário 2 esteja correto (não o reprovei; é `C-109`, R4, com prova e
validação que não reexecutei); que a rota do `fronteira3` esteja "morta" — isso é veredito, e a
barra é `AGENTS.md` §2.5 com o `revisor-integrador`; que `C-109` seja original — `literatura_17.md`
diz que não; que a PCC seja ou não necessária no Gap 3; nem que a identificação `fronteira3` ↔
`F-03` esteja certa.

**Uma tentativa foi usada, e ela decidiu.** Não houve segunda leitura com interpretação
alternativa, conforme a §8 das instruções.

---

## 8. Fontes — todo item cita arquivo e linha

Todos os caminhos são relativos a `research/tarefas/T-042/bundle/arquivos/`.

| afirmação desta entrega | fonte |
|---|---|
| o trecho medido | `obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md`, 104-107 |
| BV com média sobre $q\le Q$, no mesmo arquivo | idem, 91 e 93 |
| $P_k\#$ é fixo (5 pontos) | idem, 123, 171, 173, 178, 231 |
| a §7 fecha em $k=4$ | idem, 238 |
| bound de Siegel-Walfisz | idem, 101 |
| bound de que a §5 precisa | idem, 125 |
| tabela "Status Formal" | idem, 243-249; Gap 1 em 247, Gap 3 em 248 |
| menção à PCC | idem, 252 |
| cabeçalho "Gap 3 FECHADO" | idem, 194 |
| definição de $V_q$ | `obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md`, 26-27 |
| a soma estrelada é sobre $(\mathbb Z/q\mathbb Z)^{*}$ | idem, 21 |
| Corolário 1 (bound implica RH por von Koch) | idem, 93-99 |
| Corolário 2 (equivalência) | idem, 103-104 |
| Corolário 3 (unitariedade) | idem, 118-128 |
| enunciado autoritativo de `C-109` e o rebaixamento | `obsidian/brain/REGISTRY.md`, 154 |
| `F-03` está `🟢 EM FOCO` | idem, 30-31 |
| `F-04` está `🔒 RESOLVIDA POR TEOREMA` por `C-109` | idem, 40-41 |
| `C-109` não é contribuição original | `obsidian/artigos/10_rh_primorial_obstructions/literatura_17.md`, 3-5 e 30-40 |
| errata 3 (a circularidade, medida antes) | `research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md`, 177-200 |
| errata 2 (PCC não seria necessária) | idem, 165-176 |

Nenhum número absoluto foi escrito com o símbolo `%`. Nenhum valor desta entrega vem de execução
de programa; todos vêm de leitura de arquivo congelado, e cada um é reconferível abrindo o arquivo
citado na linha citada.
