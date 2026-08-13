---
id: OP-022
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: EXT-ZETA23 (Anthropic, 11/ago), registrado em research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-022 — conferir se algum claim de F-01/F-04 muda com a nova fronteira incondicional de 2/3 na linha critica

## Oportunidade

O recorde incondicional de zeros de zeta na linha critica passou de 5/12 = 0,4166 (PRZZ 2020) para 2/3, e o Teorema E do mesmo paper estende a L-funcoes de Dirichlet primitivas. Uma primeira busca por 5/12, 41.6, Levinson e "linha critica" em research/evidencias/, research/linhagens/ e research/projecoes/index.md NAO achou claim que dependa do limiar antigo — as ocorrencias de 41.6 sao de C-073 (densidade squarefree de trinomios) e nao tem relacao. O que a busca por string NAO cobre: (i) claim cujo ENQUADRAMENTO assume a fronteira antiga sem cita-la; (ii) C-109, que afirma V_q << x log^B x <=> RH ∧ GRH(mod q) e cujo eixo GRH e exatamente onde o Teorema E opera; (iii) rota de lab aberto que perseguiria algo agora coberto pelo resultado externo.

## Por que vale

Claim que se apoia em fronteira superada nao fica errado, fica DESATUALIZADO — e a diferenca importa porque o projeto registra originalidade num eixo proprio. Pior: uma rota de pesquisa que persiga terreno agora ocupado gasta ciclos sem que ninguem perceba, e a arquitetura nao tem hoje nenhum mecanismo que compare o registro interno contra publicacao externa. Este e o primeiro teste desse mecanismo.

## Custo estimado

Baixo. O corpus relevante e pequeno: os claims de F-01 e F-04 mais os labs abertos com objeto declarado. A leitura do paper externo ja esta feita e registrada em research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md; esta tarefa le o registro interno, nao o paper.

## Critério de morte

Se a passagem sistematica por F-01, F-04 e pelos labs abertos nao encontrar NENHUM claim cujo enunciado, evidencia ou rota mude sob a nova fronteira, a tarefa falha pelo proprio criterio e registra "sem impacto medido" como resultado. Nao vale concluir impacto por adjacencia tematica: exige apontar a linha do claim ou da rota que muda. Especificamente para C-109, a medicao e: o Teorema E toca a afirmacao de C-109 sobre GRH(mod q) de modo a alterar seu escopo declarado, sim ou nao.

## Busca de duplicata

Busquei ZETA23, zeta, "linha critica", Riemann e Anthropic em research/oportunidades/*.md: nenhuma ocorrencia antes desta. OP-020 trata do residuo das retratacoes e da contradicao C-012/C-013 no REGISTRY, outro eixo.

## Decisão

**Encerrada em 2026-08-12 — sem impacto medido, que e resultado.**

Auditoria completa em `research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md`.

Nenhum dos 79 claims muda de enunciado, estado epistemico ou rigor: nenhum claim deste
projeto afirma coisa alguma sobre a proporcao de zeros na linha critica, entao o salto
5/12 -> 2/3 nao contradiz nem supera nada. C-109, C-111 e C-108 conferidos um a um e
intactos. Na direcao oposta, nenhum resultado do projeto toca o estudo.

O criterio de morte exigia apontar a linha do claim ou da rota que muda e proibia concluir
impacto por adjacencia tematica. Nenhuma linha de claim foi apontada.

Dois achados sobreviveram FORA do conjunto de claims, e por isso nao alteram este veredito:
(a) um lead nao-claim em `fronteira3_limite_crt.md`, cujo Gap 3 diz depender da PCC quando o
insumo de banda limitada hoje e incondicional — com tres ressalvas que podem mata-lo;
(b) o critério de positividade de Weil, equivalencia sobre a qual o estudo inteiro se
constroi, nao esta no catalogo de equivalencias do projeto.
