---
id: montagem:T-062:f1e38ac0-5a5b-4241-97ea-b43a979d7c76
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-18
atualizado_em: 2026-08-18
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-062
papel: agente-cientifico
tarefa_sha256: 4b17147c7578d1cc95fb62b62f0bdb464caae2615ef11fa1a5fdd2b75cc726e5
outbox: [resultado.md, verificacao-kummer.py]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-062

## Instrucoes

Proposta pelo executor de T-060, confirmada por agente-2. Motivo declarado: T-060 secao 9 mediu que nenhum dos seis scripts calcula um coeficiente binomial, entao o lado chamado de forca bruta ja assume o Teorema de Kummer; o teste que distingue texto mal descrito de medicao sem lastro exige rodar, e rodar era proibido na instrucao secao 9 de T-060 CRITERIO DE MORTE: a tarefa falha se aparecer ao menos um par `(n,k)` em que a valoracao por divisao inteira difere da contagem de carries, e nesse caso o resultado e o menor par divergente e os dois valores, porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060 NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Objetivo unico

Para `p` em {2, 3, 5} e `n` de 0 a 200, e para todo `k` de 0 a `n`: decidir se
`v_p(binom(n,k))` — obtido dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente
ate o resto ser nao nulo — e igual a contagem de carries que o laco dos scripts produz.
Conte e reporte, por primo, o numero de pares efetivamente comparados.

### Escopo — o que esta dentro e o que esta fora

DENTRO: a igualdade numerica entre as duas computacoes, nos pares acima.

FORA: julgar se as Rotas 16 a 21 descrevem bem o metodo (isso foi T-060), reescrever
qualquer script, tocar em `obsidian/`, e promover ou rebaixar claim. O resultado desta
tarefa nao decide sozinho o destino dos cinco vereditos de T-060 — quem julga merito e o
`revisor-critico`.

### Entradas congeladas

Em `bundle/arquivos/obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/`:
os seis scripts `12_kummer_single_carry.py` a `17_kummer_asymptotic_valuation.py`.

Em `bundle/arquivos/research/tarefas/T-060/outbox/resultado.md`: `RES-T-060`, a origem
declarada desta tarefa. A secao 9 dele e o achado que a motivou; a secao 10 traz os seis
vereditos que o criterio de morte referencia.

### O que a montagem ja mediu — nao remeca, e nao suponha o que nao foi medido

A tarefa fala em "a contagem de carries que `val_p` produz", nos "seis scripts". Medido na
montagem com `grep -c "def val_p"` e `grep -c "carries"` sobre os seis arquivos:

- `def val_p` existe em 2 dos 6: `12` linha 6 e `13` linha 6. Nos outros quatro nao existe
  funcao com esse nome;
- o mesmo laco aparece sob outros nomes em `14` (`get_exact_row_carries`, laco na linha
  46), `15` (`get_row_valuation_sum_exact`, laco na linha 28) e `16`
  (`sum_valuations_brute`, laco na linha 12);
- `17_kummer_asymptotic_valuation.py` **nao conta carries em lugar nenhum**: `grep -c
  "carries"` devolve 0. Ele so avalia a forma fechada
  `get_cumulative_valuation_sum_expected`. Nao invente um `val_p` para ele, e nao o conte
  como sexto caso comparado;
- extraindo o bloco `while x > 0 or y > 0 or carry > 0:` por indentacao e normalizando
  espaco em branco e a atribuicao em tupla `rx, ry = x % p, y % p`, os cinco blocos dao o
  **mesmo** digest: o `sha256` do bloco normalizado comeca em `c57ae019a81ab0326bf8` nos
  cinco. Ou seja: sao cinco copias de um unico algoritmo, nao cinco algoritmos.

Consequencia para o desenho do teste: verificar um laco verifica os cinco, mas isso e uma
afirmacao sobre o TEXTO dos cinco, feita pela montagem. Se voce quiser sustenta-la no seu
resultado, refaca a conferencia dos cinco blocos nos arquivos congelados e diga com que
comando a fez; se nao quiser, compare contra o laco de `12` e declare que os outros quatro
nao foram executados.

### Permissoes

Voce **pode e deve rodar codigo** nesta tarefa — e a diferenca declarada em relacao a
T-060, onde rodar era proibido. Python 3.14.7 foi medido como disponivel na montagem
(`python --version`), e `math.comb` faz parte da biblioteca padrao desde 3.8.

O script que voce escrever para rodar e **entrega obrigatoria**: grave-o como
`outbox/verificacao-kummer.py`. Isso existe por causa do papel secao 6 — numero sem fonte
regeneravel e nao-verificado. Nao escreva nada fora de `outbox/`.

### Controle positivo — obrigatorio, e por que

Um teste que compara duas computacoes e reporta "bateu" nao vale nada enquanto nao se
mostrar que ele sabe reprovar. O risco tem precedente medido neste projeto: OP-149 registrou
que o cross-check Legendre x carries de T-054 foi apresentado como fazendo papel de modelo
nulo, e era a mesma identidade computada duas vezes — passava ate em base composta, logo nao
podia falhar por erro de modelo.

Aqui as duas computacoes sao genuinamente diferentes (aritmetica inteira exata contra
contagem de carries na base `p`), mas isso e argumento, nao medicao. Antes de reportar
qualquer acordo, rode o **mesmo** comparador com um contador de carries deliberadamente
quebrado — por exemplo trocando `if val >= p` por `if val > p` — e mostre no output que ele
acusa divergencia, com o menor par `(n,k)` em que acusa. Se o comparador quebrado tambem
disser "bateu", o comparador esta errado e nenhum numero daquela rodada vale.

### Ground truth no output — papel secao 3

O programa comeca conferindo valor conhecido, e a conferencia aparece no output, nao num
teste separado. Ancoras baratas e independentes: `v_2(binom(4,2)) = v_2(6) = 1` e
`v_5(binom(10,5)) = v_5(252) = 0`. Falhou a ancora, nenhum numero daquela rodada vale.

### Criterios de aceitacao

1. o numero de pares comparados aparece no resultado, por primo, e e recomputavel da faixa
   declarada;
2. o veredito e um dos quatro de `passou | falhou | inconclusivo | erro`, com o rigor
   alcancado;
3. a ancora de ground truth aparece no output do proprio programa;
4. o controle positivo aparece no output e acusa divergencia; se nao acusar, o estado e
   `erro` e nao `passou`;
5. `17_kummer_asymptotic_valuation.py` e declarado explicitamente como nao comparavel por
   nao conter contagem de carries — nao como sexto acordo;
6. todo numero nomeia o script que o gerou, e o script esta em `outbox/verificacao-kummer.py`.

### Criterio de morte, verbatim do cabecalho da tarefa

a tarefa falha se aparecer ao menos um par `(n,k)` em que a valoracao por divisao inteira
difere da contagem de carries, e nesse caso o resultado e o menor par divergente e os dois
valores, porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060.

Leia isso com cuidado: "falha" aqui e **resultado**, nao acidente. Divergencia encontrada e
a entrega mais valiosa que esta tarefa pode produzir, e o papel secao 7 manda reporta-la
antes de interpretar. Nao a limpe.

### Portao de precedencia — o que a montagem olhou

Busca por termo tecnico exato, nao por tema. `grep -in "kummer"` em
`obsidian/brain/.research/RETRACTIONS.md` devolve **zero** linhas: nenhum claim retratado
toca isto. Em `obsidian/brain/REGISTRY.md` devolve a fronteira F-08 e o claim **C-093**
(linha 208), "Sete Teoremas Analiticos de Carries e Valoracoes de Kummer mod p^2 no
Pascal", estado amarelo sub-R3, cujo artefato citado e `16_kummer_cumulative_valuation.py`
— um dos seis desta tarefa. A auditoria P-012 registrada nessa mesma linha ja atribui os
itens 1 e 2 ao Teorema de Kummer (1852) e os itens 3 e 4 a Legendre, como conhecidos.

Portanto: o tema toca claim existente e **nao confirmado**. Esta tarefa nao afirma novidade
— e conferencia interna. Nada aqui promove C-093, e ausencia de precedente nao provaria
originalidade de nada.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 4f9f9dfd6a6da2c085c98371cd6ff4dcaabbe09b7d75030c6ec4df9cc62eaf49 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | ab22c98b3c484509a0c14e2fb46ac235010b898c32f7ba335588519dff7fef99 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-EXP-12-KUMMER-SINGLE-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py | 89aef4d7998652f2667e1297468b322dab2b1846f5b9fc0d4ecd87ac62479dc9 | alvo: define val_p na linha 6, laco de carries na linha 12. E o laco de referencia contra o qual math.comb sera conferido |
| LEG-EXP-13-KUMMER-GENERAL-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py | ec3afd1923df7ba16b5900d930e8a5ab036b330cd964781f44393124ea2fdb07 | alvo: segunda e ultima definicao de val_p (linha 6, laco na 11). O unico math.comb do conjunto esta na linha 38, dentro de binomial, e serve a forma fechada |
| LEG-EXP-14-KUMMER-ROW-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py | d758f6cd591a8045886a98b6c443c648c7a292c9643e8436e4652002266ca160 | alvo: mesmo laco sob o nome get_exact_row_carries (laco na linha 46); nao ha val_p aqui |
| LEG-EXP-15-KUMMER-VALUATION-SUM | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py | b0fc5509b301fdba4b3314ec80692e9e975356e3e54d12b925cb654f46a39307 | alvo: mesmo laco sob o nome get_row_valuation_sum_exact (laco na linha 28); nao ha val_p aqui |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | alvo: mesmo laco sob o nome sum_valuations_brute (laco na linha 12). E o artefato que REGISTRY linha 208 cita para o claim C-093 |
| LEG-EXP-17-KUMMER-ASYMPTOTIC-VALUATION | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py | 3ffa442a03b92358495ed06f04ade87d2f4ee7e6e2da03e7c26901aad1831a4f | o sexto script, congelado para o executor conferir e NAO para comparar: grep -c carries devolve 0, ele so avalia forma fechada |
| RES-T-060 | research/tarefas/T-060/outbox/resultado.md | 317922a18b47a9d8e15f8967fead412b1a624a33e95d569a643b515c07175217 | origem declarada da tarefa: a secao 9 e o achado que a motivou, a secao 10 traz os seis vereditos que o criterio de morte referencia |

## Exclusoes

| caminho | motivo |
|---|---|
| obsidian/labs_archive/relacao_primo_quadrado_avancado/16_Rota_Teorema_Carry_Unico_Kummer.md e as outras cinco Rotas 16 a 21 | fora de escopo: se o texto da Rota descreve bem o metodo foi decidido em T-060. Esta tarefa compara duas computacoes, nao le prosa. Os seis vereditos chegam por RES-T-060 |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_single_carry.csv e as outras cinco saidas CSV | a comparacao e math.comb contra o laco, recomputada do zero pelo executor; conferir tabela publicada contra CSV e outra pergunta, e nao esta nesta tarefa |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md e experiments/18_kummer_central_valuation_sum.py | o caso de referencia do genero (T-054 secao 5) nao e alvo aqui: o 18 nao esta entre os seis e a Rota 22 nao esta entre 16 e 21 |
| research/tarefas/T-060/outbox/propostas.md | a proposta que originou esta tarefa ja esta transcrita no campo Instrucoes de tarefa.md; incluir o arquivo duplicaria texto sem acrescentar medicao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
