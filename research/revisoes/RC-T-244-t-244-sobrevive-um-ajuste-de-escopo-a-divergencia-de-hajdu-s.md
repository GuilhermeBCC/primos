---
id: RC-T-244
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-244
ator: critico-T244-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-13T12:53:40-03:00
atualizado_em: 2026-10-13T12:59:03-03:00
---

# RC-T-244 — T-244 sobrevive; um ajuste de escopo: a divergencia de Hajdu-Saradha resolvida pelo corpo so vale para as paginas lidas e a origem segue hipotese

## Contrato e execução

Prometido: blocos A e B visíveis para o draft, entradas de `.log.md` (criar/anexar), overlays nos dois PSQ, texto opcional para C-020, `verifica-t244.js`. Medido: `node research/tarefas/T-244/outbox/codigo/verifica-t244.js` reexecutado por mim (Node, exit 0, `falhas: 0`); saída idêntica byte a byte a `tabelas/verifica-t244.txt` (`diff` vazio). Compilação: extraí os dois blocos de `nota-datada.md` com script próprio, inseri-os no draft ATUAL (já com o bloco de T-241; 269 linhas) numa cópia no tmpdir do sistema, nas âncoras de texto (fim dos blocos de T-232) e rodei `pdflatex`; cópia original e cópia com blocos dão o mesmo erro (só `codigo/figures/fig3_quadratic_scaling.png` ausente, fatal), ou seja, os blocos não introduzem erro. Lacuna: nenhuma sobre o que prometeu; a compilação não chega ao PDF por causa das figuras ausentes, defeito pré-existente.

Fato novo (T-241 aplicada, `.log.md` do draft com 2 entradas): `nota-datada.md` §0 diz que o bloco de T-241 estava como comentário `%` e manda o integrador escolher entre criar e anexar o log. Isso é desatualização de **aplicação**, não de mérito: vale a variante "anexar" (próximo número 3), âncoras por texto continuam únicas (conferi: `endA` l.109, `endB` l.235 no draft de hoje). A divergência declarada em §0 já não existe e a frase pode ser ignorada.

## Achados

**1. (menor) "the body settles it" / "Divergência de terceiros, resolvida pelo corpo" é mais forte que a evidência de 1971.** O bloco B e os overlays dizem que o corpo resolve a divergência de expoente. O que sustenta: Teorema 2 de 1971 (p. 2, extrato IWA-1971) escreve `log² r`, e o Corolário de 1978 `log² r`. Mas 1971 foi lido em 6 de ~30 páginas; a asserção de que Hajdu–Saradha "atribuem ao artigo de 1971 algo que ele não escreve" vale para as páginas lidas, e a origem do erro é hipótese não testada de T-240 (o texto a rotula assim; ok). O bloco já traz o recuo ("pages read"), mas o título do parágrafo dos PSQ ("resolvida pelo corpo") e o "settles it" do bloco B soam sem a ressalva. Menor conserto: "resolvida pelo corpo, nas páginas lidas" / "settles it for the pages read". Não derruba nada: T-240 usa "Resolução" na seção 3 do resultado.md com a mesma base, e o OP-910 segue aberto.

**2. (menor) Remissões do bloco A a nota invisível.** Bloco A (visível) manda ver "the dated note after the Related Work paragraph", que é comentário `%` de T-232 (invisível no PDF). Conserto: dizer "in the source comment".

**3. (menor, rito) `tarefa.md` grava `papel: revisor-integrador`.** Não afeta o mérito: o conteúdo é de cientifico (proposto/escrito por `cientifico-T244-s1`), distinto do crítico e do integrador futuro. O executor já registrou isso em `propostas.md` como defeito (classe `nao-classificada`).

## Explicação rival

Rival mais barato para "o corpo resolve a divergência": Hajdu–Saradha citam outro resultado de Iwaniec (uma variante do Teorema 1 de 1971 nas pp. 4-27 não lidas) em que `log r` aparece. Não excluída por leitura, mas o enunciado do Teorema 2 e a descrição de 1978 do resultado (1) de 1971 dizem `log²`, e o próprio bloco B assume só "pages read". Registrado em achado 1, não bloqueante.

## O que não caiu

- Pergunta 1: cotas citadas batem com `T-240/outbox/resultado.md` §1 e com o extrato congelado (1978 Corolário `C(r) ≪ r² log² r` arbitrários, Teorema com `c∏(1−1/qᵢ)⁻¹r² log r`; 1971 Teorema 2 `C₀(r) ≪ r² log² r`; `[3]` = 1971 conferido em IWA-1978 linhas 140-142; Vaughan `log⁴` l.126-128 do extrato). Marcas de profundidade (1971 pp. 1-3 e 28-30; 1978 pp. 227-229 só OCR) acompanham cada afirmação nos blocos e nos overlays.
- Afirmações de ausência ("sem cota sem log") vêm limitadas às páginas lidas (pergunta 9 do papel: passa).
- Pergunta 3 do ataque: OP-877/021a aparece como "not verified by it", "Lean unchecked", "não verificado por este projeto", nos blocos, nos PSQ e no texto C-020.
- Pergunta 4: texto de C-020 sem posição medida é declarado "não medido" e condicionado a `## Limitações` única e a T-227 aplicada ali; aceitável como opcional, com "não aplique e registre" como saída.
- A frase citada de T-232 ("None of the lines read attributes a plain O(n^2) to Iwaniec"; "the body ... was NOT read") existe no draft (l.217 e l.229).
- Nada é promovido nem retratado; `l.29` fora, certo (só cita tema).

## Oportunidades

- Nenhuma nova além da já proposta pelo executor (papel gravado em `tarefa.md`). Ver `propostas.md` e confirmação.
