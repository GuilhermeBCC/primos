---
id: RC-T-238
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-238
ator: critico-T238-s1
severidade: maior
estado: resolvida
origem: T-238
criado_em: 2026-10-12T10:50:57-03:00
atualizado_em: 2026-10-12T11:04:02-03:00
---

# RC-T-238 — sobrepor-nota.js recusa por fase so migrada/legado: sem-linha passa e a rota escreve em qualquer .md com .log.md (inclui research/governanca/), alem do escopo preparada/validada

## Contrato e execução

Prometido: rota de overlay datado para documento em fase `preparada`/`validada`, sem alterar byte fora do bloco, com entrada no log. Medido por mim em cópia exclusiva (`$TEMP/ct238`, `$TEMP/t238-copia-*`): `node research/tarefas/T-238/outbox/codigo/rodar-em-copia.js` = 23 pass, 0 fail, exit 0; `node .../mutacoes.js` = M6..M9 PEGA (cauda da saída; o executor declara 9/9). A suite e as mutações reproduzem. Não rodei `npm test` completo (afirmo só o que rodei). A lacuna é de escopo, abaixo.

Pergunta 4 (pré-imagem do git), feita com `git show <commit>~1:<arquivo>` (motor: git local; script `$TEMP/ct238/pre.js`; denominador: 4 arquivos): para os 4 casos reais (C-020 em 6ee2b46e, PSQ-complexidade em 6ee2b46e, PSQ-teoria-rh e PSQ-artigo-final em 00beed45), normalizando a linha `atualizado_em`, a edição manual é inserção pura (bytes inseridos 2491, 4174, 1829, 1449 = delta de tamanho; `p == q sem a inserção`: true nos 4). O argumento "reproduz a edição manual" sobrevive: a ida-e-volta não via a pré-imagem, mas a pré-imagem confirma o que ela supunha.

## Achados

1. **maior** — `faseDoAlvo` devolve `sem-linha` e a ferramenta prossegue; só `migrada`/`legado` são recusadas. O único limite real é "existe .md com .log.md irmão, fora de `fontes-legadas/`". Medido: em cópia com `research/governanca/PAPEIS.md` + `PAPEIS.log.md`, `sobrepor-nota.js --local antes-de-secao --simular` devolveu `fase: "sem-linha"` e plano de escrita. A rota, vendida para preparada/validada, é um canal de escrita em norma, schemas, tarefas etc., com a data e a entrada `extensao` como única trilha. O caso C-020 (sem linha) é o motivo, mas não exige abrir tudo. Menor conserto: tornar `sem-linha` fail-closed salvo allowlist por padrão de caminho (`research/evidencias/brain/*/evidencia.md`) e exigir fase `preparada`/`validada` para `research/linhagens/`; o resultado.md §4 item 2 já nomeia a escolha mas a trata como preferência, não como risco de escopo.
2. **menor** — guarda de `fontes-legadas/` é `startsWith` sensível a caixa. Em Windows `Fontes-Legadas/brain/REGISTRY.md` passou pelo guarda e só caiu em `LOG_AUSENTE` (medido; fontes-legadas não tem `.log.md` real: o único casamento de `git ls-files fontes-legadas | grep log.md` é `B-005-...-log.md`, nome, não histórico). Defesa em profundidade segura hoje; conserto: comparar em minúsculas.
3. **menor** — recusa de CR. `git ls-files --eol` sobre `research/evidencias/brain` + `research/linhagens` (sem `.log.md`): 565 w/lf, 71 w/crlf, 1 w/mixed; 0 `i/crlf` (índice é LF; C-081 é `i/lf w/crlf`). Ou seja ~11% dos alvos (72/637) são recusados por artefato de checkout, não por conteúdo. Fail-closed e mensagem correta, então não é defeito de segurança; é limitação de alcance que o resultado.md §4.4 declara só por "nenhum dos quatro casos tem CR". Aceitável como limitação nomeada; conserto opcional: documentar `git add --renormalize`/checkout LF antes.
4. **menor** — leitura/gravação em `utf8` troca bytes inválidos por U+FFFD (medido: arquivo com `ÿþ` saiu com `357 277 275`), violando o invariante 1 que a ida-e-volta em string não vê. Medido 0 de 637 arquivos de evidências/linhagens com UTF-8 inválido e 0 com BOM (`$TEMP/u8.js`), então inerte hoje. Conserto: ler/escrever Buffer ou recusar quando `Buffer.from(str)` != bytes.
5. **observacao** (registrada abaixo) — o invariante 1 é tautológico por construção: `novo` é montado como `original.slice(0,pos)+bloco+...` e a "volta" remove o mesmo trecho; ele só protege contra regressões futuras do código (e por isso as mutações o pegam), não contra erro de posição. A posição certa é garantida pelos testes de caso real.

## Explicação rival

A explicação mais barata para "23/23 e 9/9 passam" é que os testes de caso real são circulares (o "antes" deriva do "depois"). Foi excluída por mim com a pré-imagem do git nos 4 casos (acima). Para a alegação de escopo, a rival é "sem-linha é intencional"; é, mas o efeito (escrita em norma) não é declarado como risco.

## O que não caiu

Corpo verbatim, igualdade byte a byte e log com rollback funcionam nos 4 casos reais; a suite e as mutações reproduzem na minha cópia; a instrução de aplicação do resultado.md §1 tem sha256 antes de cada escrita e checa `test ! -e` do destino (li, não executei a aplicação). Nenhuma ferramenta viva foi alterada pela entrega. O argumento da pré-imagem sobrevive.

## Oportunidades

Item 5 e o estado CRLF de 71 dossiês de brain no working tree (checkout fora do `eol=lf`) merecem registro pelo protocolo de oportunidades, se o integrador quiser; não criei OP.
