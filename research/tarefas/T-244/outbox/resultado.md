---
id: T-244.resultado
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-244
ator: cientifico-T244-s1
bundle_id: bundle:9ae02fc1-a0f1-4c7d-bda1-5359a24cb33d
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# T-244 — notas datadas com o corpo de Iwaniec 1971 e 1978: texto pronto para aplicar

**Estado de execução: `passou`** (critério de morte de `tarefa.md` não atingido nos dois ramos, seção 1). **Rigor: R1**
(registro de leitura de fonte primária feita por `T-240`; nenhuma hipótese numérica testada). `passou` mede que as notas
estão prontas, conferidas e compilam; não diz que alguma hipótese do projeto foi provada. Esta tarefa **não aplica** nada:
escreveu só na `outbox`. Quem aplica é o `revisor-integrador`, depois da barra `AGENTS.md` §2.5.

## 1. Critério de morte

1. **Ramo 1 (as três formas reencontradas).** `node research/tarefas/T-244/outbox/codigo/verifica-t244.js` (Node v26.7.0, saída
   em `tabelas/verifica-t244.txt`, `falhas: 0`) reencontra nos extratos copiados para o bundle: T1/T2 (1971, `C_0(r) << r^2 log^2 r`,
   linhas 61 e 66 do extrato), T6/T7 (1978, `C(r) r2 log2 r` na l.111 e `C0(r) r2 log2 r` na l.90) e T13/T14 (Hajdu–Saradha `r2 log r`
   na l.49; Costello–Watts `(k log k)2` na l.60), com 5 controles negativos ausentes (N1-N4, N6). Na etapa 0 o `verifica-t240.js` original
   foi rodado e a saída é idêntica à publicada por `T-240` (`diff`, 24 trechos, 6 controles).
2. **Ramo 2 (nota datada que já cita o corpo lido).** Etapa 0, `node research/ferramentas/busca-literal.js buscar --termo "T-240" --em artigos
   --em research/linhagens --controle "T-232::research/linhagens/psq/PSQ-primos-gaps-resumo.md" --permitir-ilegiveis`: motor `rg-harness`, [relato: `arquivos_varridos` = 1170 na montagem] arquivos
   varridos na montagem e [relato: `arquivos_varridos` = 1174 numa repetição ao fim da etapa 1, a árvore cresceu], 17 ilegíveis (PDF/PNG) na montagem, **0 hits** nas duas; controle positivo reencontrado (5 hits na montagem). Também 0 hits para `C_0(r)`, `RC-T-240` e `OP-903` na mesma
   raiz (controle `Demonstratio`). É "zero hits para estas consultas", não ausência total: 17 arquivos binários não foram lidos. Dentro do bundle, o
   verificador confirma 0 ocorrências de `T-240` no draft e nos dois RESUMO. **Não atingido.**

## 2. O que foi produzido (`nota-datada.md`)

| alvo | forma | onde |
|---|---|---|
| draft da Frente C, "Quadratic Scaling" e abstract (hoje l.23 e l.76) | bloco A, nota VISÍVEL (marcadores de `FONTES-E-ESCRITA` §7.2) | depois do bloco de `T-232` dessa subseção (âncora por texto, hoje depois da l.88) |
| draft, Related Work (hoje l.190, "was proved by Iwaniec") | bloco B, nota VISÍVEL, com a cota exata de 1978 e 1971, a divergência de terceiros e `OP-877`/021a como apoio **não verificado** | depois do bloco de `T-232` do parágrafo (âncora por texto, hoje depois da l.214) |
| `PSQ-primos-gaps-resumo.md` (l.22 "Analítico ✅") | overlay por `sobrepor-nota.js --local cabecalho` | cabeçalho, depois da última nota |
| `PSQ-complexidade-np-bacias-crt-resumo.md` (l.37 "alinhado com Iwaniec", l.22) | idem | idem |
| errata das notas de `T-227` | parágrafo dentro dos dois overlays e nota extra no dossiê C-020 | `nota-datada.md` §2 e §3 |
| errata da nota de `T-232` | o bloco A do draft (a ressalva "NOT read" está só no draft e no `nota-datada.md` de `T-232`; as notas de `T-232` nos PSQ não falam de Iwaniec) | §1 |

A cota que as notas registram (cada trecho conferido): Iwaniec 1978, Corolário, `C(r) ≪ r² log² r` para primos arbitrários
`[LIDO — texto completo, camada OCR; pp. 227-229 só por OCR; pp. 225, 226, 230, 231 também por imagem]`; Iwaniec 1971, Teorema 2,
`C₀(r) ≪ r² log² r` para os `r` primeiros primos `[LIDO — imagens, revista pp. 1-3 e 28-30; pp. 4-27 não lidas]`; `r²` sem log é a pergunta
de Jacobsthal, que o próprio artigo de 1978 diz que o crivo não alcança. A afirmação "não há cota sem log" vem sempre com a profundidade ao lado e
limitada às páginas lidas (`RC-T-240` achado 1). Três linhas do draft (23, 76, 190), não quatro; a l.29 só cita o tema (`RC-T-240` achado 2).
`OP-877`/021a (`h(k) ≤ C·k²/(log log 3k)²`, Lean `unchecked`) aparece nos dois lugares como apoio **não verificado**, para que corrigir a atribuição não
sugira que `O(n²)` ficou sem apoio algum (`RC-T-240` achado 3).

**Verificações do bloco LaTeX** (`verifica-t244.txt`, seção E): as âncoras são únicas no draft de hoje; inserir os dois blocos numa cópia temporária e
remover de volta devolve o original byte a byte (nenhuma linha existente muda); `pdflatex` (MiKTeX-pdfTeX 4.23) dá 3 erros no draft original
(as três figuras `codigo/figures/*.png`, que não estão no bundle) e os mesmos 3 com as notas (a primeira versão do bloco A tinha `O(n^2)` fora do modo
matemático e dava 2 erros a mais; corrigida antes de entregar); o texto do PDF mostra a identificação da nota 2 vezes (visível).

## 3. Compatibilidade com `T-241` (a pedido da ordem)

`nota-datada.md` §0: ordem **`T-241` primeiro, `T-244` depois**, mas independentes; âncora do draft por texto (a nota de `T-241` desloca as linhas
abaixo da l.73); `.log.md` do draft criado por quem entrar primeiro e anexado pelo segundo (as duas variantes de entrada estão em §1); nos PSQ,
`sobrepor-nota.js` acrescenta ao fim e as notas coexistem em qualquer ordem. Nenhum conteúdo se repete: `T-241` trata de K = 258 e Hagedorn.

## 4. Anomalias e limites

1. **Papel da tarefa.** `tarefa.md` grava `papel: revisor-integrador` (herdado da proposta de `T-240`); T-240 a T-243 dizem `agente-cientifico`. O `papel.md` do bundle é por isso o do
   integrador e a allowlist teve de ser ampliada na montagem. A execução foi do `agente-cientifico` por ordem direta, escreveu só na `outbox`. Registrado em `propostas.md`.
2. **A nota de `T-241` ao draft estava proposta como comentário `%` invisível**, e a norma §7.2 pede nota visível com os marcadores
   `% --- nota datada ... ---`. O parecer dela é que decide (`RC-T-241`); esta tarefa não a edita.
3. **O dossiê C-020 também carrega a ressalva "corpo de Iwaniec 1978 não foi lido"** (nota de `T-227`, `nota-datada.md` de `T-227` l.168). Não está no bundle; a nota
   extra (§3 de `nota-datada.md`) fica condicionada a `--simular` e a posição **não foi medida** por esta tarefa.
4. **Posições dos PSQ** (l.31-51, 53-77; 31-74, 76-100) são medições da etapa 0 (2026-10-13), não repetidas na etapa 1; a ferramenta recalcula a posição.
5. **Nove arquivos com a palavra Iwaniec fora do alvo**: três abertos (outras obras), seis não abertos (`manifesto-montagem`, exclusões); nenhum foi lido como atribuição de cota.
   O recorte de `T-240` §4.7 (13 arquivos) é outro.
6. **Profundidade herdada:** nada foi relido nos PDFs; as pp. 4-27 de 1971 continuam não lidas e o Teorema 1 de 1971 não é afirmado.
7. **O PDF** ao lado do draft (se houver) fica defasado (§7.4); `verifica-t244.txt` não o regenera.

## 5. O que esta tarefa NÃO faz

Não aplica nota, não escreve em `artigos/`, `fontes-legadas/` nem nos PSQ; não retrata claim; não decide se `j(P_n#) = O(n²)`; não reescreve a l.190 (ato do autor, `AGENTS.md` §2.1).

## 6. A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** Estrutura: uma ressalva datada de "fonte não lida" é copiada para várias notas (aqui: draft, dois PSQ, dossiê) e fica obsoleta de uma vez quando a fonte é lida;
a errata precisa de um inventário das cópias da ressalva e de uma ordem de aplicação, senão uma cópia sobrevive. Frentes candidatas: as ressalvas "corpo não lido"
de Ziller–Morack e dos artigos publicados em Math. Comp. (`OP-887`). Custo: uma varredura por frase-padrão com controle positivo, mais uma nota por
cópia. Risco de falsa analogia: aqui a leitura já existia e a errata era mecânica; quando a leitura muda a conclusão, a errata deixa de ser só acréscimo.
Transferência gera hipótese, não prova.
