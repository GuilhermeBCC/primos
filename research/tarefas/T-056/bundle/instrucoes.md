---
id: bundle:5c37d7eb-578f-42a4-b990-a0bf30f8c02d:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:5c37d7eb-578f-42a4-b990-a0bf30f8c02d
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
