---
id: RC-T-330
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-330
ator: sub-arq-k
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-10T21:35:11-03:00
atualizado_em: 2026-12-10T21:50:00-03:00
---

# RC-T-330 — T-330: identidade de Parseval de C-109 verificada em Lean; enunciado fiel na parte identidade, achados menores sobre legibilidade do campo e escopo da conferencia

Revisor: `sub-arq-k`, papel `revisor-critico`. Postura: refutar. Veredito: **nenhum achado bloqueante nem maior; severidade maxima `menor`.** O que tentei derrubar e o que sobreviveu esta abaixo; nao tenho a entrega como endossada alem do que cada comando mostra.

Nota de leitura: o contrato diz "T-329" em "nenhum arquivo fora de research/tarefas/T-329" e no `prova-contexto.md` a linha de Exclusoes registra a leitura como T-330. Concordo com a leitura (erro de redacao do orquestrador, nao do executor).

## Contrato e execução

Prometido (`tarefa.md`): enunciado Lean que nomeie os objetos do claim; `lean:verificar` ok com axiomas padrao e sem `sorry`/`axiom`/`native_decide`; tabela dossie-vs-Lean com toda premissa acrescentada declarada; nada afirmado sobre RH/GRH ou unitariedade; campo `verificacao_formal` aceito pela conferencia de `validar.js` e `.lean` alterado recusado; escopo exato no dossie. Seis bracos de morte.

Medido por mim, em copia descartavel (`.../scratchpad/t330-critico/lean`, `lean/` copiado sem `.lake`, tres entradas de `registro-patch.json` acrescentadas, Mathlib ligado por `PRIMOS_LEAN_PACKAGES=C:/Users/guilh/lean/primos-lean-piloto/.lake/packages node lean/scripts/lean.js preparar`: nove pinos conferem):

- `node lean/scripts/lean.js verificar`: `ok: true`, `build_rc: 0`, `pinos_conferem: true`, 6 teoremas `OK`; os tres de C-109 com axiomas `[propext, Classical.choice, Quot.sound]`; `real 18m2.273s` (build frio dos meus modulos, Mathlib ja compilado). `sha256` do `.lean` na copia e em `outbox/codigo/C109.lean`: `3db2b64b5b37582af2feea79e383a61c323d0235bae97de4e261c5aac16f8ed0` (`sha256sum`). Os digestos, os enunciados `enunciado_como_o_lean_o_imprime` e os axiomas dos 6 teoremas do meu `verificacao.json` sao iguais, linha a linha, aos de `outbox/tabelas/verificacao-regenerado.json` (script `resumo.js`: 6 de 6 `IGUAL`, `mathlib_rev` igual).
- `node lean/scripts/lean.js controle`: `CONTROLE OK: o teorema com sorry foi reprovado (rc=1, sorryAx e varredura de fonte)`, `real 2m0.852s`; `verificacao.json` restaurado byte a byte (`cmp`, rc 0).
- Varredura de fonte: `grep -c -E "\b(sorry|admit|native_decide|axiom|unsafe|implemented_by|extern|opaque)\b" C109.lean` devolve 0. Motor: GNU grep 3.0; denominador: 1 arquivo, o `.lean` inteiro (`wc -l C109.lean` e `grep -c ""` concordam); controle positivo: `grep -c -E "\b(theorem|lemma)\b"` no mesmo arquivo devolve 10. A palavra "externa" da l.20 nao casa por `\b`, como o executor diz.
- `#print axioms` (via `lake env lean probe.lean`, `import Primos.Claims.C109`): os tres de C-109 dependem so de `[propext, Classical.choice, Quot.sound]`.
- `node outbox/codigo/ensaio-validar.js --repo . --lean <minha copia> --patch outbox/codigo/dossie-patch.md`: exit 0, `todas_conferem: true`, 10 casos; positiva aceita; `.lean` com comentario acrescentado recusado (`o .lean mudou depois da verificacao: sha256 em disco 7e0b4e4a… difere do gravado 3db2b64b…`); `ok:false`, `sorryAx`, claim trocado para C-110, teorema fora do registro e teorema inexistente recusados; dossie original sem o campo, nenhuma issue de `verificacao_formal`. As duas issues restantes no dossie da raiz temporaria (wikilink e `evidencia.log.md` ausente) sao da raiz parcial, nao do campo, como o executor declara.
- `node outbox/codigo/confere-dossie.js`: ground truth antes (`pi(10^6) = 78498`, `psi(10^6)/10^6 = 0.9996`), 7 pares (x, q), `erro_rel` maximo 2.50e-13 (relativo, entre V_q e termo chi_0 + termo caracteres), `delta_fechada` igual a `delta_literal` nos 7. Ponto flutuante: confere a **leitura** do enunciado, nao a prova.

## Achados

Resposta as perguntas do eixo de fidelidade (a)-(h) antes da lista:

- (a) A soma de V_q percorre `a : (ZMod q)ˣ` (impresso `∑ a : (ZMod q)ˣ`) e `psi(x;q,a)` e `∑ n ∈ Finset.Ioc 0 ⌊x⌋₊ with (↑n : ZMod q) = (↑a : ZMod q), vonMangoldt n` (saida de `#check` com `pp.funBinderTypes`, minha corrida). Fiel a `theorem1_proof.md` §1. Lambda e `ArithmeticFunction.vonMangoldt` do Mathlib, nao definicao propria.
- (b) `‖·‖^2` e sobre `ℝ` em V_q (o termo `psi(x;q,a) - x/φ` e real) e sobre `ℂ` em `ψ(x,χ)`; a prova usa `|·|^2` e `|ψ(x,χ)|^2`, o mesmo. Nenhuma norma onde a prova usa modulo trocado. `φ(q)` e `q.totient` com cast para `ℝ`.
- (c) A equivalencia `δ_q` forma fechada = soma sobre potencias de primo esta **provada no Lean**, nao so numerica: `sum_vonMangoldt_not_coprime` iguala `∑_{n ≤ N, ¬coprime n q} Λ n` a `∑_{p ∣ q} (Nat.log p N)·log p` (bijecao `(p,m) ↦ p^m` entre o sigma e as potencias de primo nao coprimas), `floor_logb_eq` iguala `⌊logb p x⌋₊` a `Nat.log p ⌊x⌋₊` com **`0 ≤ x`** (nao usa `x ≥ 2`), e `psiChar_one` fecha o Lema (ii) `ψ(x,χ₀) = ψ(x) − δ_q(x)`. A hipotese `x ≥ 2` do dossie so entra no `parseval_variancia_dossie`, via `by linarith`.
- (d) O tipo de `χ` esta fixado: `Finset.univ.erase (1 : DirichletCharacter ℂ q)` (l.379 do `.lean`) e `χ (n : ZMod q)`; `#check` com `set_option pp.explicit true` imprime `@DirichletCharacter Complex … q` e `@DirichletCharacter.fintype Complex Complex.commRing ⋯ q` (probe2.lean, 7 ocorrencias de `DirichletCharacter`). `Fintype` e proposicao no que importa a `Finset.univ`, entao outra instancia daria o mesmo `univ`. O `#check` gravado nao imprime o nome por convencao de pretty-print: e problema de **legibilidade**, nao de fidelidade (achado 1).
- (e) `[NeZero q]` e argumento de instancia, `3 ≤ q` e hipotese separada e nao e usada na prova (`set_option linter.unusedVariables false in` na l.363 silencia o aviso). Equivale ao dossie: quem tem `3 ≤ q` constroi a instancia. A versao geral com `0 ≤ x`: ver achado 3 sobre a frase "falsa para x<0".
- (f) `psiProg` (filtro `(n : ZMod q) = a` sobre `Ioc 0 ⌊x⌋₊`), `psiChar` (`χ n * Λ n` em `ℂ`), `erroGlobal` (`ψ − x`) e `deltaMod` (forma fechada) conferem com a notacao de `theorem1_proof.md` §1. `parseval_variancia_dossie` nao as usa no tipo; o kernel aceita `parseval_variancia q x _` porque se desdobram por definicao. Isto e verificavel: o `#check` do teorema do dossie so tem simbolos do Mathlib.
- (g) A entrega **nao** afirma nem sugere formalizacao de RH/GRH nem de unitariedade: `resultado.md` §5 e o corpo de `dossie-patch.md` dizem o contrario, e `originalidade` e declarada conhecida (`[relato: Fiorilli-Martin e Davenport citados como o dossie os cita; fontes nao lidas pela entrega]`, marcador conforme AGENTS.md §2.11).
- (h) A tabela §4 nao omite premissa: confere com minha leitura do `.lean` e do `#check` (instancia, piso natural, `n` a partir de 1, `0 ≤ x` no geral, so a cota unilateral `δ_q ≤ ω(q) log x`).

Mutacoes do enunciado (arquivos em `.../t330-critico/mut/`, `lake env lean` sobre cada um, prova original mantida): **todas reprovam**.

| mutacao | resultado |
|---|---|
| M1: tira `δ_q` do enunciado do dossie (`(ψ x − x)^2/φ`) | `error: Type mismatch` (l.380) |
| M2: soma sobre todos os `χ` (inclui `χ₀`) em vez de `erase 1` | `error: Type mismatch` (l.381) |
| M3: `x` no lugar de `x/φ(q)` em `V_q` | `error: Type mismatch` (l.381) |
| M4: tira `δ_q` do `parseval_variancia` geral | `error: linarith failed to find a contradiction` (l.361) e `Type mismatch` no teorema do dossie |

`lean:controle` **nao** detecta nenhuma das quatro (ele so cria um modulo com `sorry`); a deteccao de enunciado trocado e do crítico e aqui foi medida. Cada mutacao leva cerca de 1 minuto com o Mathlib quente (1m1.354s, 1m2.912s, 1m6.369s, 1m12.587s).

Lista de achados:

1. **menor — o enunciado gravado esconde o tipo de `χ` e a precedencia da soma.** `enunciado_como_o_lean_o_imprime` (em `verificacao.json`) mostra `∑ χ ∈ Finset.univ.erase 1, ‖…‖` sem o nome `DirichletCharacter`, e `∑ n ∈ …, vonMangoldt n - x / ↑q.totient` sem parenteses; a leitura certa (soma de `Λ` menos `x/φ`) depende da precedencia de `∑` do Mathlib e do fonte, que tem parenteses explicitos. O executor ja declara a omissao (§6 braco 1). Nao muda a fidelidade, medida por (d) e por M3. Menor conserto: o dossie registrar que a leitura do `#check` exige `pp.explicit`/o fonte, ou o integrador anexar a saida de `pp.explicit` ao `.log.md`.
2. **menor — a conferencia de `validar.js` nao distingue qual teorema registrado e o alvo.** Na minha copia, `conferirVerificacaoFormal({teorema: "Primos.Claims.C109.deltaMod_le_card_mul_log", modulo: "Primos.Claims.C109"}, "C-109", raiz)` devolve `{"ok":true,"motivos":[]}`, e o caso G do ensaio aceita `parseval_variancia`. O campo aponta o teorema certo, mas que ele e a identidade e leitura, nao conferencia. E o limite que o corpo do patch ja declara (item "Limite da conferencia"); registro para o integrador nao tomar `verificacao_formal` como prova de qual enunciado foi formalizado. Menor conserto: nenhum de codigo; manter a ressalva abaixo no dossie.
3. **menor — "a identidade nao vale para x<0" esta acima do medido, para o lado do executor e da minha propria sondagem.** `resultado.md` §2 item 2 diz que "por leitura" falha para `x<0` e "nao medi". Honesto. Minha sondagem em JavaScript (`neg.js`, modelo de `δ_q` com `⌊logb p x⌋₊` = `max 0 ⌊log|x|/log p⌋`, **nao** e Lean) mostra que a igualdade **falha** em `q=3, x=-10`, `q=5, x=-10`, `q=6, x=-2`, `q=30, x=-2` e **vale** em `q=3, x∈{-0.5,-1,-2}`. Entao "falha para algum `x<0`" e correto e "falha para todo `x<0`" nao. Nao afeta a entrega porque o teorema geral exige `0 ≤ x`. Menor conserto: dizer "falha para algum `x<0` (ex.: q=3, x=-10, modelo JS)" se a frase for mantida.
4. **menor — §9 de `resultado.md` extrapola para C-100, C-101, C-105 e "claims de Paley do lab sato-tate" sem os ter lido.** Escrito como "Sim", com hedge sobre classes B; e leitura/analogia, nao fato do repositorio (AGENTS.md §2.10), e esta sem o marcador. Nao e conclusao da tarefa. Menor conserto: prefixar com "lendo, parece que" ou deixar para a proposta que o planejador aceitar.
5. **menor — `modo_sustentacao` do dossie ja lista `demonstracao_formal` sem a relacao `demonstra`, e o patch nao mexe.** Correto (o schema diz que o campo nao autoriza nenhuma das duas coisas, e o corpo do patch repete). Registro para o integrador nao concluir que o campo regulariza essa linha. Medido: `grep -c "demonstracao_formal" research/evidencias/brain/C-109/evidencia.md` devolve 1.

Nenhum bloqueante: o criterio de morte nao dispara em nenhum dos seis bracos pelas minhas medicoes (1: `#check` nomeia `(ZMod q)ˣ`, `ArithmeticFunction.vonMangoldt`, `Chebyshev.psi`, `Finset.Ioc`, `Finset.univ.erase 1` e, com `pp.explicit`, `DirichletCharacter`; 2: `ok:true`, axiomas padrao, 0 palavras proibidas; 3: toda diferenca na tabela §4; 4: nao afirma; 5: ensaio reproduzido; 6: o build fecha).

## Explicação rival

Rival 1, "o Lean passa porque o enunciado ficou vazio ou tautologico (identidade em `Z[q]`, licao de OP-691)": excluido. O tipo contem `vonMangoldt`, caracteres de Dirichlet e `Chebyshev.psi`; as mutacoes M1-M3 reprovam, entao nao e uma identidade que valha com qualquer termo no lugar. Gate de tautologia (papel §3): a identidade nao e formula de `p` primo; vale para `q` composto (primoriais do dossie), e a avaliacao fora do dominio (`x<0`) falha para alguns `x` (achado 3), entao tem conteudo aritmetico. Sem erro-zero-em-amostra: a conferencia numerica e do enunciado, nao dos dados de uma identidade polinomial.

Rival 2, "o teorema do dossie e o geral vestido e o dossie nao nota": excluido; `parseval_variancia_dossie` e `parseval_variancia` com `x ≥ 2` e `q ≥ 3` mais fortes que o necessario e a tabela §4 o diz.

Rival 3, "a entrega passa pela conferencia por motivo diferente do declarado (conferencia so confere digesto)": **nao excluido como leitura da conferencia**, e o proprio schema declara (limite F de T-326). O que a fecha para o enunciado e a minha mutacao e a leitura acima; para o `.lean` compilar hoje, o `verificar` reproduzido em copia. Nao ha aqui afirmacao de que `validar.js` julga o enunciado.

Rival 4, "o ground truth numerico e circular": o `confere-dossie.js` mede V_q por definicao (`psi(x;q,a)`) e os caracteres construidos de verdade (nao usa a identidade); confere pi(10^6) e `psi/x` antes. A coluna `delta_literal` e calculada pela soma sobre `p^m ≤ x`, independente da forma fechada. Nao e circular para o proposito declarado (leitura do enunciado).

## O que não caiu

- Os seis bracos do criterio de morte, por medicao propria (secao "Contrato e execução").
- Fidelidade do enunciado `parseval_variancia_dossie` contra Teorema 1 de `theorem1_proof.md` na parte identidade: (a) a (h) acima.
- As quatro mutacoes do enunciado reprovam; a prova nao fecha com `δ_q` removido, `χ₀` incluido ou `x/φ` trocado por `x`.
- Pergunta 9 (ausencia/ineditismo): a entrega nao reivindica ineditismo e rotula as fontes externas como nao lidas (`[relato: …]`). Afirmacao de ausencia "nenhum lema do Mathlib faltou" e verificada pelo build que reproduzi; as palavras proibidas ausentes do `.lean`, com motor, denominador e controle positivo acima.
- Pergunta 10 (selecao de fontes): `bundle/prova-contexto.md` traz uma unica linha em Exclusoes (a leitura "T-329" como T-330); o bundle inclui o dossie, `theorem1_proof.md`, `lean/*` e `validar.js`, e nao inclui `experiments/exp04_parseval_identity.js` nem `literatura_17.md`. Nenhuma das duas mediria o enunciado Lean por outro caminho nem e precedente que altere a conclusao (a entrega e instrumento declarado conhecido). Nao bloqueante.
- A recusa do executor de afirmar RH/GRH e a declaracao de que o campo nao autoriza `demonstracao_formal`/`demonstra`.

## Ressalva exata para o campo `verificacao_formal` do dossie C-109

O enunciado Lean `Primos.Claims.C109.parseval_variancia_dossie` **pode ser lido como o claim C-109 na parte identidade**, e so nela. Texto minimo que o dossie deve carregar junto do campo (o corpo de `dossie-patch.md` ja diz o essencial; os pontos em negrito sao o que falta ou deve ficar explicito):

> `verificacao_formal` cobre somente a **primeira frase** da afirmacao A-BRAIN-C-109: a identidade exata de Parseval, para todo q ≥ 3 e todo real x ≥ 2, com ψ(x;q,a) = ∑ Λ(n) sobre 1 ≤ n ≤ ⌊x⌋ e (n : ZMod q) = a, a nas unidades de ZMod q; χ percorrendo `DirichletCharacter ℂ q` com χ ≠ 1; Δ = ψ(x) − x e δ_q = ∑_{p∣q} (log p)·⌊log_p x⌋ (piso natural, **a equivalencia com a soma sobre potencias de primo e provada no Lean**). **Nao** cobre a segunda frase ("Logo V_q ≪ x log^B x ⇔ RH ∧ GRH(mod q)"), nem a terceira (unitariedade impede reorganizacao primorial/CRT), nem a validacao numerica, nem a originalidade (resultado conhecido). A conferencia de `validar.js` confere coerencia do artefato gravado; **que o campo aponte a identidade e nao outro teorema registrado de C-109 e leitura do critico (RC-T-330), nao conferencia de maquina.**

## Oportunidades

- Propostas do executor decididas (rito do papel, §12): 1 e 2 **confirmadas** e encaminhadas (`Z-119` para a proposta 1, defeito de ferramenta do fluxo roteado pela zeladoria, com a ressalva de que nao reproduzi o ENOENT e que a leitura de `montar-contexto.js` l.238-264 sugere que o suporte as duas moradas ja existe; `OP-1094` para a proposta 2, `registro`, que reproduzi por leitura de `lean/scripts/lean.js` l.151 e pelo meu proprio uso de `<raiz>/lean`). A proposta 3 (Cor. 1 e a parte para caracteres do Cor. 2 em Lean) foi **recusada**: e mais instrumento sobre o mesmo resultado conhecido, sem delta no estado da arte (AGENTS.md §2.13), e as duas desigualdades sao algebra finita que o fluxo pode pedir quando houver um claim que dependa delas; o motivo gravado pela ferramenta foi "nao selecionada pelo revisor", e o criterio e este.
- Observacao (nao e parecer): uma linha em `lean/README.md` §4 dizendo que o `#check` gravado nao imprime o tipo de `χ` e que a leitura de fidelidade pede `pp.explicit` (achado 1).
