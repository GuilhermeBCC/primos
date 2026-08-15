---
id: LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: obsidian/labs/mertens_oscilacao_segunda_ordem/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM — mertens_oscilacao_segunda_ordem

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14. **Conflito resolvido nesta passagem:** o comentário de migração afirmava que o legado não declara objeto; o `README.md` congelado em `obsidian/labs/mertens_oscilacao_segunda_ordem/` declara literalmente um campo `**Objeto:**` (a sequência `total_inf(p)`, seu complemento `restante(p)`, e a estrutura do resíduo). O legado ganha, e o objeto abaixo é o campo do `README` afiado em UMA pergunta com critério de morte, usando `LOG_PESQUISA.md`:

A **oscilação `O(p) = restante(p).ln(p) - e^{-gamma}`**, com `restante(p) = prod_{q<=p}(1 - 1/q) = 1 - total_inf(p)` — existe alguma estatística de `O(p)` com poder discriminante **por construção** contra nulas de mesma densidade (Cramér e paridade), isto é, que separe primos de sequências pseudo-primas?

Essa é a formulação obrigatória porque o próprio lab mediu a lição maior: **nenhuma estatística testada até hoje aqui distingue primos de sequências aleatórias de mesma densidade.**

## O que este lab NÃO é


- Não é o expoente do resíduo absoluto (3 vs 2): linha **arquivada em definitivo**, 2/2 tentativas, e o resultado já é literatura (Rosser-Schoenfeld, Dusart — `L-001`);
- Não é `H2` (`inf(p).p.ln(p) -> e^{-gamma}`): corolário algébrico de `H1`, não hipótese empírica;
- Não é a informação removida por assinatura de hiperplanos primoriais sobre classes de gaps (`B_excesso`) — objeto de `LAB-INFORMACAO-CRIVO-GAPS`;
- Não é a corrida de Chebyshev / distribuição de `pi(x) - li(x)` como objeto próprio: é o mecanismo **documentado na literatura** (Lamzouri 2016; Rubinstein-Sarnak) e serve de contexto, não de descoberta.

## Herança

Lab legado em `obsidian/labs/mertens_oscilacao_segunda_ordem/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando:
(a) uma estatística de `O(p)` superar o percentil 99 de **pelo menos dois** modelos nulos em faixa limpa, com veredito mecânico emitido — desfecho `resolvida`; OU
(b) a **2ª e última** tentativa de `D-005` (Artigo 6.3) falhar — desfecho `abandonada`, registrando o achado que já vale por si: a oscilação decorre de quase-identidade analítica (`ln prod(1-1/q) = -soma 1/q - ...`, ligada por somação parcial à função de contagem) válida para **qualquer** sequência de mesma densidade.
Restrição dura de recurso: a faixa `10^6-10^7` foi consumida em `MER-P-004`; qualquer confirmação futura precisa de faixa nova, e `> 10^7` exige aprovação do dono. Sem faixa não há encerramento por (a).

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Erro de contagem `E* = (pi(p) - li(p)).ln(p)/sqrt(p)` como portador da oscilação: **REFUTADO** por veredito mecânico (26/jul, 10 de 13 regras). Em faixa limpa e fora da amostra `R^2 = 0,965/0,967` contra `0,00044/0,00015` das lacunas — três ordens de grandeza de separação — **e ainda assim refutado**, porque a vantagem preditiva (0,381) ficou no percentil 65,3 contra nulas de Cramér e 45,9 contra nulas de paridade, abaixo da mediana. Guarda numérica cumprida com ~7 ordens de folga: não é artefato.

- Confundir ajuste bom com evidência: `R^2 = 0,96` fora da amostra em faixa limpa **não** distinguiu lei de identidade. O único teste que distinguiu foi o das nulas — logo, desenho sem nulos aninhados não é elegível neste lab.

- Reciclar a correlação bruta gap/oscilação: medida três vezes, sempre ~0 (`avancos.md`, `N-001`, `N-002`). E não citar "excesso de lacunas curtas e longas" como mecanismo da literatura: **sem fonte primária** (`L-004`, retratação) — nem Diamond-Pintz nem Carella mencionam lacunas; a frase só aparece em resumos automáticos de busca.

- Usar `research:nulos` como evidência de uma proposta sem recalcular a estatística da proposta: ele mede o coeficiente `c` de 2ª ordem auto-calibrado, não a vantagem preditiva de um candidato arbitrário. Matou `MER-P-002` (defeito B2).

- Lançar computação longa sem checkpoint incremental e sem orçamento por escala: `T-008` excedeu seis horas e terminou sem nota, log ou artefato — custo real de **uma** das duas tentativas de `D-005` para zero evidência (`LT-009`/`LT-020`).

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
