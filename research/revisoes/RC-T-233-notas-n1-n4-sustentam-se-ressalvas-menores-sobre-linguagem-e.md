---
id: RC-T-233
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-233
ator: critico-T233-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-11T22:55:38-03:00
atualizado_em: 2026-10-11T23:02:41-03:00
---

# RC-T-233 — Notas N1-N4 sustentam-se; ressalvas menores sobre linguagem em N2 e motor rg

## Contrato e execução

Prometido: quatro notas datadas (N1, N2 no preprint 09; N3 no dossiê de C-081; N4 na cópia preparada de SRC-BRAIN-REGISTRY), sem retratar implicação, sem "razão nova", com Ankeny `[NÃO LIDO]`, e critério de morte medido com controle positivo. Medido por mim, reexecutando: `node research/tarefas/T-233/outbox/codigo/verifica-trechos.js` saiu 0 com `RESULTADO: ok` (31 trechos, 8 linhas estruturais, controles positivos `Graham–Ringrose` nas l.40/46 do dossiê, 0 linhas de ressalva nas janelas do .tex); `verif-bundle.js` deu `65 linhas; conferem 65; divergem/ausentes 0`. Estrutura da cópia preparada (não reconferida pelo executor), lida por mim com `sed -n 32,37p` e `grep -n '^### F-03'`: l.34 é a última linha `>` (verificação pendente), l.35 vazia, l.36 `---`, F-03 na l.63, "Próximos passos" na l.67, célula C-081 na l.167. Bate com N4. Lacuna: nenhuma que altere a conclusão.

## Achados

1. **menor, N2 (item ii).** "item (ii) gives no running-time bound for the algorithm" é mais forte que a lógica: premissa falsa torna a implicação vácua, mas não prova que o algoritmo não rode naquele tempo. Menor conserto: "gives no bound derived from this premise". A nota já diz que não retrata a implicação; o ajuste é só de palavra.
2. **menor, motor da busca de ausência (AGENTS §2.10, item 1).** `rg` não é binário neste ambiente: `which rg` falha e `type rg` mostra função de shell que reinvoca `claude.exe` com `ARGV0=rg`. A versão reproduz (`rg --version` imprimiu ripgrep 14.1.1 nesta sessão) e o harness do script leu (controles positivos reencontrados), então o zero reproduz aqui. Mas o motor depende de `claude.exe` e deve ser nomeado assim, não como "ripgrep 14.1.1" simples. Menor conserto: acrescentar "(via função rg -> claude.exe)" ao registro do motor.
3. **menor, N3 "Só o semiplano livre de zeros é novo, segundo o próprio release".** A l.80-84 de 003b diz que a cota polilog de n(p) segue do semiplano livre de zeros pelo método de Rodosskiĭ; a leitura "só isso é novo" é inferência do executor, não frase da fonte, e 003a chama as consequências de clássicas (frase citada pelo executor, l.282 de 003a, não reconferida por mim). Menor conserto: trocar por "o release atribui a passagem a Rodosskiĭ; o que ele apresenta como novo é o semiplano".
4. **menor, N3 "passa a haver uma razão (condicional a 003a)".** Beira "razão nova", mas a nota imediatamente abaixo declara que sob GRH a mesma conclusão já valia e que 003a só a torna incondicional. Aceitável; cuidado do integrador para não encurtar o bloco.

## Explicação rival

Que as notas sejam redundantes com o aviso já existente no dossiê (l.46: "falso por citação", "Retratação não executada"). Excluída: o dossiê cobre só o aviso de falsidade, não a cota superior de 003a; o preprint não tem aviso algum (0 linhas de ressalva nas janelas; 16 termos, só `non-residue` l.125, alheio). Linguagem: nenhuma nota afirma "ω = O(log p) é falso" em voz própria. Dizem "o registro do projeto registra como falso por citação", com a perna Graham–Ringrose "citada e nunca lida, contestada (OP-209, OP-333), não retratação executada". Isso bate com `REGISTRY.md` l.130, MED-C081 §6 (l.124-128, "falso por citação", argumento condicionado a Graham–Ringrose 1990) e OP-106 (histórico #5, "falsa por citação, nao so por medicao", exato 1,5512 em MED [relato: saída de grep -n sobre MED-C081 l.99, nesta sessão]). A evidência é, portanto, citação mais medição de tendência, não prova própria: o projeto diz "falso por citação" e as notas reproduzem esse grau, sem promover a "demonstrado".

## O que não caiu

- Critério de morte: não dispara (reexecutado, controle positivo ok).
- Pergunta 9 (ausência/ineditismo): as ausências afirmadas (N1/N2 sem aviso) levam denominador (1 arquivo, 0 ilegíveis), controle positivo e leitura fora do instrumento das janelas; N3/N4 mantêm Ankeny `[NÃO LIDO]` e Graham–Ringrose/Hanson–Petridis `[NÃO LIDO]`. Nenhuma "razão nova".
- Pergunta 10: a exclusão de SRC-BRAIN-REGISTRY do bundle (dual-write) foi compensada pela estrutura declarada, que reconferi.
- N2 não retrata a implicação (diz expressamente que não); N1 e N2 não alteram linha existente. Linhas de inserção e trechos verbatim conferem.
- Não há fórmula fechada nem constante numérica nova: gate de tautologia não se aplica.

## Oportunidades

- Registro menor: o texto de N1/N2 cita "the project's registry" e "never read by this project" dentro de um preprint com publicação retida (DEC-011); a decisão de manter essa autorreferência numa superfície futuramente pública é do integrador/dono, não achado.
