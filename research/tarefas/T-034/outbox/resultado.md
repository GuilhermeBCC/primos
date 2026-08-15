---
id: T-034-resultado
tipo_documento: investigacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: diretor
tarefa_id: T-034
ator: agente-1
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# T-034 — objeto e critério de encerramento dos 16 labs alvo

Papel: `diretor`. Ator: `agente-1`. Fonte única: o bundle congelado de `T-034`. Não li o
repositório fora dele e não escrevi em `obsidian/`.

---

## 1. Contagem final, contra o critério de morte pré-registrado

O critério de morte de `T-034`: *a tarefa falha por critério próprio se **9 ou mais** dos 16
labs alvo não sustentarem UMA quantidade ou pergunta e forem propostos para encerramento.*

| resultado | labs | quais |
|---|---:|---|
| objeto **formulado** + critério de encerramento escrito | **14** | crivagem-kummer-altas-dimensoes, crivo-tensorial-bridge, curvas-elipticas-schoof, generalizacao-espectral-algebrica, generalizacao-ruido-central, inevitabilidade-estrutural-primos-ramsey, mertens-oscilacao-segunda-ordem, p007-lei-parabolica-r3, unificacao-fine-structure-alpha, caminho-b, ecdlp-orbit-investigation, ramsey-isomorfismo-5v, ramsey-paley-clique, relacao-primo-quadrado-avancado |
| **sem objeto**, proposto para encerramento | **2** | langlands-geometric-bridge, survey-3-faces-crt |

**2 de 16 < 9 de 16 — a tarefa NÃO falha pelo próprio critério.** A leitura que isso
sustenta, e só ela: a migração trouxe entidades com conteúdo que as sustenta; a ausência de
objeto era falta de diretor, não falta de material.

Além dos 2 sem objeto, **3 labs receberam objeto e são propostos para encerramento porque o
critério que formulei já está satisfeito pelo próprio legado**: `caminho-b` (refutada),
`ecdlp-orbit-investigation` (refutada), `relacao-primo-quadrado-avancado` (resolvida). Isso
não conta no critério de morte — o critério conta labs *sem objeto*, e estes têm.

Total de propostas em `outbox/propostas.md`: **10** (5 de encerramento, 5 de oportunidade).
Nenhuma proposta de tarefa: o bundle diz "Nada mais" além de objeto e encerramento.

---

## 2. As duas decisões de escopo que a montagem deixou em aberto, e como decidi

### 2.1 Os 5 labs `suspensa` — decidi **incluí-los**

O papel `diretor` §1 abre com "você é chamado quando um lab está **aberto** e não tem tarefa
viva", e 5 dos 16 alvos estão `suspensa` (`caminho-b`, `ecdlp-orbit-investigation`,
`ramsey-isomorfismo-5v`, `ramsey-paley-clique`, `relacao-primo-quadrado-avancado`).

Decidi tratar essa frase como **a condição que descreve quando o diretor é convocado**, não
como a lista de labs em que ele pode escrever. Três razões, e a terceira é decisiva:

1. a autoridade desta rodada vem da **ordem**, e a ordem diz `papel: diretor`, `tarefa:
   T-034`, cujo escopo declarado são os 16;
2. formular objeto e critério não reabre nada nem despacha experimento — **não mexi em
   `estado_lab` de lab nenhum**, e os cinco continuam `suspensa`;
3. **o critério de morte é denominado sobre 16.** Estreitar o escopo para 11 mudaria em
   silêncio o denominador de um critério pré-registrado, que é precisamente o movimento que
   o pré-registro existe para impedir. Nenhuma leitura em que eu ganho ao encolher o
   denominador é leitura honesta.

Limite do que isso afirma: é uma decisão de escopo, não uma medição. Quem discordar tem
argumento legítimo em §1 do papel, e a reversão é barata (os cinco `lab.md` são
identificáveis por `estado_lab: suspensa`).

### 2.2 O conflito de `mertens` — **resolvido, e o legado ganhou**

A montagem registrou sem resolver: o `README.md` de
`obsidian/labs/mertens_oscilacao_segunda_ordem/` declara um campo `Objeto:`, e o comentário
de migração em `research/labs/mertens-oscilacao-segunda-ordem/lab.md` afirmava que o legado
não declara objeto.

Li o README congelado. **Ele declara**, literalmente:

> `**Objeto:** a sequência total_inf(p) do projeto, seu complemento restante(p) = 1 -
> total_inf(p) = ∏_{q≤p}(1 - 1/q), e a estrutura do resíduo depois de removida a escala
> principal de Mertens.`

O comentário de migração está **errado**, e o diagnóstico é preciso: o heurístico procurou
uma **seção** `## Objeto do lab` (que é a forma usada por `informacao-crivo-gaps`, o lab que
a migração conseguiu transcrever) e não reconheceu um **campo** `**Objeto:**` no corpo do
README. Falso negativo por forma, não por ausência.

O que fiz: transcrevi o campo do README e o afiei em UMA pergunta com critério de morte,
usando `LOG_PESQUISA.md` para saber o que já morreu. O que **não** fiz: não conferi se o
mesmo heurístico produziu falso negativo em outras famílias de entidade migradas — isso está
fora do bundle e foi registrado como proposta de oportunidade (tipo `defeito`).

---

## 3. O que foi formulado, por lab, com a fonte congelada

Formato: **objeto** (a quantidade ou pergunta) — fonte no bundle. O critério de encerramento
de cada um está escrito no respectivo `research/labs/<slug>/lab.md` e não é repetido aqui.

### Abertos (11)

| lab | objeto formulado | fonte congelada |
|---|---|---|
| `crivagem-kummer-altas-dimensoes` | densidade `D_{K-free}^{(D)}(N)` de multinomiais K-free no simplexo `Δ_N^D`: existe `β(D,K)` em forma fechada? | README, `01_topologia_p_adica_kummer.md`, LOG_PESQUISA |
| `crivo-tensorial-bridge` | `v̂(k,x) = V_Λ(x;q)/x` é `O(1)` ou cresce como `ln q`? (decide o que sobra da CUN e da ponte `C-111`) | LOG_PESQUISA §"O que ficou SABIDO em 02-03/ago", README |
| `curvas-elipticas-schoof` | excesso de ressonância `ρ(q,d)`: vale `ρ>1 ⟺ (d/q)=+1` e depende só de `d`? | RESUMO (B5/B6), RESULTADOS (Teste 4), SINTESE_E_PROXIMOS_PASSOS |
| `generalizacao-espectral-algebrica` | `C_spec^{Z[i]}` é o produto de Euler sobre primos de Gauss com `w_{N(π)}`? | `01_hipotese_espectral_aneis.md`, LOG_PESQUISA |
| `generalizacao-ruido-central` | forma fechada de `C_k` para `M_k(n)=(kn)!/(n!)^k`, dado `C_2` exato e a lei linear retratada | `01_modelo_ruido_k_central.md`, LOG_PESQUISA |
| `inevitabilidade-estrutural-primos-ramsey` | déficit `δ_k(n) = N_k(TCG_n)/⟨N_k(nulo)⟩`: sobra resíduo aritmético depois de casar viabilidade, `nUniversais`, densidade e `cvGraus`? | LOG_HISTORICO (estados de 29/jul a 02/ago), README |
| `langlands-geometric-bridge` | **não formulado** — ver §4 | README (reescopo de 26/jul), LOG_PESQUISA, gaitsgory_conexao, impacto_gaitsgory_completo |
| `mertens-oscilacao-segunda-ordem` | `O(p) = restante(p)·ln p − e^{−γ}`: existe estatística com poder discriminante por construção contra nulas de mesma densidade? | README (campo `Objeto:`), LOG_PESQUISA |
| `p007-lei-parabolica-r3` | forma fechada de `C_∞(θ)` do binomial geral que reproduza a âncora exata e passe em `r>1` | README (P-007 absorvida), LOG_PESQUISA |
| `survey-3-faces-crt` | **não formulado** — ver §4 | README, RESUMO |
| `unificacao-fine-structure-alpha` | assinatura espectral: os picos da FFT de `E(e^u)e^{−u/2}` em `γ_n/2` sobrevivem a `N=10^7`, seeds e detrend, ou são artefato? | README (proposta `P-014`) |

### Suspensos (5) — objeto formulado, `estado_lab` intocado

| lab | objeto formulado | fonte congelada |
|---|---|---|
| `caminho-b` | o viés de `f(X,Y) mod W` nas órbitas de secp256k1 depende de `k`? (legado responde: não) | README, `RESULTADOS_CAMINHO_B.md` |
| `ecdlp-orbit-investigation` | `S(M)=Σ c_k` admite `O(polylog M)`, como o produto já admite? | README, `status_2026_05_22.md`, `exp19_alternative_paths_report.md` |
| `ramsey-isomorfismo-5v` | raio de completude de `Local(e)`/FWL: existe `(M,T)` completo para todo `N`? | README, `validacao_e_proximos_passos.md` |
| `ramsey-paley-clique` | `ω(P_p)`: as duas condições que sustentam o `O(p^{1,88})` valem além de `p ≤ 1201`? | RESUMO |
| `relacao-primo-quadrado-avancado` | fronteira de carries mod `p²` / bipartição de Chebyshev e densidade squarefree | `00_Hub_Pesquisa.md`, `05_Roadmap_Completo_Pesquisa.md`, PROXIMOS_PASSOS |

Além do objeto e do critério, preenchi o **escopo negativo** dos 14 e acrescentei **27 linhas
de técnicas descartadas** (append-only), cada uma com o que falhou e onde está a evidência.
Elas são o que impede o próximo diretor de gastar ciclo em rota já morta — por exemplo, o
ajuste `R(k)=L−c/k^d` do `crivo-tensorial-bridge` (leave-one-out atravessa o limiar 1,0), a
extrapolação ancorada do `p007` (critério `<0,5%` falhou com erro 0,9–2,7%), e o `E*` do
`mertens` (`R²=0,965` fora da amostra e mesmo assim refutado pelas nulas).

---

## 4. Os dois labs que NÃO receberam objeto, e o que procurei em cada um

O critério de morte manda: se o legado não sustentar UMA quantidade ou pergunta, o lab **não
recebe objeto inventado** — é proposto para encerramento, escrevendo o que foi procurado.

### `langlands-geometric-bridge`

Procurei em `README.md`, `LOG_PESQUISA.md`, `gaitsgory_conexao.md` e
`impacto_gaitsgory_completo.md`. O que achei: em 2026-07-26 o próprio README **moveu o objeto
para fora** — `W_3(p)`, com H-001…H-007, 23 validações e a teoria Siegel/Hecke, foi para
`sato_tate_vertical_cliques`, "porque `W_3` é o resíduo de `c_6(P_p)` e pertence àquele lab".
Das cinco frentes restantes, quatro pertencem a vizinhos nomeados (B e D a
`LAB-CURVAS-ELIPTICAS-SCHOOF`; C à bacia `K`, que não tem dono; E a
`LAB-ECDLP-ORBIT-INVESTIGATION`) e a quinta saiu. Sobram a Rosetta Stone, que é **mapa** e
não quantidade, e o gate anti-tautologia, que é **processo** e que o próprio log declara
transferível a todos os labs.

Formular objeto aqui seria escolher arbitrariamente a frente de um vizinho — exatamente o
erro que `diretor` §5 nomeia como o mais caro.

### `survey-3-faces-crt`

Procurei em `README.md` e `RESUMO.md`. O legado é explícito contra si mesmo: "É um documento
de síntese/referência sobre resultados obtidos em outros labs, **não uma frente de pesquisa
nova em si**", e a checklist de próximos passos está 4/4 concluída e consolidada em LaTeX. As
três faces pertencem a outros labs. As pontes A→B e B→C são conteúdo próprio, mas o texto as
rotula "Equação de Transição (**Esboço**)" — esboço não tem critério de morte.

**Discordância registrada, e não resolvida por mim:** o critério de morte pré-registra o
desfecho `abandonada` para estes dois. Para `survey-3-faces-crt` o que se **mede** é uma
entrega cumprida, e `resolvida` é o rótulo honesto; para `langlands-geometric-bridge`,
`absorvida` descreve melhor (o objeto migrou, não morreu). Propus o encerramento dos dois e
deixei os dois rótulos escritos lado a lado, porque `resolvida` e `abandonada` contam a mesma
coisa no índice e significam coisas opostas para quem for reabrir. Quem encerra decide.

---

## 5. O que eu NÃO medi — e o limite do que isto afirma

1. **Não verifiquei nenhuma afirmação científica do legado.** Todo número citado nos objetos,
   nos critérios e nas técnicas descartadas é **transcrição do legado congelado**, com a
   fonte nomeada. Não recomputei um único deles. Um objeto bem formulado sobre um número
   errado continua sendo um objeto bem formulado — e o número continua errado.
2. **Não promovi, classifiquei nem conclui nada.** Nenhum claim mudou de estado. `C-094`
   segue amarelo, `C-111` segue condicional, `R-04`/`R-11`/`R-13` seguem retratados.
3. **Não alterei os dois labs de referência** (`LAB-INFORMACAO-CRIVO-GAPS`,
   `LAB-SATO-TATE-VERTICAL-CLIQUES`) nem `estado_lab` de nenhum lab.
4. **Não criei tarefa, oportunidade nem lab.** Tudo que proponho está em
   `outbox/propostas.md`, sem decisão.
5. **Não usei `--dados`** (seção "Dados a conferir") em lab nenhum: o `atualizar` de
   `labs.js` usa `\Z` numa regex JavaScript, onde `\Z` não é âncora de fim de texto mas o
   literal `Z` — a última seção do arquivo é justamente "Dados a conferir", e a substituição
   dela não é confiável. Não é defeito que a minha ordem autorize consertar; fica dito aqui
   em vez de virar um erro silencioso.
6. **Nenhuma lacuna de contexto.** Não precisei de nenhum arquivo da tabela de exclusões do
   manifesto: os 43 documentos declarativos incluídos bastaram para os 16. Isso é medição
   sobre a montagem, e ela acertou a seleção.
7. **`research:preflight` PASSOU limpo**: 1.582 documentos, 1.582 IDs, **0 avisos**. Na
   primeira execução acusou 14 avisos de "mudou fora do protocolo", todos das minhas 14
   escritas em `lab.md`; registrei a entrada faltante em cada `lab.log.md` com o motivo real
   (papel `diretor`, origem `T-034`, tipo `extensao`) em vez de ajustar digest. Nenhuma
   falha alheia a consertar ou a reportar.
8. **A formulação é falseável pelo uso, não por mim.** Se as tarefas que nascerem destes
   objetos morrerem sempre pelo próprio critério, os objetos estavam bons e as rotas não
   existiam. Se morrerem por má formulação, o defeito é meu.

---

## 6. Conflitos registrados e **não** resolvidos

1. **Sobreposição `generalizacao-ruido-central` × `p007-lei-parabolica-r3`.** A conjectura
   `P-007` foi absorvida pelo segundo, que se declara "sede única da linha", e o primeiro tem
   a mesma quantidade `C_k`. Separei por escopo negativo com dependência declarada; a
   separação é decisão minha e pode estar errada. Proposta 1.
2. **Sobreposição `ramsey-paley-clique` × `sato-tate-vertical-cliques`.** Mesmo grafo `P_p`,
   quantidades ligadas por definição (`ω = maior k com c_k > 0`). Escrevi a fronteira só do
   lado que me era permitido tocar. Proposta 2.
3. **A bacia de complexidade `K ≈ 0,43π²` não tem lab dono.** Citada por dois labs que
   proponho encerrar. Proposta 3.
4. **Falso negativo do heurístico de migração** (o caso `mertens`), possivelmente presente em
   outras famílias de entidade. Proposta 4.
5. **Desfecho dos dois labs sem objeto**: `abandonada` pré-registrado × `resolvida` /
   `absorvida` medidos. Propostas 5 e 6.
6. **Barreira 7 do `ecdlp-orbit-investigation`** está declarada "estrutural", não demonstrada
   como teorema — o desfecho `refutada` depende de quem encerra aceitar isso. Proposta 8.
7. **Defeito no canal de propostas**: em `propor.js`, o campo `- tipo:` de uma oportunidade
   sobrescreve o tipo do bloco; um bloco `### oportunidade:` com `- tipo: tarefa` criaria
   tarefa na fila. Achado ao usar o canal, inofensivo nesta rodada. Proposta 10.
