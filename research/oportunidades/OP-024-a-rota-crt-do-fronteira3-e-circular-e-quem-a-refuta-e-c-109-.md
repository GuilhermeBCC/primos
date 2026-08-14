---
id: OP-024
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: AUD-ZETA23 errata 3, achado por revisao adversarial em 12/ago
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-024 — a rota CRT do fronteira3 e circular, e quem a refuta e C-109 do proprio projeto

## Oportunidade

`obsidian/brain/objetivos/obj_6_riemann_hypothesis/analises/fronteira3_limite_crt.md`,
linhas 104-107, invoca Bombieri-Vinogradov *"via Barban-Davenport-Halberstam"* para afirmar,
com o modulo primorial **fixo**, que $\sum_a |\psi(N;P_k\#,a) - N/\varphi(P_k\#)|^2 \ll N P_k\# (\ln N)^B$.

BDH e media sobre $q \le Q$; para $q$ **fixo** nao entrega isso. O que a linha assume e
exatamente $V_q$ com $q$ fixo — **o objeto de `C-109`** — e o Corolario 2 de
`obsidian/artigos/10_rh_primorial_obstructions/theorem1_proof.md` prova que esse bound
equivale a `RH ∧ GRH(mod q)`. **A rota supoe o que quer provar.**

Sintoma confirmatorio: se o bound do §4 valesse para todo $N$, a RH sairia de imediato por
von Koch e os §§5-7 daquele documento seriam superfluos — sinal de que o bound **e**
RH-e-mais, nao insumo para ela.

Dois defeitos menores na mesma tabela de "Status Formal":

- **Gap 1**, marcado `✅ FECHADO` via Siegel-Walfisz, **nao fecha**: SW da erro
  $O(N e^{-c\sqrt{\ln N}}) = N^{1-o(1)}$, ordens de grandeza acima do $\sqrt N (\ln N)^{B/2}$
  que o §5 exige;
- **Gap 3** afirma que o nao-cancelamento incondicional *"requer a Montgomery Pair
  Correlation Conjecture"*. Nao requer: por Landau/Phragmen, um zero com
  $\mathrm{Re}\,\rho = \Theta > 1/2$ ja forca $\psi(x)-x = \Omega_\pm(x^{\Theta-\varepsilon})$
  ao longo de uma sequencia, e uma sequencia basta porque o bound superior e reivindicado
  para todo $N$.

## Por que vale

O projeto produziu em `C-109` o teorema que mata esta rota e **nunca pos os dois lado a**
**lado**. A rota segue documentada em `obj_6` como caminho para a RH, sem nenhuma marca de
que esta fechada. Enquanto durar, qualquer diretor ou agente que leia `obj_6` pode reabri-la
e gastar ciclos numa circularidade ja demonstrada internamente.

O custo de descobrir tarde ja se materializou: foi preciso uma revisao adversarial vinda de
outro assunto para alguem notar que dois documentos do proprio projeto se contradizem.

## Custo estimado

Baixo, e nao envolve matematica nova: anotar o `fronteira3` apontando `C-109` e a
circularidade, e corrigir as duas linhas da tabela de status.

**Cuidado de escopo:** `obsidian/` e intocavel por todos os papeis do fluxo. A anotacao e
ato do dono, ou entra como documento em `research/` que aponta para la — nunca como escrita
no legado.

## Critério de morte

A medicao e **textual e exata**: o quantificador sobre $q$ nas linhas 104-107.

Se a releitura mostrar que o bound alegado **nao** e $V_q$ com $q$ fixo — por exemplo se
houver media sobre modulos escondida na notacao, ou se $P_k\#$ ali variar com $N$ de modo a
cair no regime legitimo de BDH —, entao nao ha circularidade, a tarefa falha pelo proprio
criterio, e o registro fica como leitura errada de quem abriu esta oportunidade.

## Busca de duplicata

`OP-022` cobriu o impacto do resultado externo sobre os claims e concluiu *sem impacto*;
este achado e **interno** e nao veio do resultado externo, veio da revisao adversarial dele.
Busquei `fronteira3`, `CRT` e `circular` em `research/oportunidades/*.md`: nenhuma ocorrencia.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
