---
id: research.labs.clique-maximo-espacos.dados.info-clique-txt
tipo_documento: evidencia.dataset
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-12-08
atualizado_em: 2026-12-08
alvo: research/labs/clique-maximo-espacos/dados/info_clique.txt
alvo_sha256: b7f9286edc632ef307ff7ff78d4348f0cda8f8b87c0a01d1da3771cdf64dd2ec
---

# info_clique.txt, saída tabular de execuções de clique de 2026-11-21, sem cabeçalho de colunas

Arquivo que ficou na raiz do repositório desde o autocommit `6187d7d0` (2026-11-21) e foi movido para cá em 2026-12-08, na
reorganização da raiz. O conteúdo não mudou: o `sha256` acima é o mesmo de antes do `git mv`.

**O que se sabe** (`awk -F'\t' 'END{print NR, NF}' info_clique.txt` deu `22 31`): 22 linhas e 31 colunas separadas por tab; a
primeira coluna é o caminho de uma instância `.dimacs` em `scratchpad/coord21/g/` da sessão que a gerou (caminho absoluto
numa pasta temporária que não existe mais), e as linhas vêm em pares da mesma instância com a segunda coluna de parâmetros
diferente. `research/labs/clique-maximo-espacos/aresta-pascal-vizinhanca-2026-11-08.md` (l. 2663) cita `scratchpad/coord21/`
como origem dos arquivos daquela rodada.

**O que NÃO se sabe, e por isso nada aqui é afirmação:** o nome das 30 colunas seguintes, o binário que gerou a tabela e o
comando. Sem eles o arquivo **não é regenerável** e nenhum número dele sustenta conclusão (`AGENTS.md` §2.4): é dado
**não-verificado** guardado como pista. Quem quiser usá-lo regenera a rodada primeiro e compara.
