---
id: montagem:T-060:069deb53-980e-476e-84b4-b437a377a021
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-18
atualizado_em: 2026-08-18
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-060
papel: agente-cientifico
tarefa_sha256: 5bcb4928a4b06d9d44ce0b5cf3c8084d13c67e0cf05a3bdc68db0ee2451e08ad
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-060

## Instrucoes

Proposta pelo executor de `T-054` (`agente-1`), confirmada por `agente-3` em 2026-08-17.
Papel do executor: `agente-cientifico`. Montagem por `agente-3` em 2026-08-18.

### 1. Objetivo unico e verificavel

Para cada uma das seis Rotas 16 a 21, decidir **se o script que o proprio documento nomeia como
sua validacao computacional implementa o modelo que o texto afirma ter validado**, citando a
linha do script que sustenta a decisao.

Seis decisoes independentes, uma por Rota. Nao e um veredito agregado sobre o lab, nao e a
corretude matematica dos teoremas, e nao e o estado do claim `C-093`.

### 2. Por que esta tarefa existe

`T-054` secao 5 mediu, na Rota 22, que a secao 4 declara validacao computacional para o limite
`1.5` citando `experiments/18_kummer_central_valuation_sum.py`, cujo unico modelo e `2 ln 2`
(linha 55: `c1 = 2 - 2 * math.log(2)`; as tres ocorrencias de `1.5` no arquivo sao
`linewidth=1.5`). O genero de defeito e **"o texto afirma o que o script citado contradiz"**.

`T-054` secao 12 declarou explicitamente que esse genero **nao foi procurado** nas outras seis, e
que a checagem e candidata a valer a pena. E isso, e so isso, que esta tarefa faz.

Tanto a Rota 22 quanto o script `18` estao congelados no bundle: sao o **caso de referencia** do
genero, para voce ver como ele se manifesta antes de procura-lo nas outras seis. Eles nao sao
alvo desta tarefa — ja foram medidos.

### 3. As seis duplas, com o ponteiro que a montagem mediu

A montagem leu as seis Rotas e localizou, em cada uma, a frase que nomeia o script. As seis
nomeiam **um** script cada, e a correspondencia e 1 para 1. Linhas conferidas nas copias
congeladas:

| Rota | linha que nomeia o script | script nomeado | CSV que o script escreve |
|---|---|---|---|
| 16 Carry Unico | 65 | `experiments/12_kummer_single_carry.py` | `outputs/csv/kummer_single_carry.csv` |
| 17 Carries Geral | 62 | `experiments/13_kummer_general_carry.py` | `outputs/csv/kummer_general_carry.csv` |
| 18 Carry por Linha | 78 | `experiments/14_kummer_row_carry.py` | `outputs/csv/kummer_row_carry.csv` |
| 19 Soma de Valoracoes | 81 | `experiments/15_kummer_valuation_sum.py` | `outputs/csv/kummer_valuation_sum.csv` |
| 20 Valoracao Acumulada | 76 | `experiments/16_kummer_cumulative_valuation.py` | `outputs/csv/kummer_cumulative_valuation.csv` |
| 21 Escala Asintotica | 63 | `experiments/17_kummer_asymptotic_valuation.py` | `outputs/csv/kummer_asymptotic_valuation.csv` |

A coluna do CSV nao vem do texto da Rota: vem da linha `csv_path` de cada script (12 linha 47,
13 linha 58, 14 linha 73, 15 linha 55, 16 linha 46, 17 linha 27). **Os seis CSV estao congelados
no bundle.** Isso existe por causa de `OP-151` e `OP-153`: congelar o fonte sem congelar a saida
deixa a tabela publicada no documento sem nada contra o que ser conferida. Com os dois, voce pode
decidir tambem se os numeros que a Rota exibe sao os numeros que o script produziu — e isso e
uma segunda pergunta, opcional, separada da pergunta da secao 1.

**As doze fontes abrem.** O criterio de morte da tarefa e "falha se nao conseguir abrir algum dos
seis scripts": a montagem abriu os seis, todos ASCII, e os congelou. Se ainda assim algum estiver
ilegivel no seu bundle, isso e falha de montagem e o criterio de morte se aplica — a saida e a
lista do que falta, nao um veredito parcial apresentado como completo.

### 4. Ponteiros estruturais — leitura da montagem, NAO veredito

O que segue e o que a montagem viu ao conferir que os arquivos abrem. **Nao e conclusao, nao e
criterio de aceitacao, e voce nao e obrigado a concordar nem a repetir.** Esta escrito porque
omitir uma leitura ja feita seria esconder trabalho — e porque `OP-082` registrou o defeito
oposto: montagem que transforma a propria leitura em obrigacao do executor.

Cinco dos seis scripts contem **duas** rotinas: uma contagem por forca bruta sobre o objeto e uma
forma fechada, comparadas entre si. Sao `12` (`val_p` linha 6, `compute_counts` linha 25),
`13` (`compute_counts` linha 24 contra `get_expected_R` linha 40), `14` (`get_exact_row_carries`
linha 40 contra `get_row_carry_count` linha 18), `15` (`get_row_valuation_sum_exact` linha 22) e
`16` (`sum_valuations_brute` linha 6 contra `get_cumulative_valuation_sum_expected` linha 25).

O script `17_kummer_asymptotic_valuation.py` tem **uma** rotina:
`get_cumulative_valuation_sum_expected` (linha 6), que e a forma fechada da Rota 20. As linhas 37
a 41 calculam `avg_val` a partir dela e comparam com
`asymp_val = m / 2.0 - 0.5 - 1.0 / (p - 1)`. Nao ha contagem sobre o triangulo de Pascal no
arquivo. A Rota 21 linha 63 diz que a lei de escala foi *"validada empiricamente"* nesse script.
Decidir o que isso significa e seu.

### 5. O que nao conta como validacao — e por que esta escrito aqui

As seis Rotas declaram, na secao de resultados, discrepancia **exatamente zero**. O bundle
congela dois documentos que dizem por que zero, sozinho, nao decide nada:

- `RETRACTIONS.md` R-13 e o mesmo repositorio registrando uma formula que **sobreviveu a cinco
  predicoes cegas out-of-sample com erro zero** e ainda assim foi retratada por erro semantico:
  a identidade valia em `p` composto, negativo e racional, logo nao tinha conteudo aritmetico.
  O texto da retratacao diz que nenhum controle estatistico pega erro semantico;
- `OP-149` (congelada no bundle) registra o caso em que um cross-check declarado como modelo nulo
  era a mesma identidade de base computada duas vezes.

Erro zero entre uma forma fechada e ela mesma e consistencia algebrica, nao validacao empirica.
Erro zero entre forca bruta e forma fechada e outra coisa. **Distinguir os dois casos, Rota por
Rota, e o miolo do que esta tarefa pede** — mas a distincao acima e ferramenta, nao gabarito: se
a sua leitura de algum dos seis scripts nao couber nessas duas caixas, diga isso.

### 6. Metodo — uma armadilha ja medida neste projeto

**Nao decida por lista de grafias.** `OP-147` (congelada no bundle) mediu 40% de perda: uma
varredura sobre o unico arquivo que o padrao cobria achou 3 de 5 ocorrencias, porque a grafia
entre cifroes e a grafia com virgula decimal nao casavam o padrao. `OP-074` e `OP-093` sao a
mesma familia: negativo de varredura que e propriedade da lista, nao do arquivo. Os doze
arquivos-alvo sao pequenos (o maior tem 199 linhas): **leia-os inteiros.** Se usar `grep`,
publique o padrao junto com o resultado, para que a proxima pessoa saiba o que ele nao cobria.

### 7. Portao de precedencia — o que a montagem olhou

Esta tarefa **nao afirma novidade**: ela audita evidencia de claim ja registrado. Ainda assim, o
portao foi corrido e o resultado esta aqui para nao ser refeito:

- as seis Rotas sao itens do claim `C-093` (`REGISTRY.md` linha 208), estado sub-R3. A auditoria
  `P-012` registrada nessa linha diz que os itens 1 e 2 sao **Teorema de Kummer (1852)** e os
  itens 3 e 4 sao **Legendre** — conhecidos — e que so 5 a 7 sao candidatos a originalidade.
  Claim amarelo nao e claim confirmado nem retratado: nada aqui promove nem rebaixa `C-093`;
- as **duas** copias do ledger de retratacoes foram lidas **integralmente**, nao varridas por
  termo: `RETRACTIONS.md` (2.593 B, 13 retratacoes) e a tabela espelhada em `REGISTRY.md` linhas
  220 a 232. Nenhuma das 13 toca carries ou valoracoes de Kummer no Pascal. Leitura integral, e
  nao `grep`, foi a escolha justamente por `OP-074` e `OP-093`. Aviso de `OP-137`: as duas copias
  divergem em texto em 8 das 13 — para esta tarefa a divergencia e irrelevante, porque o negativo
  vale nas duas.

### 8. Escopo — o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim**, com caminho e linha;
- escrever `outbox/resultado.md` e, se houver o que propor, `outbox/propostas.md`.

### 9. Proibido

- **rodar os scripts.** Nenhuma execucao esta autorizada nesta tarefa: a pergunta e o que o codigo
  **diz**, e o codigo esta congelado. Se voce concluir que so rodar decide, isso e resultado —
  registre como tal e proponha a tarefa que roda;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`;
- **promover claim.** A barra e do `revisor-integrador`, nao sua;
- **escrever em `obsidian/`** em qualquer hipotese;
- apresentar veredito parcial como completo: seis Rotas, seis decisoes, ou a lista do que faltou.

### 10. Criterios de aceitacao

1. Seis subsecoes, uma por Rota, cada uma com: a citacao verbatim da frase do documento que nomeia
   o script, com linha; a citacao verbatim da linha (ou linhas) do script que decide; e o
   veredito daquela Rota — sustenta, nao sustenta, ou nao decidivel com o que esta congelado;
2. cada veredito de "nao sustenta" nomeia o modelo que o texto afirma e o modelo que o script
   implementa, lado a lado;
3. uma secao final "o que eu nao medi", explicita. Se voce nao conseguiu decidir alguma das seis,
   ela aparece ali com o motivo, e o resultado continua valido;
4. o metodo de busca usado em cada arquivo esta declarado (leitura integral, `grep` com padrao
   publicado, ou os dois).

Nenhum criterio exige concordar com a secao 4 ou com a secao 7 desta instrucao.

### 11. Limites conhecidos desta montagem

- os graficos `outputs/plots/*.png` que as seis Rotas citam **nao** estao no bundle: sao binarios
  e `montar-contexto.js` recusa nao-UTF-8. O que cada grafico plota esta legivel no proprio
  script, nas chamadas `plt.savefig`;
- `research/migracao/propriedade.md` (189.492 B, 19% do teto) entrou no plano automatico por
  wikilink e foi **removido a mao**: e ledger de migracao e nao tem relacao com esta medicao.
  Removido por irrelevancia e nao por teto — o bundle fechou muito abaixo do limite. `OP-103`
  segue viva;
- `bundle/papel.md` e um ponteiro de poucas centenas de bytes que so nomeia o papel: e assim que
  `montar-contexto.js` o gera hoje (`OP-143`). **O papel `agente-cientifico` integral esta em
  `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`** — 7.484 B. Leia esse;
- a montagem **nao** conferiu a corretude matematica de nenhum dos seis teoremas, **nao** rodou
  nenhum script, e **nao** conferiu se os numeros das tabelas das Rotas batem com os CSV.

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
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-ROTA-16-CARRY-UNICO | obsidian/labs_archive/relacao_primo_quadrado_avancado/16_Rota_Teorema_Carry_Unico_Kummer.md | 8486a8ced337d107a5029f00a019a301d1ea4e95e1b18fc77775bc8e47f7869c | alvo 1 de 6: o documento. Linha 65 nomeia experiments/12_kummer_single_carry.py como sua validacao computacional |
| LEG-EXP-12-KUMMER-SINGLE-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py | 89aef4d7998652f2667e1297468b322dab2b1846f5b9fc0d4ecd87ac62479dc9 | alvo 1 de 6: o script que a Rota 16 nomeia. Decide se implementa o modelo que a Rota afirma ter validado |
| LEG-OUT-CSV-KUMMER-SINGLE-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_single_carry.csv | 7e7b52fae3d64d3e1d9c447e1026a83d50c666b3d10b4ffac23fde8ad6595484 | proveniencia (OP-151, OP-153): a saida que experiments/12_kummer_single_carry.py escreve, contra a qual a tabela da Rota 16 pode ser conferida |
| LEG-ROTA-17-CARRIES-GERAL | obsidian/labs_archive/relacao_primo_quadrado_avancado/17_Rota_Teorema_Geral_Carries_Kummer.md | f4f63f5651fef7e4a479374470e573ad05a12c51cf7ea72214be06890244f317 | alvo 1 de 6: o documento. Linha 62 nomeia experiments/13_kummer_general_carry.py como sua validacao computacional |
| LEG-EXP-13-KUMMER-GENERAL-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py | ec3afd1923df7ba16b5900d930e8a5ab036b330cd964781f44393124ea2fdb07 | alvo 1 de 6: o script que a Rota 17 nomeia. Decide se implementa o modelo que a Rota afirma ter validado |
| LEG-OUT-CSV-KUMMER-GENERAL-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_general_carry.csv | ade85fb65916559af7d1a3c605edff095378fa7f5256407edab4c4df1f0cdb0d | proveniencia (OP-151, OP-153): a saida que experiments/13_kummer_general_carry.py escreve, contra a qual a tabela da Rota 17 pode ser conferida |
| LEG-ROTA-18-CARRY-LINHA | obsidian/labs_archive/relacao_primo_quadrado_avancado/18_Rota_Teorema_Carry_Linha_Kummer.md | 662439cc0cac8f16ba59c79a8a91c3ad6646abe715a1013ddbbed8aa8c2074ca | alvo 1 de 6: o documento. Linha 78 nomeia experiments/14_kummer_row_carry.py como sua validacao computacional |
| LEG-EXP-14-KUMMER-ROW-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py | d758f6cd591a8045886a98b6c443c648c7a292c9643e8436e4652002266ca160 | alvo 1 de 6: o script que a Rota 18 nomeia. Decide se implementa o modelo que a Rota afirma ter validado |
| LEG-OUT-CSV-KUMMER-ROW-CARRY | obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_row_carry.csv | c13c93cfe8b136acdc8ac188d2fdf0bc920395a85c03dfc21eedccc6db8f44e8 | proveniencia (OP-151, OP-153): a saida que experiments/14_kummer_row_carry.py escreve, contra a qual a tabela da Rota 18 pode ser conferida |
| LEG-ROTA-19-SOMA-VALORACOES-LINHA | obsidian/labs_archive/relacao_primo_quadrado_avancado/19_Rota_Teorema_Soma_Valoracoes_Kummer.md | f18ae10fdb45d40ef6ce7f4f581aa30930b81c1ae79aa2db5b444aca5fcf33b0 | alvo 1 de 6: o documento. Linha 81 nomeia experiments/15_kummer_valuation_sum.py como sua validacao computacional |
| LEG-EXP-15-KUMMER-VALUATION-SUM | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py | b0fc5509b301fdba4b3314ec80692e9e975356e3e54d12b925cb654f46a39307 | alvo 1 de 6: o script que a Rota 19 nomeia. Decide se implementa o modelo que a Rota afirma ter validado |
| LEG-OUT-CSV-KUMMER-VALUATION-SUM | obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_valuation_sum.csv | e558d12f47214d85d30bee8a0765e05ad2e4cb31b6bc92ddbac2da5e4e676992 | proveniencia (OP-151, OP-153): a saida que experiments/15_kummer_valuation_sum.py escreve, contra a qual a tabela da Rota 19 pode ser conferida |
| LEG-ROTA-20-VALORACAO-ACUMULADA | obsidian/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md | d5fa7cc47d12a1a02f4168fb5a8458ff6ffdf05a06b67a6e33938ea1891da0ed | alvo 1 de 6: o documento. Linha 76 nomeia experiments/16_kummer_cumulative_valuation.py como sua validacao computacional |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | alvo 1 de 6: o script que a Rota 20 nomeia. Decide se implementa o modelo que a Rota afirma ter validado |
| LEG-OUT-CSV-KUMMER-CUMULATIVE-VALUATION | obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_cumulative_valuation.csv | 256c17cac9be1bc59b910b6c4f976382e19e63d809537daafeee458b2dc0c3a8 | proveniencia (OP-151, OP-153): a saida que experiments/16_kummer_cumulative_valuation.py escreve, contra a qual a tabela da Rota 20 pode ser conferida |
| LEG-ROTA-21-ESCALA-ASINTOTICA | obsidian/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md | a47dc92d2317ce8ce3ea3a5d1ea09b1465d7f5740afc3d3007ab8e9965fea749 | alvo 1 de 6: o documento. Linha 63 nomeia experiments/17_kummer_asymptotic_valuation.py como sua validacao computacional |
| LEG-EXP-17-KUMMER-ASYMPTOTIC-VALUATION | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py | 3ffa442a03b92358495ed06f04ade87d2f4ee7e6e2da03e7c26901aad1831a4f | alvo 1 de 6: o script que a Rota 21 nomeia. Decide se implementa o modelo que a Rota afirma ter validado |
| LEG-OUT-CSV-KUMMER-ASYMPTOTIC-VALUATION | obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_asymptotic_valuation.csv | 85d48b90e5f53b0b18c542afe6e9e95aa750264944f068fe013108c593e41fa5 | proveniencia (OP-151, OP-153): a saida que experiments/17_kummer_asymptotic_valuation.py escreve, contra a qual a tabela da Rota 21 pode ser conferida |
| LEG-ROTA-22-SOMA-VALORACOES-CENTRAIS | obsidian/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md | 3d5d09b5584915707e705a2f64f144d461cabd6d40f0d4a3adc99798dbf378b6 | caso de referencia do genero, ja medido em T-054 secao 5: a secao 4 declara validacao para 1.5. NAO e alvo desta tarefa |
| LEG-EXP-18-KUMMER-CENTRAL-VALUATION-SUM | obsidian/labs_archive/relacao_primo_quadrado_avancado/experiments/18_kummer_central_valuation_sum.py | 4341d046db95041bf5d8dd58091ce137421671ac21113a08cdaed7c22f1a974c | caso de referencia do genero: o script que a Rota 22 nomeia; linha 55 e o modelo 2 ln 2. NAO e alvo desta tarefa |
| T-054-resultado | research/tarefas/T-054/outbox/resultado.md | 76c217b9314074606e2000a6a1907ee0b93283de1bb9a4699999a3e0b2b33a50 | a origem desta tarefa: secao 5 e o metodo do cruzamento documento x script; secao 12 declara as seis Rotas como nao medidas nesse genero |
| REV-CRITICA-T-054 | research/tarefas/T-054/outbox/revisao-critica.md | 834e213f0e838eb47724922bfb1fc69349e6bcf30eeeeb3b36dcd611aab8d55e | o parecer que julgou o mesmo genero de medicao em T-054: a barra que este resultado vai enfrentar |
| OP-074 | research/oportunidades/OP-074-portao-de-precedencia-declara-varredura-de-retractions-negat.md | 24bb2206c459658eb4a6f1b2ec78cdbd6b308d1df10622209761b82863a9c43b | citada na secao 6 e 7 da instrucao: negativo de varredura que e propriedade da lista de grafias |
| OP-082 | research/oportunidades/OP-082-montagem-declara-verdade-conferida-o-zero-de-declaracoes-de-.md | f955f7e5258e338d9f22ea1c6af6a76ba58486490af50d9e232b6c9de388f9a1 | citada na secao 4: montagem que obriga o executor a repetir a leitura do montador |
| OP-093 | research/oportunidades/OP-093-varredura-de-retratacao-cobre-o-simbolo-em-unicode-e-ascii-m.md | a2a35e30c2f99e1f1c9b57eafc2a56d82c43578aff3534f1f98ed6ee7c01d966 | citada nas secoes 6 e 7: grafias LaTeX ausentes da lista de varredura |
| OP-103 | research/oportunidades/OP-103-comentario-do-conserto-de-op-095-afirma-que-propriedade-md-n.md | 79e17824ffb9a1d963b25e7c8ff2ded46b69636cc70749a7a61366396859bdb0 | citada na secao 11: propriedade.md entra em bundle por rota dupla |
| OP-137 | research/oportunidades/OP-137-as-duas-copias-do-ledger-de-retratacoes-divergem-em-texto-em.md | b3441607d479b268fa5ea22cf969648dac200bebf807249751c183bb8db5fe0e | citada na secao 7: as duas copias do ledger de retratacoes divergem em 8 das 13 |
| OP-143 | research/oportunidades/OP-143-bundle-papel-md-e-um-ponteiro-de-312-b-em-todos-os-bundles-m.md | 4e98886059a2e22a95a72d5d4a153cd6394f6ac9d4aea95a92477306a7dad94e | citada na secao 11: bundle/papel.md e ponteiro, nao o papel integral |
| OP-147 | research/oportunidades/OP-147-varredura-por-lista-de-grafias-perdeu-2-de-5-ocorrencias-de-.md | addd2a7e0c730943c3984bc67597d9eec507d4e4952ed2a735b8a48b6dc3ac89 | citada na secao 6: 40% de perda medida numa varredura por lista de grafias |
| OP-149 | research/oportunidades/OP-149-manifesto-de-t-054-secao-8-nomeia-o-cross-check-legendre-x-c.md | dbef340552a5615f32ac7614d0981ce9dae3b17a2b9d112c5faa75edafd43f3f | citada na secao 5: cross-check que era a mesma identidade computada duas vezes |
| OP-151 | research/oportunidades/OP-151-bundle-congelou-o-documento-base-de-um-claim-sem-congelar-os.md | dcf8dec0308bb08572ccc6218e9fbfcd81e6c8df0a60a49662deeff49c080eb4 | citada na secao 3: congelar o documento sem congelar os produtores dos numeros |
| OP-153 | research/oportunidades/OP-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien.md | 4e65692d18eeed0b30013519bee2e6ef5a99e40252bcb9a5871a1e81336c717f | citada na secao 3: congelar o fonte sem congelar a proveniencia da corrida |

## Exclusoes

| caminho | motivo |
|---|---|
| C-093 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via obsidian/brain/REGISTRY.md (entidade-nucleo) |
| research/migracao/propriedade.md | removido a mao do plano automatico: 189.492 B (19% do teto), entrou por wikilink e e ledger de migracao sem relacao com esta medicao. Removido por irrelevancia, NAO por teto - o bundle fechou muito abaixo do limite. OP-103 segue viva |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/plots/ | graficos PNG que as seis Rotas citam: binarios, montar-contexto.js recusa nao-UTF-8 (INVALID_TEXT). O que cada um plota esta legivel nas chamadas plt.savefig dos proprios scripts congelados |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/images/ | copias dos mesmos PNG que os scripts 14 a 17 escrevem em images/; mesmo motivo dos plots |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex | o Artigo 2 cobre a Rota 22 e a valoracao central, nao as Rotas 16 a 21; fora do alvo desta tarefa |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/00_Hub_Pesquisa.md | indice do lab; nao nomeia script de validacao para nenhuma das seis Rotas |
| obsidian/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | a auditoria P-012 e citada pelo que REGISTRY.md linha 208 registra dela, e o REGISTRY esta congelado; a PROPOSTA integral e outro objeto (atribuicao de originalidade, alvo de T-059) |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_central_valuation_sum.csv | 1.023.344 B: sozinho estoura o teto. E a saida do script 18, que aqui e so caso de referencia; ja foi medida em T-054 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/evidencias/externas/MED-C093-omega-central-2ln2.md | C-093 | alvo_entidade | Medição — `Ω(C(2n,n))/π(n)` até `n = 10⁸`: a metade assintótica da Rota 22 é falsa |
| research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md | C-093 | titulo | OP-119 — Rota 22 prova lim Omega(C(2n,n))/pi(n) = 3/2 mas o item 7 do proprio C-093 diz 2  |
