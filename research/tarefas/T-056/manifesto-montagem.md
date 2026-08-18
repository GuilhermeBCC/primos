---
id: montagem:T-056:c294607d-1683-43ec-8f23-e3a597b983b0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-17
atualizado_em: 2026-08-17
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-056
papel: agente-cientifico
tarefa_sha256: fd4579886e0fe63822650b762d7efab0f545e1238f7d473086e54bdfc7988789
outbox: [resultado.md]
outbox_opcional: [propostas.md, contador-primos.md]
---

# Plano automático de contexto — T-056

## Instrucoes

Proposta 5 do executor de `T-043` (`research/tarefas/T-043/outbox/propostas.md`, bloco
`### tarefa: medir se o teto de precisao de 9.49e7...`), confirmada por `agente-2` em
2026-08-16. Papel do executor: `agente-cientifico`.

### 0. Leia isto primeiro: a `tarefa.md` do bundle esta truncada, e o texto que vale e o daqui

`propor.js confirmar` le cada campo da proposta com uma regex de **uma linha** e descarta as
linhas de continuacao. A `tarefa.md` que voce recebe nasceu assim, e foi medido:

| campo | linhas na proposta | bytes na proposta | bytes na `tarefa.md` | entregue |
|---|--:|--:|--:|--:|
| `objetivo` | 4 | 337 | 78 | 23% |
| `morte` | 5 | 403 | 86 | 21% |
| `porque` | 8 | 668 | 83 | 12% |

O `objetivo` de `tarefa.md` termina na preposicao *"sobre"*. O `criterio_de_morte` termina no
`Se` que abriria a condicao de falseamento — **as saidas que fariam a tarefa morrer nao chegam
a ela**. O defeito e conhecido (`OP-138`, corroborado por `OP-142`) e nao e seu para consertar.

O objetivo e o criterio de morte **integrais** estao nas secoes 1 e 7 desta instrucao,
transcritos da proposta, que esta congelada em
`bundle/arquivos/research/tarefas/T-043/outbox/propostas.md`. Confira contra ela.

### 0.1 Onde esta o seu papel, integral

`bundle/papel.md` tem **312 bytes** e diz so `Papel autorizado: agente-cientifico` — e um
ponteiro, nao o papel. O arquivo **integral** (7.484 B) esta congelado em
`bundle/arquivos/research/governanca/papeis/agente-cientifico.md`, e e ele a sua norma. Nao
devolva a tarefa por achar que o papel ficou de fora: ele nao ficou, so nao esta onde o nome
do componente promete. Medido pelo montador em 2026-08-17 e registrado em `OP-143`.

### 1. Objetivo unico e verificavel

Transcricao integral do campo `objetivo` da proposta:

> as somas `S_1`, `psi_E` e `S_3` de `C-012` foram computadas a `X = 10^8` sobre `5,76M`
> primos; se a implementacao reduziu produtos de dois residuos `< p` em ponto flutuante de 53
> bits, entao para `p > 94.906.265` o produto `p^2` excede `2^53` e a reducao modular
> silenciosamente erra — o que atinge os primos da ultima decada da faixa.

O objeto e **o tipo aritmetico do programa**, contra as fontes congeladas em
`bundle/arquivos/`. Voce nao decide se `C-012` esta certo, nao mede `theta`, e **nao reexecuta
`C-012`** — a propria proposta exclui isso, verbatim: *"Nao proponho reexecutar `C-012`:
proponho medir o tipo aritmetico da implementacao dele."*

### 2. O que o portao de precedencia decidiu, e por que esta tarefa nao promove nada

Varredura feita pelo montador em 2026-08-17, por **constante e termo exato** em tres grafias
(unicode, ASCII e LaTeX), contra `obsidian/brain/.research/RETRACTIONS.md` (2.593 B) e
`obsidian/brain/REGISTRY.md` (31.670 B), ambos no bundle:

| termo buscado | RETRACTIONS | REGISTRY |
|---|--:|--:|
| `C-012` | 1 | 4 |
| `R-09` | 1 | 6 |
| `__int128`, `int128`, `mulmod`, `Montgomery` | **0** cada | **0** cada |
| `2^53`, `2⁵³`, `2**53`, `$2^{53}$`, `2^{53}` | **0** cada | **0** cada |
| `94906265`, `94.906.265`, `94 906 265`, `9.49e7`, `9,49e7`, `9.49·10⁷` | **0** cada | **0** cada |
| `ponto flutuante`, `double`, `floating`, `overflow`, `arredondamento` | **0** cada | **0** cada |
| `m2_ec_psiE`, `m2_ec_fast` | **0** cada | **0** cada |

Duas leituras saem daqui, e as duas entram no bundle de proposito:

1. **`C-012` e claim RETRATADO** — `RETRACTIONS.md:14` registra `R-09` contra ele, e
   `REGISTRY.md:22` o lista entre os retratados. Nada que voce medir aqui o ressuscita, e
   **nenhuma saida desta tarefa pode propor promove-lo**. Se a aritmetica for exata, `C-012`
   continua retratado por `R-09`, exatamente como esta; se for inexata, `C-012` continua
   retratado e ganha uma segunda causa.

2. **O tema aritmetico nao tem precedente algum** — zero ocorrencias de todos os termos de
   precisao, nas tres grafias, nos dois ledgers. Ausencia de precedente **nao prova
   originalidade**; prova que o ledger nao registra ninguem tendo medido isto.

O que mantem a tarefa viva nao e `C-012`: e a pergunta **aberta** `§3.5-B3`, declarada em
`research/evidencias/externas/MED-C108-razao-ate-1e6.md` (secao *"O que isto nao decide"*,
congelada no bundle) — *se verificar `C-108` a `X <= 20000` autoriza retratar claims medidos a
`10⁸`–`10⁹`*. `C-108` e claim **confirmado** (`REGISTRY.md:21`, `REGISTRY.md:110`). Pela regra
do papel do montador, tarefa que toca claim confirmado **nao e descoberta**: esta e uma
**validacao numerica de instrumento**, e este bundle diz isso explicitamente. Na duvida entre
leituras, vale a conservadora — a que nao promove.

### 3. Escopo — o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas **verbatim, com caminho e
  numero de linha**;
- ler os tres programas em C++ congelados e dizer, linha a linha, **qual tipo faz cada
  multiplicacao de dois residuos `< p`** e qual tipo acumula cada soma. Sao coisas diferentes e
  a tarefa depende de nao confundi-las;
- escrever e rodar um programa **proprio e autocontido** para uma unica coisa: contar primos
  numa faixa, para decidir a segunda clausula do criterio de morte. Ele nao le o repositorio,
  nao recompila nem reexecuta nenhum dos tres programas do bundle, e a fonte dele vai integral
  para a `outbox`;
- registrar como oportunidade, sem consertar, qualquer defeito que voce encontre fora do
  escopo.

**Nao autorizado:** recompilar ou reexecutar `m2_ec_psiE.cpp`, `m2_ec_fast.cpp` ou
`m2_generic_run.cpp`; escrever em `obsidian/`; escrever fora da `outbox`; promover, retratar,
ou propor promover ou retratar qualquer claim; ler o repositorio fora do bundle.

### 4. Entradas — o que cada fonte congelada esta ali para responder

| fonte em `bundle/arquivos/` | por que esta no bundle |
|---|---|
| `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md` | **o documento base de `C-012`.** A linha 4 declara *"5.76M primos ate 10⁸ em C++ (176s)"* e a tabela das linhas 8-12 nomeia as tres somas exatamente como a proposta: `S₁ = Σ a_p`, `ψ_E = Σ a_p·log(p)`, `S₃ = Σ a_p/√p`. E a fonte que fixa a escala `10⁸` |
| `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp` | **o candidato a implementacao de `C-012`.** Calcula tres somas com esses nomes (`psiE`, `S1`, `S_sqrt`, linhas 151-153) e traz `MAX_P = 100000000LL` como padrao na linha 134. A multiplicacao modular esta na linha 24. Cabe a voce medir, nao a mim afirmar |
| `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` | o programa que o documento base nomeia como autor do detrend linear que levou `theta` de 1.10 a 0.894. Segundo produtor possivel de soma na faixa |
| `obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp` | **contraste deliberado.** E o programa que `R-09` e `R-10` citam na coluna de evidencia, mas a linha 53 fixa `MAX_P=500000`. Ele nao pode ser o produtor do `10⁸`, e isso importa: a evidencia registrada da retratacao aponta para um programa de outra escala |
| `obsidian/brain/.research/RETRACTIONS.md` | ledger append-only das 13 retratacoes. Linha 14: `R-09` contra `C-012` |
| `obsidian/brain/REGISTRY.md` | linhas 21-22 (resumo de confirmados e retratados), 100 (`C-012`), 110 (`C-108`), 228-229 (`R-09`, `R-10`) |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | a fronteira que carrega `C-012` no campo `retracted` do cabecalho |
| `research/evidencias/externas/MED-C108-razao-ate-1e6.md` | **onde a pergunta `§3.5-B3` esta declarada aberta**, e a medicao a `10⁶` que a deixou aberta |
| `research/tarefas/T-043/outbox/resultado.md` | a auditoria que originou esta tarefa. A secao 2.4 e onde o teto `floor(sqrt(2^53)) = 94.906.265` foi medido, e o anexo de programas traz o codigo que o mediu |
| `research/tarefas/T-043/outbox/propostas.md` | **a proposta integral**, contra a qual voce confere o objetivo e o criterio de morte truncados da `tarefa.md` |
| `obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md` | auditoria de 19/mai sobre o mesmo material |

### 5. O que voce tem de decidir, na ordem

1. **Qual programa produziu os numeros de `C-012` a `10⁸`.** O documento base declara a escala e
   as tres somas; os programas declaram os seus proprios `MAX_P` e os seus proprios nomes de
   soma. Case os dois lados por evidencia congelada, e diga o grau de certeza. Se a evidencia
   nao fechar a identificacao, **diga que nao fecha** — e isso e resultado, nao falha;
2. **Qual tipo faz a multiplicacao de dois residuos `< p`** em cada um dos tres programas.
   Cite a linha. Distinga tres usos que sao diferentes e estao todos presentes: (a) o produto
   modular; (b) o acumulador das somas; (c) `double` usado como *chute ou limite* que e depois
   verificado por igualdade inteira exata. Confundir (a) com (b) ou (c) inverte a resposta;
3. **Se, e onde, a faixa `9,49e7 < p <= 1e8` e efetivamente somada** pelo programa
   identificado, e quantos primos ha nela. O documento base declara `5.76M` primos ate `10⁸`;
   o numero exato voce confere com o seu proprio contador;
4. **Aplique o criterio de morte da secao 7** e declare a saida, sem ajusta-lo ao que voce
   achou.

### 6. Saidas

- `resultado.md` (**obrigatorio**) — o relato, com uma tabela `programa x tipo x linha citada`,
  a decisao do criterio de morte, e o grau de certeza de cada afirmacao;
- `propostas.md` (opcional) — propostas de tarefa ou oportunidade, pelo canal do papel;
- `contador-primos.md` (opcional) — a fonte integral do contador que voce escrever, dentro do
  arquivo. Numero sem programa que o gere nao entra.

### 7. Criterio de morte — pre-registrado, transcrito integral da proposta

> localizar a implementacao de `C-012` e medir o tipo usado na multiplicacao modular. Se ela
> usa inteiro de 64 bits, `__int128`, Montgomery, ou qualquer aritmetica exata — ou se a curva
> e avaliada por um caminho que nao multiplica dois residuos —, o risco nao existe e esta
> tarefa morre. Morre tambem se a contagem de primos afetados (`p` entre `9,49e7` e `1e8`) for
> zero na faixa efetivamente somada.

**Tentativas antes de pivotar: uma.** Esta e uma medicao estatica de tipo, nao uma busca: as
fontes estao congeladas e a resposta esta nelas ou nao esta. Se depois de ler os tres programas
a implementacao de `C-012` nao for identificavel com a evidencia do bundle, a saida correta e
falhar por criterio de morte declarando isso — nao pedir mais contexto e nao adivinhar.

**Morrer aqui e o resultado bom.** A hipotese desta tarefa e de risco: ela vale por eliminar
uma duvida sobre um instrumento, e a eliminacao e barata. Um `resultado.md` que diga *"a
aritmetica e exata, cito a linha, a tarefa morre"* fecha a pergunta e vale tanto quanto o
contrario. Nao ha incentivo nenhum para achar o defeito.

**Modelo nulo: nao se aplica, e digo por que.** A regra do bundle exige modelo nulo quando a
tarefa propoe *estatistica candidata*. Esta nao propoe nenhuma: a medicao e o tipo declarado no
codigo-fonte, que ou esta escrito na linha ou nao esta. Se, ao contrario, voce acabar propondo
qualquer estatistica, ela precisa de modelo nulo no mesmo conjunto de pontos.

### 8. Criterios de aceitacao

1. toda afirmacao sobre codigo traz **arquivo e numero de linha** de `bundle/arquivos/`, e a
   citacao e verbatim;
2. a tabela `programa x tipo x linha` cobre os **tres** programas congelados, e separa produto
   modular de acumulador de soma;
3. a decisao do criterio de morte da secao 7 aparece explicita, com a clausula que a disparou;
4. nenhuma afirmacao promove, retrata, ou propoe promover ou retratar claim algum — `C-012`
   sai desta tarefa exatamente como entrou: retratado por `R-09`;
5. se a identificacao do produtor do `10⁸` ficar incerta, a incerteza esta declarada em vez de
   resolvida por conveniencia;
6. numero declarado tem fonte: linha citada, ou programa proprio na `outbox` que o gere.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 8fc260d3ab68fdb68c91374a7ce5819f669a3d448a0e96f71c429601ff5cdc95 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-PCE-M2-EC-PSIE-CPP | obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | b8b6ea9a7fea1113e893452096dfabfbfa4953be4da0093b7c819e30b45383ab | candidato a implementacao de C-012: calcula psiE, S1 e S_sqrt (151-153) com MAX_P padrao 100000000LL (134); produto modular na linha 24 |
| LEG-PCE-M2-EC-FAST-CPP | obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | o detrend linear que o documento base de C-012 nomeia como autor do 0.894; segundo produtor possivel de soma na faixa |
| LEG-PCE-M2-GENERIC-RUN-CPP | obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp | fa48294e73e699f0bce0da6edc6fd9f0acad837631d379946d37912dc5c1ce7c | contraste: e o programa que R-09 e R-10 citam na evidencia, mas a linha 53 fixa MAX_P=500000 |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | documento base de C-012: declara 5.76M primos ate 10^8 (linha 4) e nomeia S1, psi_E e S3 (linhas 8-12) |
| CES-AUDITORIA-M2-EC-2026-05-19 | obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | auditoria de 19/mai sobre o mesmo material de C-012 |
| LEG-F-02-CURVAS-ELIPTICAS | obsidian/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | a fronteira que carrega C-012 no campo retracted do cabecalho |
| MED-C108-razao-ate-1e6 | research/evidencias/externas/MED-C108-razao-ate-1e6.md | 354f2cfda811da3650e2fcc23296678eac2cd46cecdbf1619ec0f4bd2d0f4fc7 | onde a pergunta 3.5-B3 esta declarada aberta: o que mantem esta tarefa viva |
| T-043-resultado | research/tarefas/T-043/outbox/resultado.md | 2e634900575c42b1c8ccbe0413f09bd7d7244cee5e28144f0f8d279ceef356f0 | a auditoria de origem: a secao 2.4 mediu o teto floor(sqrt(2^53)) = 94.906.265 |
| PROP-T-043 | research/tarefas/T-043/outbox/propostas.md | bfc8d89e04725fe65140a61d6fc914f0c7187fa25861e4d69ecfcbbcbcbf5b43 | a proposta integral, contra a qual o executor confere o objetivo e o criterio de morte truncados da tarefa.md |

## Exclusoes

| caminho | motivo |
|---|---|
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_generic_run.cpp | copia byte a byte identica (diff) da congelada sob obsidian/brain/codigo/...; duplicata nao acrescenta informacao |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_psiE.cpp | copia da congelada sob obsidian/brain/codigo/...; excluida para nao duplicar bytes |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp | copia da congelada sob obsidian/brain/codigo/...; excluida para nao duplicar bytes |
| obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_results.txt | arquivo de saida do programa: 0 bytes no disco. Nao ha saida de execucao congelavel, e o executor precisa saber que a ausencia foi medida e nao esquecida |
| obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/*.exe | binarios compilados: nao sao texto UTF-8 e a tarefa mede tipo declarado em fonte, nao binario |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
