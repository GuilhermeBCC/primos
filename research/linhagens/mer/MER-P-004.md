---
id: MER-P-004
tipo_documento: investigacao.proposta
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/propostas/P-004-erro-de-contagem-aninhado.md`
> - **digest da origem:** `196f8c94b070f474…`
> - **o original declara:** *"Status: **CONCLUIDA — veredito REFUTADO** (2026-07-26; ver secao "Veredito")."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `refutado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 6 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# P-004. O erro de contagem carrega a oscilacao de Mertens — versao ANINHADA

Status: **CONCLUIDA — veredito REFUTADO** (2026-07-26; ver secao "Veredito").
Sob o Artigo 6.3 esta era a 2a de 2 tentativas: a ideia "o erro de contagem
carrega a oscilacao" esta **ARQUIVADA EM DEFINITIVO**, sem 3a versao.
(historico) Status anterior: **ACEITA e EM EXECUCAO** (2026-07-25). O revisor adversarial APROVOU em
T-006 — primeira proposta aprovada na historia do laboratorio. O diretor
aceitou (Artigo 1.3) e despachou a confirmacao como T-007. O bloco de 13
criterios abaixo esta OPERATIVO e e pre-registro inaltera vel (Artigo 2.1): o
veredito sera emitido exclusivamente por `npm run research:veredito` e e
inapelavel (Artigo 2.2/2.3).
Classe: **R3** (atribuida na aceitacao)
Custo estimado: 1 ciclo de confirmacao; limite computacional 10^7 (dentro do
teto de `orcamento.md`, sem necessidade de escalada)
Nota de origem: N-002 (`pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md`)
Briefing de origem: B-002
Antecessora: **P-003** (RETIRADA em 2026-07-25 apos devolucao em T-005; motivo
completo em `propostas/fila.md`). Sob o Artigo 6.3 esta e a **2a e ULTIMA
tentativa** desta ideia central — se devolvida ou REFUTADA, a ideia sera
arquivada em definitivo.

> **Sem bloco de criterios (Artigo 1.1).** O bloco `criterios` e o parecer sao
> escritos EXCLUSIVAMENTE pelo revisor adversarial, em contexto limpo. O
> diretor so podera aceitar ou retirar (Artigo 1.3).
>
> **Base disponivel para reaproveitamento:** o revisor de P-003 escreveu 12
> regras (r1-r12) e declarou que, corrigido o defeito D-1, "o bloco entra em
> vigor sem mudar nome de metrica". Todos os nomes daquela tabela sao
> preservados aqui. O novo revisor e livre para reaproveita-las, endurece-las
> ou substitui-las.

## O que mudou em relacao a P-003 (correcao cirurgica de D-1)

O revisor de P-003 devolveu por **um unico defeito**, D-1: o contraste
candidato/nulo nao era aninhado. O nulo tinha a base de tendencia
`{1, 1/ln, 1/ln^2}` e o candidato so `{1, E*}`; como `E*` e `O(1)` sem
tendencia em `p`, o candidato era estruturalmente incapaz de representar a
tendencia lisa que domina `O`. A regra do Artigo 3.1 entao **ou reprovava por
artefato, ou aprovava por identidade**. Ele creditou como bem resolvidos os
outros quatro pontos (exclusao de `Asum`; reconstrucao propria da nula, que
fecha o B2 de P-002; metricas e nomes conferidos; enquadramento do Artigo 5) —
esses seguem inalterados aqui, de proposito.

Tres mudancas, e so estas:

1. **Aninhamento (correcao direta de D-1).** Candidato e rival de lacuna agora
   recebem a MESMA base de tendencia do nulo. A regra do Artigo 3.1 passa a
   medir o **valor incremental** do preditor sobre a tendencia — que e
   exatamente a pergunta cientifica ("o erro de contagem pontual adiciona poder
   preditivo alem da tendencia lisa?") e dissolve o risco de identidade.
2. **Janela de calibracao vizinha** (a alternativa que o proprio revisor
   ofereceu, adotada em conjunto): calibrar em `10^5 < p <= 10^6` em vez de
   `100..10^6`, excluindo o regime pre-assintotico `p < 10^5` onde N-002 mede
   `E*` fraco e `O` varia muito.
3. **Ensaio de extrapolacao** (adicao do diretor — ver a secao propria abaixo).

## Hipotese-alvo

**H4** (`hipoteses.md`): "as lacunas locais entre primos influenciam mais a
oscilacao de segunda ordem do que a tendencia principal". Com

```
O(p) = restante(p)*ln(p) - e^-gamma,    restante(p) = prod_{q<=p}(1 - 1/q)
E(p) = pi(p) - li(p),                   E*(p) = E(p)*ln(p)/sqrt(p)
T(p) = base de tendencia {1, 1/ln(p), 1/ln(p)^2}
```

a afirmacao a confirmar e: **acrescentar `E*` a tendencia melhora
substancialmente a previsao de `O` fora da amostra, enquanto acrescentar um
preditor de lacuna local nao melhora praticamente nada.** Se confirmada, H4
passa de "aberta" a **refutada com mecanismo identificado**.

## Modelos rivais (todos ANINHADOS na mesma base)

Mesma faixa de calibracao, mesmos pontos de teste, mesma quantidade prevista:

1. **Nulo (Artigo 3)**: `O ~ a0 + a1/ln + a2/ln^2` — so tendencia, sem termo
   novo. 3 parametros.
2. **Candidato**: `O ~ a0 + a1/ln + a2/ln^2 + b*E*` — nulo MAIS um termo.
   4 parametros. A comparacao candidato/nulo e um teste aninhado limpo: a
   unica diferenca e `b*E*`.
3. **Rival de lacunas (o que H4 afirma)**: `O ~ a0 + a1/ln + a2/ln^2 +
   b*(gap/ln)` — mesma estrutura, mesmo numero de parametros do candidato,
   trocando so o preditor. E o contraste que decide H4.
4. **Rival de lacuna agregada (D-003)**: `O ~ a0 + a1/ln + a2/ln^2 +
   b*Acount`, com `Acount = #{q<=p: gap<ln} - #{q<=p: gap>ln}`. Portao
   secundario; `Acount` e cumulativo e capta parte da tendencia, o que o
   revisor de P-003 ja havia sinalizado ao rebaixa-lo em r3.

`Asum = sum(gap - ln)` permanece **excluido**: telescopa para
`(p - p_0) - sum ln`, funcao lisa quase determinista de `p`. O revisor de P-003
creditou essa exclusao como higiene, nao como escolha de rival conveniente.

## Ensaio de extrapolacao (adicao do diretor; risco residual que o parecer nao precificou)

O aninhamento conserta D-1, mas o diretor identifica um risco que sobrevive a
ele e que o parecer de P-003 nao precificou explicitamente — registrado aqui
para o novo revisor pesar, nao escondido:

> Com candidato e nulo compartilhando a base de tendencia, **ambos herdam o
> mesmo erro de extrapolacao da tendencia** para fora da janela de calibracao.
> Se esse erro de extrapolacao dominar a flutuacao na faixa de teste, entao
> `MAE_candidato ~ MAE_nulo ~ |vies|` e a razao tende a 1 — reprovando r1 por
> artefato de extrapolacao, mesmo com `E*` explicando a flutuacao quase toda.
> E um modo de falha diferente de D-1, porem com o mesmo desfecho indesejado:
> veredito adverso por desenho, nao por verdade.

Mitigacao pre-registrada, que **nao toca a faixa limpa**: repetir o protocolo
inteiro inteiramente DENTRO da faixa ja contaminada, como ensaio geral —

- **calibrar** em `10^5 < p <= 5*10^5`, **testar** em `5*10^5 < p <= 10^6`;
- emitir a familia inteira de metricas com sufixo `Ensaio`;
- o vao de `ln` do ensaio (11.5 -> 13.1 -> 13.8) e comparavel ao da confirmacao
  real (11.5 -> 13.8 -> 16.1), entao o ensaio e um proxy honesto do poder do
  desenho.

Valor disto: se o ensaio mostrar razoes na faixa que N-002 preve (~0.2-0.3), o
desenho tem poder demonstrado ANTES de gastar a unica faixa limpa do
laboratorio. Se o ensaio mostrar razao ~1, o desenho esta dominado por
extrapolacao e a confirmacao real seria desperdicio — melhor descobrir em dado
contaminado, de graca. O diretor entende que o novo revisor pode querer
transformar o ensaio em portao mecanico (ex.: exigir razao do ensaio abaixo de
um limiar) — a decisao e dele, Artigo 1.2; o diretor apenas garante que as
metricas existam.

## Desenho do experimento

**Script permanente** a criar: `scripts/pesquisa-confirmar-preditor.js`. O
script de scratch `pesquisa/lab/scratch/B002-preditores.js` e descartavel e NAO
deve ser promovido nem reaproveitado como artefato de confirmacao.

- **Calibracao (in-fit)**: `10^5 < p <= 10^6`. Ajuste por minimos quadrados de
  cada modelo. Nenhum parametro pode ser tocado depois de ver a faixa de teste.
- **Teste (out-of-fit, faixa LIMPA)**: `10^6 < p <= 10^7`, em DUAS sub-faixas
  disjuntas com bordas cravadas (Artigo 3.3):
  - T1: `10^6 < p <= 3.16*10^6` (`sqrt(10)*10^6`);
  - T2: `3.16*10^6 < p <= 10^7`.
- **Ensaio (tudo em faixa contaminada)**: calibrar `10^5 < p <= 5*10^5`,
  testar `5*10^5 < p <= 10^6`.
- `pi(p)` = indice do primo na sequencia (contagem exata). `li` = valor
  principal de Cauchy, `li(x) = Ei(ln x)`,
  `Ei(z) = gamma + ln z + sum_{k>=1} z^k/(k*k!)`, com a verificacao de sanidade
  de N-002 emitida no JSON. A escolha de offset (`li` vs `Li = li - li(2)`)
  desloca `E` por uma constante absorvida por `a0`; deve ser declarada.
- **Erro preditivo**: MAE de `O(p)` sobre os pontos da faixa avaliada.
- **Nulas (Artigo 3.2)**: >= 1000 replicas por modelo nulo, seed registrada,
  para os DOIS geradores ja existentes em `scripts/pesquisa-gerar-nulos.js`
  (`gerarSequenciaCramer`, `gerarSequenciaParidade`), **recalculando a
  estatistica DESTA proposta** em cada replica — `li`, `E`, `E*`, `gap`,
  `restante`, `O` recomputados coerentemente sobre cada sequencia sintetica,
  pelo MESMO pipeline usado nos primos reais.
  > **Fecha o defeito B2 que matou P-002** (creditado pelo revisor de P-003):
  > proibido reaproveitar a saida de `npm run research:nulos`, que mede o
  > coeficiente `c` de 2a ordem auto-calibrado e emite
  > `percentilContraNulos*` para *aquela* estatistica, nao para esta.
- **Estatistica unica testada contra as nulas**: a vantagem preditiva do
  candidato sobre o nulo na faixa de teste, `1 - MAE_candidato/MAE_nulo`,
  calculada em cada replica exatamente como nos primos reais.
- **Oraculo (Artigo 4)**: rodar `research:oraculo` na **propria faixa de
  teste** `10^6..10^7` (nao reaproveitar a execucao de 10^6) e copiar
  `maxErroRelFloat` e `sinalMinimoPromovivel` para o JSON.

**Metricas que o JSON de resultado DEVE conter (nomes exatos).** Os nomes de
P-003 sao preservados integralmente; as linhas marcadas *(nova)* sao as
acrescentadas pelo aninhamento e pelo ensaio.

| nome | significado |
| --- | --- |
| `maeCandidatoT1`, `maeCandidatoT2`, `maeCandidatoTeste` | MAE do candidato aninhado em T1, T2, uniao |
| `maeNuloT1`, `maeNuloT2`, `maeNuloTeste` | idem, nulo de tendencia |
| `maeLacunaT1`, `maeLacunaT2`, `maeLacunaTeste` | idem, rival `gap/ln` aninhado |
| `maeLacunaAgregadaTeste` | idem, rival `Acount` aninhado |
| `razaoCandidatoNuloTeste` | `maeCandidatoTeste / maeNuloTeste` |
| `razaoCandidatoLacunaTeste` | `maeCandidatoTeste / maeLacunaTeste` |
| `r2CandidatoT1`, `r2CandidatoT2` | R^2 do preditor `E*` em cada sub-faixa |
| `r2LacunaT1`, `r2LacunaT2` | R^2 do preditor `gap/ln` em cada sub-faixa |
| `vantagemPreditivaReal` | `1 - maeCandidatoTeste/maeNuloTeste` |
| `percentilVantagemContraNulosCramer` | percentil de `vantagemPreditivaReal` na nula Cramer |
| `percentilVantagemContraNulosParidade` | idem, nula de paridade |
| `replicasPorModeloNulo`, `seedNulos` | contagem e seed |
| `maxErroRelFloat`, `sinalMinimoPromovivel` | de `research:oraculo` na faixa de teste (nomes conferidos em `pesquisa-oraculo-exato.js`, objeto `metricas`) |
| `rmsOscilacaoTeste` | RMS de `O(p)` na faixa de teste |
| `liSanidade` | `li(10)`, `li(100)`, `li(1000)`, `li(10^6)` |
| `bCandidatoCalibrado` *(nova)* | coeficiente `b` de `E*` ajustado na calibracao (sinal esperado negativo; ver "Relacao com a literatura") |
| `viesNuloTeste` *(nova)* | media de `O - previsao_nulo` na faixa de teste — mede o vies de extrapolacao da tendencia |
| `desvioPadraoResiduoNuloTeste` *(nova)* | desvio padrao do mesmo residuo |
| `razaoViesRuidoNuloTeste` *(nova)* | `abs(viesNuloTeste) / desvioPadraoResiduoNuloTeste` — **diagnostico central do risco de extrapolacao**: valor alto significa que a MAE de ambos os modelos e dominada por vies comum e que a razao r1 perde poder |
| `maeCandidatoEnsaio`, `maeNuloEnsaio`, `maeLacunaEnsaio` *(novas)* | MAE dos tres modelos no ensaio (tudo contaminado) |
| `razaoCandidatoNuloEnsaio`, `razaoCandidatoLacunaEnsaio` *(novas)* | razoes correspondentes do ensaio |
| `razaoViesRuidoNuloEnsaio` *(nova)* | mesmo diagnostico de extrapolacao, no ensaio |

## Faixas contaminadas

- **Contaminada: `p <= 10^6`** — tocada por B-001/N-001 e B-002/N-002.
  Aqui usada para **calibrar** (`10^5..10^6`) e para o **ensaio** inteiro
  (`10^5..5*10^5` calibra, `5*10^5..10^6` avalia). Nenhum criterio de
  confirmacao do Artigo 3 deve ser avaliado nela — o ensaio e diagnostico de
  desenho, nao evidencia de confirmacao, e o diretor pede que o revisor o trate
  assim.
- **Limpa: `10^6 < p <= 10^7`** — N-002 declara explicitamente nao ter tocado
  essa faixa, nem para estimar alavanca (feita por extrapolacao). E a faixa de
  teste. Preservacao verificavel: o unico artefato de calculo de N-002 foi
  `lab/scratch/B002-preditores.js` rodado com limite `1000000`.
- Nulas sao regeneraveis (seed nova) e nao contam como contaminacao.

## Relacao com a literatura

**Postura do Artigo 5.1 sem atenuacao: presumido REDESCOBERTA, e muito
provavelmente sera classificado como CONHECIDO.** O revisor de P-003 creditou
este enquadramento como correto e nada a endurecer.

Pelo levantamento L-004 (`direcoes.md`): Diamond & Pintz (*Oscillation of
Mertens' product formula*, JTNB 21 (2009) 523-533) provam a troca de sinal por
analogia declarada com Littlewood sobre `pi(x) - li(x)`; Lamzouri (*A bias in
Mertens' product formula*, arXiv:1410.3777, IJNT 12 (2016)) mostra, sob RH+LI,
que a funcao de erro normalizada tem a mesma distribuicao limite da corrida
`li(x)` vs `pi(x)` (Rubinstein-Sarnak), com densidade logaritmica de
positividade `0.99999973`.

Consequencias assumidas por escrito:

1. Um CONFIRMADO aqui e registrado como **"validacao numerica da literatura"
   (Artigo 5.3), nunca descoberta.** Nao ha pedido de promocao a "descoberta" e
   o Artigo 7.1 nao deve ser acionado por esta proposta.
2. O valor real independe de novidade: **fechar H4 com mecanismo** e produzir a
   **primeira confirmacao concluida do laboratorio**, destravando a cadencia do
   Artigo 6.1 pelo caminho legitimo.
3. Ressalva de L-004 mantida: a leitura de Diamond & Pintz e por abstract e
   palavras-chave, nao pelo corpo do artigo (PDF nao extraivel pelas
   ferramentas disponiveis). O parecer bibliografico do Artigo 5 deve tratar
   isso como limitacao conhecida.
4. Predicao de sinal, verificavel e arriscada: como `li > pi` em toda a faixa
   (N-002: `li(10^6) - pi(10^6) = +129.55`, logo `E < 0`) e o produto de Mertens
   fica **abaixo** de `e^-gamma/ln x` no regime observado (Rosser-Schoenfeld),
   espera-se `bCandidatoCalibrado` **negativo**. Um `b` positivo seria sinal de
   erro de implementacao ou de que o mecanismo nao e o suposto, e o diretor
   registra isso como falsificador barato.

## Analise de erro numerico prevista

Artigo 4 cumprido com folga, ja medido em `<=10^6` por N-002 via
`research:oraculo -- 1000000`:

- `maxErroRelFloat` = **1.34e-14**; `sinalMinimoPromovivel` (1000x) =
  **2.09e-13** absoluto;
- RMS de `O(p)` em `<=10^6` = **~3.0e-4** — cerca de **10^9-10^10 vezes** o
  piso;
- na faixa de teste `O(p)` encolhe (`~1e-5` perto de 10^7), mantendo ainda
  ~10^7-10^8x de margem. A confirmacao deve rodar `research:oraculo` na propria
  faixa de teste e comparar `rmsOscilacaoTeste` com `sinalMinimoPromovivel`;
- alarme do Artigo 4.2 (divergencia float vs Kahan) lido do relatorio do
  oraculo; qualquer divergencia relevante pausa a promocao (juizo, nao regra
  mecanica).

## Alavanca disponivel

Declarado com os numeros de N-002 [D]/[D2], porque tres propostas deste
laboratorio ja morreram por falta desta secao:

- dentro de janela disjunta, `E*` explica **0.982-0.987** da flutuacao de `O`
  em TODAS as janelas acima de 10^5, com patamar plano (0.986 -> 0.982 ->
  0.987);
- no mesmo conjunto de pontos, `gap/ln` explica **0.001-0.003**;
- separacao de **2 a 3 ordens de grandeza em R^2**, ja visivel em faixa
  contaminada;
- diferentemente de P-001/P-002, esta proposta **nao** tenta separar duas
  potencias de `1/ln` quase colineares; a pouca variacao de `ln` entre 10^6 e
  10^7 (fator 1.167) e irrelevante para o contraste que ela faz;
- **contrapartida honesta**: a alavanca PEQUENA seria distinguir `E` de `E*`
  (0.96 vs 0.98 — mesma familia, mesmo mecanismo). Nenhuma parte desta proposta
  pre-registra pergunta que dependa dessa distincao fina.

## Classe proposta

**R3** — decide entre modelos rivais explicitos e pode refutar uma hipotese
ativa (H4). Sugestao para a fila; atribuicao definitiva na aceitacao.

## Criterios (escrito EXCLUSIVAMENTE pelo revisor adversarial)

> **VEREDITO DO REVISOR: APROVACAO.** O bloco abaixo e OPERATIVO (pre-registro
> ativo, Artigo 2.1). Fundamentos em "Parecer do revisor adversarial". D-1 de
> P-003 esta fechado pelo aninhamento; nenhum defeito de desenho remanescente
> exige respecificacao pelo diretor. O bloco r1-r12 de P-003 foi reaproveitado
> e ENDURECIDO (definicoes de R^2 fixadas, pisos de R^2 do candidato elevados,
> convencao de `li` cravada) e uma regra nova (r13, falsificador de sinal) foi
> acrescentada. Semantica dos comparadores conforme `scripts/pesquisa-veredito.js`
> (Artigo 2.4: falha relativa >= 0.25 em qualquer regra => REFUTADO; menor =>
> INCONCLUSIVO; escala = max(abs(alvo), 1e-15)). Todas as metricas devem sair num
> UNICO JSON consolidado, sob a chave `metricas` ou no topo (o leitor aceita
> `payload.metricas || payload`).
>
> **Convencao numerica CRAVADA (nao opcional, ao contrario do que diz o corpo
> da proposta):** usar `li` = valor principal de Cauchy `li(x) = Ei(ln x)`, SEM
> offset (NAO usar `Li = li - li(2)`), identica para primos reais e para TODA
> replica nula. Motivo tecnico (ver parecer, defeito menor T-1): como
> `E* = E*ln/sqrt(p)`, um offset constante em `E` vira um termo `c0*ln/sqrt(p)`
> em `E*` que NAO pertence a `span{1,1/ln,1/ln^2}` e portanto NAO e absorvido por
> `a0`; a afirmacao da proposta e de N-002 de que "o offset e irrelevante por
> invariancia de Pearson/R^2" so vale para `E` cru, nao para `E*`. O efeito e
> <1% numericamente, mas para reprodutibilidade de `bCandidatoCalibrado` e do
> seu SINAL (r13) a convencao fica cravada.
>
> **Definicao CRAVADA das metricas de R^2 (r4-r7):** `r2CandidatoT1/T2` e
> `r2LacunaT1/T2` sao `(Pearson r)^2` entre o residuo de `O` e o residuo do
> preditor (`E*` ou `gap/ln`), AMBOS detrended localmente em `{1,1/ln,1/ln^2}`
> DENTRO da respectiva sub-faixa (T1 ou T2). Computados dentro da sub-faixa, sem
> extrapolacao, e invariantes a deslocamento => imunes ao risco (c) de
> extrapolacao de tendencia. Numeros de referencia: N-002 [D2] mede E* detrended
> 0.982-0.987 e gap/ln detrended 0.001-0.004 em janelas disjuntas acima de 10^5.
>
> **Ensaio de extrapolacao: DELIBERADAMENTE FORA do bloco mecanico** (justificado
> no parecer, ponto (b)). As metricas `*Ensaio` DEVEM ser emitidas no JSON e
> lidas pelo diretor como diagnostico, mas NAO sao regras de veredito: a faixa e
> contaminada (restricao do proprio diretor) e o ensaio SUB-estressa a
> extrapolacao (vao de `ln` do ensaio ~0.7 contra ~2.3 da confirmacao real), logo
> um "bom" ensaio daria falsa garantia e um "mau" ensaio deixaria dado
> contaminado dirigir o veredito. Ficam como diagnostico humano, nunca como
> evidencia de confirmacao nem de refutacao.

```json criterios
{
  "proposta": "P-004",
  "regras": [
    {
      "id": "r1",
      "descricao": "Artigo 3.1 (vitoria preditiva sobre o nulo): MAE do candidato ANINHADO <= 0.8x MAE do nulo de tendencia na uniao da faixa de teste limpa 10^6..10^7. Com o aninhamento (D-1 fechado), candidato e nulo diferem SO por b*E*, entao r1 mede o VALOR INCREMENTAL preditivo de E* sobre a mesma tendencia - a pergunta cientifica exata, sem via de identidade (o nulo agora tambem modela a tendencia). Mantido no piso constitucional 0.8 (nao endurecido): sob o risco residual (c) de extrapolacao de tendencia comum, esta razao pode tender a 1 e reprovar por artefato; endurecer o piso so amplificaria esse risco de falso-REFUTADO sem proteger contra falsa confirmacao, que e o alvo da severidade. Diagnostico do risco: razaoViesRuidoNuloTeste (emitida, lida no parecer).",
      "metrica": "razaoCandidatoNuloTeste",
      "comparador": "<=",
      "valor": 0.8
    },
    {
      "id": "r2",
      "descricao": "Discriminante de H4 (erro de contagem vs lacuna): MAE do candidato <= 0.7x MAE do rival gap/ln aninhado, na faixa de teste. Sob aninhamento, candidato e rival compartilham a tendencia e diferem so no preditor adicionado, entao a razao isola E* vs gap/ln. RESSALVA registrada: como gap/ln carrega ~0 da flutuacao (N-002), o rival de lacuna colapsa ao nulo (b_lacuna->0) e r2 aproxima-se de r1, herdando a mesma vulnerabilidade (c); portanto r2 NAO e salvaguarda independente contra (c). A robustez a (c) vem de r4-r7 (R^2 dentro de janela). Alvo severo coerente com N-002 (razao esperada ~0.2-0.3).",
      "metrica": "razaoCandidatoLacunaTeste",
      "comparador": "<=",
      "valor": 0.7
    },
    {
      "id": "r3",
      "descricao": "Rival de lacuna agregada (Acount, D-003): MAE do candidato <= 0.9x MAE do rival Acount aninhado na faixa de teste. Portao SECUNDARIO e deliberadamente lasso: Acount e cumulativo e capta PARTE da tendencia (N-002 [D2]: R^2 detrend instavel 0.001-0.284); sob aninhamento seu valor incremental cai, mas o fator 0.9 evita bloqueio espurio por rival parcialmente contaminado por tendencia. Herda a ressalva (c) de r1 sobre MAE cru.",
      "metrica": "maeCandidatoTeste",
      "comparador": "<=",
      "referencia": "maeLacunaAgregadaTeste",
      "fator": 0.9
    },
    {
      "id": "r4",
      "descricao": "Lacuna carrega ~nada, sub-faixa T1 (10^6..3.16*10^6): R^2 detrended de gap/ln em T1 <= 0.05. R^2 aqui = (Pearson)^2 entre O e gap/ln AMBOS detrended localmente em {1,1/ln,1/ln^2} dentro de T1; invariante a offset/deslocamento e computado sem extrapolacao => IMUNE ao risco (c). N-002 [D2] mede 0.001-0.004. Refuta a geometria local de lacunas como preditor. Portao (c)-robusto do nucleo cientifico de H4.",
      "metrica": "r2LacunaT1",
      "comparador": "<=",
      "valor": 0.05
    },
    {
      "id": "r5",
      "descricao": "Lacuna carrega ~nada, sub-faixa T2 (3.16*10^6..10^7): R^2 detrended de gap/ln em T2 <= 0.05, mesma definicao de r4. Segunda faixa disjunta (Artigo 3.3). (c)-robusto.",
      "metrica": "r2LacunaT2",
      "comparador": "<=",
      "valor": 0.05
    },
    {
      "id": "r6",
      "descricao": "Erro de contagem carrega a oscilacao, sub-faixa T1: R^2 detrended de E* em T1 >= 0.75. Mesma definicao de detrend local de r4 (O e E* detrended em {1,1/ln,1/ln^2} dentro de T1). ENDURECIDO em relacao a P-003 (que usava R^2 CRU com piso 0.5): a definicao detrended isola a flutuacao, onde N-002 [D2] mede 0.982-0.987 no patamar plano acima de 10^5; piso 0.75 e severo e deixa margem para degradacao out-of-fit na faixa fresca. Invariante a offset e computado dentro da sub-faixa => (c)-robusto. Junto com r4 e o par que sustenta empiricamente a refutacao de H4 sem depender de MAE preditivo.",
      "metrica": "r2CandidatoT1",
      "comparador": ">=",
      "valor": 0.75
    },
    {
      "id": "r7",
      "descricao": "Erro de contagem carrega a oscilacao, sub-faixa T2: R^2 detrended de E* em T2 >= 0.75, mesma definicao de r6. Segunda faixa disjunta (Artigo 3.3). A estabilidade T1~T2 (N-002: patamar plano 0.986->0.982->0.987) e a evidencia da 'taxa prevista pelo proprio modelo' (patamar constante) exigida pelo Artigo 3.3 para uma relacao de carregamento. (c)-robusto.",
      "metrica": "r2CandidatoT2",
      "comparador": ">=",
      "valor": 0.75
    },
    {
      "id": "r8",
      "descricao": "Escada de escalas (Artigo 3.3), faixa disjunta T1: MAE do candidato <= 0.8x MAE do nulo em T1. Vitoria preditiva na 1a das 2 faixas disjuntas. Herda a ressalva (c) de r1 (MAE cru confundido por extrapolacao de tendencia comum); mantido no piso 0.8 pela mesma razao de r1.",
      "metrica": "maeCandidatoT1",
      "comparador": "<=",
      "referencia": "maeNuloT1",
      "fator": 0.8
    },
    {
      "id": "r9",
      "descricao": "Escada de escalas (Artigo 3.3), faixa disjunta T2: MAE do candidato <= 0.8x MAE do nulo em T2. Vitoria na 2a faixa disjunta; r8 E r9 juntas satisfazem 'vale em >=2 faixas disjuntas'. Mesma ressalva (c).",
      "metrica": "maeCandidatoT2",
      "comparador": "<=",
      "referencia": "maeNuloT2",
      "fator": 0.8
    },
    {
      "id": "r10",
      "descricao": "Distribuicao nula Cramer (Artigo 3.2): percentil da vantagem preditiva real (1 - MAE_cand/MAE_nulo) na faixa de teste limpa >= 99, contra >=1000 replicas do gerador gerarSequenciaCramer, com li/E/E*/gap/restante/O RECALCULADOS coerentemente sobre cada replica pelo MESMO pipeline (fecha B2 de P-002). Nome de metrica PROPRIO (nao reaproveitar percentilContraNulos* de research:nulos, que mede o coeficiente c de 2a ordem - estatistica distinta). Este portao e PARCIALMENTE (c)-robusto: o vies de extrapolacao de tendencia e comum a real e replicas e cancela em parte no percentil.",
      "metrica": "percentilVantagemContraNulosCramer",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r11",
      "descricao": "Distribuicao nula Paridade (Artigo 3.2, 2o modelo distinto): mesmo percentil da vantagem preditiva real >= 99 contra >=1000 replicas de gerarSequenciaParidade, mesmo pipeline recalculado. r10 E r11 exigidas em conjunto (Artigo 3.2 pede >=2 nulos distintos). Fecha B2 igual a r10.",
      "metrica": "percentilVantagemContraNulosParidade",
      "comparador": ">=",
      "valor": 99
    },
    {
      "id": "r12",
      "descricao": "Guarda numerica (Artigo 4.1): rmsOscilacaoTeste >= sinalMinimoPromovivel (=1000x o erro de float) medido por research:oraculo na PROPRIA faixa 10^6..10^7 (nao reaproveitar a execucao de 10^6). maxErroRelFloat e sinalMinimoPromovivel conferidos como saidas do objeto 'metricas' de pesquisa-oraculo-exato.js (linhas 125-131). O alarme do Artigo 4.2 (divergencia float vs Kahan, maxDivergenciaFloatKahan) NAO e regra mecanica de proposito - a constituicao manda 'pausar ate diagnostico' (juizo nao-escalar), lido do relatorio do oraculo.",
      "metrica": "rmsOscilacaoTeste",
      "comparador": ">=",
      "referencia": "sinalMinimoPromovivel",
      "fator": 1
    },
    {
      "id": "r13",
      "descricao": "Falsificador barato de sinal (adicionado pelo revisor): bCandidatoCalibrado < 0. Predicao arriscada e verificavel da literatura (L-004): como li>pi em toda a faixa (E<0) e o produto de Mertens fica abaixo de e^-gamma/ln x, o coeficiente de E* na calibracao deve ser NEGATIVO (N-002 [B]: correlacao detrended de E* com O = -0.32). Um b >= 0 sinaliza erro de implementacao ou mecanismo diferente do suposto e deve BLOQUEAR (b positivo contra alvo 0 da falha relativa >>0.25 => REFUTADO, pela escala 1e-15 do motor). Sinal so e reproduzivel com a convencao de li cravada acima. b e robustamente ~O(1) negativo, sem risco de flip por ruido.",
      "metrica": "bCandidatoCalibrado",
      "comparador": "<",
      "valor": 0
    }
  ]
}
```

## Parecer do revisor adversarial

Revisao em contexto limpo (Artigo 1.2, mandato de maxima severidade). Antes de
julgar li: a proposta P-004; o bloco r1-r12 e o parecer preservados em P-003; a
nota N-002; a constituicao inteira; e os scripts que a confirmacao tocaria:
`pesquisa-veredito.js` (semantica de comparadores/referencia/fator e margem 0.25
do Artigo 2.4), `pesquisa-oraculo-exato.js` (nomes `maxErroRelFloat` /
`sinalMinimoPromovivel` no objeto `metricas`, linhas 125-131), `pesquisa-gerar-
nulos.js` (geradores `gerarSequenciaCramer` / `gerarSequenciaParidade`) e o
scratch `lab/scratch/B002-preditores.js` (para conferir a computabilidade de
`E`, `E*`, `gap/ln`, `Acount`, `li`, R^2 e OLS - ponto (e)). As afirmacoes
tecnicas saem dessa leitura, nao da descricao da proposta.

### Veredito: APROVACAO (aceitar)

O unico defeito bloqueante de P-003 (D-1: contraste candidato/nulo nao aninhado)
esta FECHADO pelo aninhamento. Nao encontrei defeito de DESENHO remanescente que
exija respecificacao pelo diretor (Artigo 1.1/1.3) e que criterios nao resolvam.
Os riscos que sobram ou sao contingencias empiricas legitimas que o desenho
expoe honestamente (nao defeitos), ou lacunas de especificacao que ENDURECI nos
criterios em vez de devolver. Passo pelos pontos pedidos e pelos que encontrei
por conta propria.

### (a) O aninhamento fecha D-1? SIM.

D-1 era estrutural: o candidato `a + b*E*` era cego a tendencia, e `E*` e `O(1)`
sem tendencia em `p`, entao o candidato NAO conseguia representar a tendencia
lisa que domina `O`; a regra do Artigo 3.1 ou reprovava por artefato ou aprovava
por identidade - em TODOS os regimes, um beco sem saida estrutural. Com o
aninhamento (`candidato = {1,1/ln,1/ln^2} + b*E*`, `nulo = {1,1/ln,1/ln^2}`), os
dois modelos diferem SO por `b*E*`; a via de identidade fecha (o nulo agora
tambem modela a tendencia, entao o candidato so pode vencer explicando flutuacao
alem da tendencia) e `razaoCandidatoNuloTeste` passa a medir o valor incremental
de `E*` - a pergunta cientifica exata. Existe agora um regime de conteudo
genuino (vies << flutuacao), que P-003 nao tinha. Nao sobra via estrutural pela
qual o Artigo 3.1 seja confundido por tendencia de forma garantida; o que sobra
e a contingencia empirica (c), tratada abaixo. D-1 nao reaparece por outra porta.

### (c) O risco residual de extrapolacao basta para devolver? NAO - e contingencia, nao defeito.

O proprio diretor levantou: candidato e nulo aninhados herdam o MESMO vies de
extrapolacao da tendencia; se ele dominar a flutuacao na faixa de teste,
`MAE_cand ~ MAE_nulo ~ |vies|` e `razaoCandidatoNuloTeste -> 1`, reprovando r1
por artefato. Julguei isto com severidade e concluo que NAO e motivo de
devolucao, por quatro razoes:

1. **E falha CONSERVADORA, nao falsa confirmacao.** O modo de falha produz
   REFUTADO/INCONCLUSIVO (recusa confirmar), nunca um CONFIRMADO falso. A
   assimetria da constituicao (Artigo 2.4, revisao adversarial) e desenhada para
   barrar descoberta falsa, aceitando que efeitos reais possam nao vencer a barra.
   Um desenho que se recusa a confirmar quando o sinal limpo nao se separa da
   extrapolacao de tendencia esta sendo apropriadamente conservador.
2. **Nao e estrutural.** Ao contrario de D-1, existe um regime (vies <<
   flutuacao) em que r1 entrega conteudo genuino; se esse regime vale em
   10^6..10^7 e questao empirica que o experimento responde. Isso e um
   experimento legitimo, nao um beco sem saida de desenho.
3. **Criterios nao consertam, mas nao PRECISAM consertar - e a constituicao
   impede o conserto.** O Artigo 3.1 MANDA r1 (`<= 0.8`) e o motor de veredito e
   uma conjuncao dura com limiar duro de REFUTADO (Artigo 2.4). Eu nao posso
   remover r1 nem torna-lo condicional a um diagnostico (o motor nao tem logica
   condicional). Essa e uma limitacao do rigor mecanico da CONSTITUICAO, nao um
   defeito desta proposta; e ela erra para o lado conservador. Deixei r1 no piso
   0.8 exatamente por isso: endurecer so ampliaria o risco de falso-REFUTADO sem
   ganho contra falsa confirmacao.
4. **O nucleo cientifico e (c)-imune e nao passa por r1.** A refutacao empirica
   de H4 vive nos R^2 dentro de janela (r4-r7): computados DENTRO de cada
   sub-faixa, sem extrapolacao, e invariantes a deslocamento, sao imunes a (c). E
   r10/r11 (nulos por reamostragem) sao PARCIALMENTE (c)-robustos: o vies de
   extrapolacao e comum a real e replicas e cancela em parte no percentil. Ou
   seja, mesmo que r1/r8/r9 (MAE cru) tropecem em (c), o conjunto r4-r7 + r10/r11
   ainda carrega o veredito no que ele tem de mais robusto. O diagnostico
   `razaoViesRuidoNuloTeste` fica emitido para o registro humano: um REFUTADO de
   r1 co-ocorrendo com `razaoViesRuidoNuloTeste` alto e leitura de artefato, nao
   de refutacao de H4 - observacao para o diretor/usuario, sem forca de anular
   veredito (Artigo 2.3).

### (b) O ensaio de extrapolacao: legitimo como diagnostico, mas DEIXADO FORA do bloco mecanico.

Decisao (Artigo 1.2, e minha): as tres metricas `*Ensaio` DEVEM ser computadas e
emitidas, mas NAO viram portao de veredito. Tres razoes, a segunda e a mais forte:

1. **Restricao do proprio diretor:** a faixa do ensaio e contaminada e ele pede
   que nao seja tratada como evidencia de confirmacao. Uma regra mecanica sobre
   `razaoCandidatoNuloEnsaio` deixaria dado contaminado dirigir REFUTADO/
   INCONCLUSIVO - exatamente o que ele pediu para evitar.
2. **O ensaio SUB-estressa a extrapolacao, entao gatilha-lo daria FALSA
   garantia.** Conferindo os `ln`: o ensaio calibra 10^5..5*10^5 (ln 11.51->13.12)
   e testa ate 10^6 (ln 13.82), alcance de extrapolacao delta-ln ~0.70 (fator
   1.053). A confirmacao real calibra ate 10^6 (ln 13.82) e testa ate 10^7 (ln
   16.12), alcance delta-ln ~2.30 (fator 1.167). O ensaio extrapola ~1/3 da
   distancia da confirmacao real. Como o risco (c) CRESCE com a distancia de
   extrapolacao, um ensaio saudavel (`razao ~0.3`) e compativel com uma
   confirmacao real dominada por extrapolacao (`razao ~1`). A afirmacao da
   proposta de que "o ensaio e um proxy honesto do poder do desenho" e OTIMISTA
   para o risco (c) especificamente; como diagnostico geral de sanidade ele
   serve, como salvaguarda contra (c) ele nao serve.
3. **Nao protegeria mesmo se gatilhado.** No cenario-alvo de (c) - ensaio curto
   parece bom, extrapolacao real longa falha - r1 reprovaria na faixa limpa
   enquanto o gate do ensaio passaria; o veredito e o pior entre as regras, entao
   o gate do ensaio nao evita o REFUTADO. Ele so adicionaria modos de falha vindos
   de dado contaminado. Fica, portanto, como diagnostico humano - util se o script
   for estruturado para rodar o ensaio ANTES de tocar a faixa limpa (opcao de
   implementacao do diretor), inutil como regra pos-hoc.

### (d) A janela de calibracao vizinha e honesta? SIM.

Calibrar em 10^5..10^6 (excluindo `p<10^5`) e a decada imediatamente abaixo da
faixa de teste - desenho out-of-fit padrao, nao garimpo. A exclusao de `p<10^5`
tem base independente e ANTERIOR a esta proposta: N-002 [C]/[D2] documenta que a
janela (100,1e5] e o regime pre-assintotico onde `E*` e fraco (detrend 0.247) e
`O` varia ~1000x; o corte 10^5 vem da guarda de B-001 e do inicio do patamar
plano medido em N-002, nao de varredura de janelas atras da mais favoravel. Ha
uma unica janela principiada, nao um menu. Credito como honesto.

### (e) Falsificador de sinal legitimo? Metricas computaveis e suficientes? SIM aos dois - com uma correcao tecnica.

- **Sinal `bCandidatoCalibrado < 0`: falsificador barato e legitimo.** A predicao
  vem da literatura (li>pi => E<0; Mertens abaixo de e^-gamma/ln x) e de N-002 [B]
  (correlacao detrended E*~O = -0.32). Transformei-a em portao mecanico duro
  (r13): pela escala 1e-15 do motor, `b>=0` gera falha relativa >>0.25 => REFUTADO.
  `b` e robustamente ~O(1) negativo, sem risco de flip por ruido.
- **Computabilidade conferida no codigo, nao na proposta.** `B002-preditores.js`
  ja computa `E`, `E*`, `gap/ln`, `Acount`, `O`, `li=Ei(ln x)`, R^2 e OLS com os
  primitivos de `lib/pesquisa` (`gerarPrimosAteCrivo`, `gerarTabelaNumerica`,
  `EULER_GAMMA_EXP_NEG`); o oraculo emite `maxErroRelFloat`/`sinalMinimoPromovivel`
  (conferido); os dois geradores nulos existem. As metricas novas
  (`bCandidatoCalibrado`, `viesNuloTeste`, `desvioPadraoResiduoNuloTeste`,
  `razaoViesRuidoNuloTeste`, familia `*Ensaio`) sao quantidades derivadas triviais
  de ajustes ja feitos - computaveis. Toda metrica referida pelas 13 regras existe
  na tabela da proposta; nenhuma regra pede metrica que nenhum script emitiria.
  Ressalva de implementacao (nao bloqueante): o script permanente
  `scripts/pesquisa-confirmar-preditor.js` AINDA NAO EXISTE; as 13 regras sao
  pre-registro que esse script futuro deve honrar, incluindo as DEFINICOES
  cravadas de R^2 (r4-r7 detrended dentro de sub-faixa) e a convencao de `li`.
- **Correcao tecnica encontrada (defeito menor T-1, nao bloqueante):** a proposta
  (e N-002) afirmam que a escolha de offset de `li` (`li` vs `Li = li - li(2)`) e
  "absorvida por a0 / irrelevante por invariancia de Pearson/R^2". Isso e FALSO
  para `E*`: como `E* = E*ln/sqrt(p)`, um offset constante `c0` em `E` vira
  `c0*ln/sqrt(p)` em `E*`, que NAO pertence a `span{1,1/ln,1/ln^2}` e nao e
  absorvido por `a0`; e so verdadeiro para `E` cru e para `gap`. Efeito numerico
  <1% (em 10^6, `c0*ln/sqrt(p) ~ 0.014` contra `E* ~ -1.8`), inofensivo para os
  pisos de R^2, mas resolvi-o CRAVANDO a convencao `li = Ei(ln x)` sem offset nos
  criterios, identica para real e nulas, para tornar `bCandidatoCalibrado` e seu
  sinal (r13) reproduziveis. Fixado por criterio, nao devolvido.

### Outros achados (busca ativa, alem de a-e)

- **r2 e redundante com r1 sob aninhamento e co-vulneravel a (c).** Como o rival
  gap/ln colapsa ao nulo (`b_lacuna->0`, pois gap carrega ~0), `MAE_lacuna ~
  MAE_nulo` e `razaoCandidatoLacunaTeste ~ razaoCandidatoNuloTeste`. Mantive r2
  (severo, 0.7) mas registrei na sua descricao que NAO e salvaguarda independente
  contra (c); a robustez a (c) esta em r4-r7. Nao e defeito de desenho - e
  esclarecimento de que carga cada regra realmente puxa.
- **Definicao de R^2 estava ambigua (raw vs detrended).** P-003 usava R^2 cru
  (piso 0.5, esperado ~0.68). Cravei r4-r7 como R^2 DETRENDED dentro da sub-faixa
  (o discriminante mais nitido - E* 0.98 vs gap 0.003 em N-002 [D2] - e (c)-imune)
  e ELEVEI o piso do candidato de 0.5 para 0.75. Endurecimento, nao devolucao.
- **Artigo 3.2 sem `research:nulos`:** a proposta reusa os GERADORES mas
  recalcula a estatistica propria, com nomes proprios
  (`percentilVantagemContraNulos*`). Fiel a substancia do Artigo 3.2 (>=2 nulos
  distintos, real alem do p99) e fecha B2. Correto, mantido.
- **Enquadramento do Artigo 5 (redescoberta / validacao numerica da literatura):**
  honesto, sem pedido de promocao a descoberta, com a limitacao de L-004 (Diamond
  & Pintz por abstract) registrada. Nada a endurecer.

### Severidade consolidada

- Bloqueante: NENHUM. D-1 fechado pelo aninhamento; sem defeito de desenho novo.
- Contingencia empirica legitima, exposta e diagnosticada, nao devolvivel: (c),
  com falha conservadora e nucleo cientifico (c)-imune em r4-r7/r10/r11.
- Defeito menor corrigido por criterio (nao devolvido): T-1 (offset de `li` nao
  absorvido em `E*`) - convencao cravada.
- Bem resolvido: (a) aninhamento, (b) ensaio (mantido como diagnostico fora do
  motor), (d) janela de calibracao, (e) falsificador e computabilidade,
  reconstrucao das nulas (B2), Artigo 5.

### Decisao

**APROVACAO.** O bloco de 13 regras acima entra em vigor como pre-registro
operativo. Endurecimentos sobre P-003: R^2 de r4-r7 cravado como detrended dentro
de sub-faixa, piso do candidato elevado 0.5->0.75, convencao de `li` cravada,
falsificador de sinal r13 adicionado. O ensaio fica de fora do motor por decisao
fundamentada (ponto (b)). Nota de processo (sem forca de decisao, Artigo 1.3): a
consequencia da aprovacao - aceitar e executar - e materia do diretor; meu
mandato e severidade, e a severidade aqui se exerce contra falsa confirmacao
(pisos de R^2, r10/r11 a p99, r13), nao em inflar o risco de falso-REFUTADO que
(c) ja carrega.

## Veredito

**REFUTADO** — emitido em 2026-07-26 por `npm run research:veredito` (Artigo
2.2). **Inapelavel** (Artigo 2.3); nada abaixo reinterpreta ou atenua o
resultado.

- Metricas: `pesquisa/dados/confirmacao-P004-2026-07-26T01-10-37-041Z.json`
- Veredito: `pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.md`
  (e `.json`)

Placar: **10 de 13 regras passaram**; falharam r8, r10 e r11.

| regra | limite | observado | resultado |
| --- | ---: | ---: | --- |
| r10 `percentilVantagemContraNulosCramer` | >= 99 | **65.3** | falhou (falha rel. ~34%) |
| r11 `percentilVantagemContraNulosParidade` | >= 99 | **45.9** | falhou (falha rel. ~54%) |
| r8 `maeCandidatoT1` | <= 6.244e-6 | 6.526e-6 | falhou (falha rel. ~4.5%) |

As falhas de r10/r11 estao muito acima da margem de 0.25 do Artigo 2.4, logo o
veredito e REFUTADO (nao INCONCLUSIVO).

### Leitura registrada (observacao, sem forca de anular o veredito — Artigo 2.3)

O que r10/r11 dizem: a vantagem preditiva do candidato sobre o nulo
(`vantagemPreditivaReal = 0.381`) e **tipica do que sequencias pseudo-primas
aleatorias de mesma densidade produzem** — percentil 65.3 contra as replicas de
Cramer e **45.9 contra as de paridade, isto e, ABAIXO DA MEDIANA**. Com 1000
replicas por modelo (seed 20260726), o efeito nao e especifico dos primos.

Isso e exatamente o **risco #1 que o diretor levantara contra a propria
proposta** (a relacao `O ~ E*` ser uma quase-identidade analitica) e que o
revisor julgara dissolvido pelo aninhamento. O aninhamento corrigiu o
confundimento por tendencia (D-1), mas **nao dissolveu a identidade**: ela opera
dentro de cada replica nula tambem, porque decorre da algebra de
`ln prod(1-1/q) = -sum 1/q - ...` combinada com somacao parcial ligando
`sum 1/q` a funcao de contagem — valida para qualquer sequencia, real ou
sintetica. A distribuicao nula do Artigo 3.2 capturou o que diretor E revisor
deixaram passar. E o mecanismo constitucional funcionando como projetado.

Sobre r8 (falha marginal, 4.5%): `razaoViesRuidoNuloTeste = 2.011` confirma que
o risco (c) de extrapolacao **se materializou** — o vies de extrapolacao da
tendencia e ~2x o ruido residual na faixa de teste. O revisor deixou consignado
que uma falha de MAE co-ocorrendo com esse diagnostico alto se le como artefato.
Isso explica r8, mas **nao** explica r10/r11, que o proprio revisor classificou
como (c)-robustas (o vies cancela entre real e replicas). Ou seja: a refutacao
NAO e artefato de extrapolacao.

O que NAO foi refutado, e tambem nao foi promovido: as regras de R^2 passaram
folgado na faixa limpa e fora da amostra — `r2CandidatoT1/T2 = 0.965/0.967`
contra `r2LacunaT1/T2 = 0.00044/0.00015`. A separacao empirica entre erro de
contagem e lacunas e real e reproduziu-se fora da amostra. Mas o pre-registro e
uma conjuncao: **a proposta como um todo esta REFUTADA**, e recortar as regras
que passaram para declarar vitoria parcial seria reinterpretar o veredito, o que
o Artigo 2.3 proibe. Fica como observacao para direcao futura, nada mais.

Guarda numerica (Artigo 4): cumprida com folga — `maxErroRelFloat = 2.77e-14`,
`sinalMinimoPromovivel = 9.66e-13`, `rmsOscilacaoTeste = 1.85e-5` (r12 passou
por ~7 ordens de grandeza). A refutacao nao tem nada a ver com ruido numerico.
