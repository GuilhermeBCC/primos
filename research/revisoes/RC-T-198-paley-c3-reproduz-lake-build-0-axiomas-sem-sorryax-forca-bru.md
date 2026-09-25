---
id: RC-T-198
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-198
ator: agente-4
severidade: menor
estado: aberta
origem: T-198
criado_em: 2026-09-25T03:47:33-03:00
atualizado_em: 2026-09-25T03:47:33-03:00
---

# RC-T-198 — paley_c3 reproduz (lake build 0, axiomas sem sorryAx, forca bruta 17/17); restam defeitos de proveniencia e de redacao que nao tocam a prova

Autoria intelectual da frente: Guilherme Farias Lima. Parecer de mérito de `agente-4`
(`revisor-critico`), que não executou nem montou T-198 (eventos `000002`–`000007` são de
`codex-ator-c` e `agente-1`, `grep ator: eventos/*`).

## Contrato e execução

**Prometido** (`tarefa.md`): transcrever com linha citada a fórmula de c3 de fonte do lab,
enunciá-la em Lean 4/Mathlib sobre corpo finito genérico com Paley por caractere quadrático,
provar sem `sorry`, entregar build e `#print axioms`; não tentar c4.

**Medido pelo revisor, com comando:**

- `bash outbox/codigo/regenerar-c3.sh research/tarefas/T-180/outbox research/tarefas/T-198/outbox <scratchpad>/agente-4-T-198/build /c/Users/guilh/lean/primos-lean-piloto/.lake/packages`
  → `EXIT_CODE=0`, `Build completed successfully (8765 jobs)`, `rc_build=0 rc_pinos=0`,
  `paley_c3` e `paley_c3_div` com `depends on axioms: [propext, Classical.choice, Quot.sound]`;
  9 de 9 pacotes com `got = want` em `logs/pinos.txt`; 48 s de parede.
- `git -C <pacote> status --porcelain --untracked-files=no | wc -l` → `0` nos 9 pacotes
  (nenhum Mathlib local alterado sob o mesmo commit).
- `tr -d '\r' < outbox/codigo/paley-c3.lean | sha256sum` → `f81c6d62…8fd3f`, igual ao de
  `resultado.md` §2; `grep -n "sorry\|axiom\|admit\|native_decide\|implemented_by\|extern\|unsafe\|opaque"`
  → só as linhas 277–279 (comentário e os dois `#print axioms`).
- `node outbox/codigo/verifica-c3.js` → exit 0, `# linhas divergentes: 0`, saída idêntica a
  `tabelas/verifica-c3.tsv` (`diff` após `tr -d '\r'`): 17 corpos, incluindo GF(9), GF(25), GF(49).
- `sed -n 90,110p` do FICHAMENTO congelado: linhas 94–95 trazem
  `K_3(G(q)) = q(q-1)(q-5)/48` (Corolário 2.10), linha 28 a condição `q ≡ 1 mod 2k`,
  linhas 100–102 a rota por grau e vizinhos comuns — exatamente a rota do `.lean`.

Leitura do `.lean` (não execução): `paleyGraph` define `Adj x y := quadraticChar F (x - y) = 1`
sobre `[Field F] [Fintype F] [DecidableEq F]` com `hq : Fintype.card F % 4 = 1`; o teorema
conta `#((paleyGraph F hq).cliqueFinset 3)`. Não é identidade em inteiros: o lado esquerdo é
cardinal de um `Finset` de 3-cliques de um grafo definido pelo caractere.

**Lacuna:** nenhuma no mérito matemático. As lacunas são de proveniência e de redação (achados).

## Achados

1. **menor — critério 3 atendido por fonte legada do lab, não pelo `lab.md`.** A fórmula vem de
   `fontes-legadas/labs/sato_tate_vertical_cliques/referencias/FICHAMENTO_ESTADO_DA_ARTE.md`,
   não de `research/labs/sato-tate-vertical-cliques/`. A entrega declara isso (§1) em vez de
   esconder. Leio como atendido em substância (fonte do mesmo lab, linha citada, conteúdo
   conferido acima). Menor conserto: nenhum na entrega; o integrador registra a leitura.
2. **menor — critério 2 cita `FiniteField` e o tipo usa `Field + Fintype`.** A entrega afirma
   que o Mathlib do pino não tem classe `FiniteField` (§2, por `grep` do executor; não
   reexecutei). Mesmo que tivesse, `Field + Fintype` é a forma genérica equivalente e a usada
   pelos lemas do próprio Mathlib (`quadraticChar`). Não é morte. Menor conserto: nenhum.
3. **menor — ambiente "regenerado" é por junction para pacotes já baixados, não por
   `lake exe cache get`.** Declarado (§3). Os pinos conferem e as árvores dos 9 pacotes estão
   limpas (comando acima), e `#print axioms` não tem `sorryAx`, então um `.olean` adulterado
   precisaria mudar definição sem mudar commit nem árvore git. Menor conserto: quem quiser o
   ambiente frio roda o script sem o 4º argumento.
4. **menor — afirmação de fato do repositório desmentida por medição.** `resultado.md` §0 diz
   que `outbox/.lean-work/` "não existe mais no disco"; em 2026-09-25T06:48:19Z
   (`date -u -Iseconds; ls -d outbox/.lean-work`) ele existe, com `Attempt.lean` e
   `Discovery.lean`. Além disso `outbox/codigo/verifica-c3.js` mudou no autocommit `ef1253f7`,
   5 s depois do evento `000007` (`git log`, `criado_em` do evento), sem autor registrado; a
   mudança é refatoração e a saída é idêntica. Nada disso sustenta a prova: o build usa só
   `codigo/paley-c3.lean` (o `Basic.lean` de `.lean-work` tem outro sha256, `7c441dd4…`).
   Menor conserto: corrigir a frase de §0 para o que foi medido e quando. Encaminhado como `OP-785`.
5. **menor — §6 chama a checagem numérica de "ground truth do contador"** para Paley(5) e
   Paley(9). As duas linhas estão na tabela (0 e 6) e batem com C5 e K3□K3; o controle é
   pequeno, mas coerente, e não é parte da prova. Sem conserto necessário.

Nenhum achado é `maior` ou `bloqueante`: nenhum reduz o escopo do que a entrega afirma em §7.

## Explicação rival

- **A prova é de um grafo que não é Paley.** Excluída por leitura da definição (adjacência
  `χ(x−y)=1` = diferença quadrado não nulo, a mesma da fonte linha 27) e pelo contador
  independente em JS, que usa a mesma adjacência e bate em 17/17 corpos contra a fórmula.
- **Identidade polinomial sem conteúdo aritmético (gate de tautologia).** Não se aplica no
  sentido numérico: não há ajuste a dados; o teorema quantifica sobre instâncias de `Field` e
  o lado esquerdo é contagem de cliques. O controle `(q−3)/48` mostra que a tabela discrimina
  fórmulas vizinhas.
- **Build passou por `sorry` escondido ou axioma extra.** Excluída por `#print axioms`
  reproduzido pelo revisor e por árvores limpas nos pacotes.
- **Hipótese inconsistente (teorema vacuamente verdadeiro).** `Field + Fintype + card % 4 = 1`
  é satisfeita por `ZMod 5` e pelos corpos da tabela; não é vacuidade.

## O que não caiu

A afirmação de §7 da entrega sobrevive inteira: para todo corpo finito com `|F| ≡ 1 mod 4`, o
grafo definido tem `q(q−1)(q−5)/48` 3-cliques, verificado pelo kernel do Lean nos pinos de
T-180, reproduzido em diretório novo por este revisor. Nenhum critério de morte disparou. A
entrega não reivindica ineditismo (pergunta 9: a fórmula é declarada conhecida, com fonte), e a
exclusão do resto do lab no bundle (pergunta 10, `bundle/prova-contexto.md` "Exclusoes") não
mudaria a conclusão: a única divergência conhecida, `(p−3)/48`, está no próprio fichamento
incorporado e é refutada pela prova. Isto é resultado de execução e insumo para a barra de
`AGENTS.md` §2.5; não é promoção de claim.

## Oportunidades

- `OP-784` (registro): `(p−3)/48` do README histórico agora tem artefato que o refuta.
- `OP-785` (defeito): escrita sem evento na outbox durante lease; inclui o achado 4.

Ambas vêm de `outbox/propostas.md`, confirmadas por `propor.js confirmar --aceitar 1,2`.
