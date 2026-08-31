---
id: STV-B-001
tipo_documento: operacao.briefing
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/pesquisa/lab/briefings/B-001-normalizacao-v2-precedente-c075.md`
> - **digest da origem:** `5818e6fc6f1a874b…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# B-001. Normalizacao v2 de S_512 -> c_3(Gamma) -> K_5, a luz do precedente C-075

Emitido em: 2026-07-27
Executor: Sonnet
Entregavel: nota N-001 em `pesquisa/lab/notas/`

## Consulta ao portao do brain (obrigatoria — AGENTS.md §1, protocolo.md)

Consultados nesta ordem: `obsidian/brain/.research/STATE.md`,
`obsidian/brain/.research/RETRACTIONS.md` (R-01..R-13 — nenhuma toca
`c_5`/`S_512`/`K_5`/`Paley`), `obsidian/brain/REGISTRY.md` (grep por `Paley`,
`clique`, `c3.*gamma`, `K_5`, `S_512`).

**Achado — claim CONFIRMADO, NAO re-pesquisar (AGENTS.md §1):** `REGISTRY.md`
claim **C-075**, fronteira **F-09** (`Algebra Aritmetica de Cliques em Grafos
de Paley`, artefatos em `labs_archive/ramsey_paley_clique/`), confirmado ✅ em
**24/mai/2026**:

```
c_5(P_p) = p(p-1)/40 * c_3(Gamma)
3072 * c_3(Gamma) = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15*T5
T5 = sum_x chi(x)*a_x^2 + (p-3),  a_x = traco de Frobenius de E_x: Y^2=z(z-1)(z-x)
```

Verificado por `c5_final_verify.js` (`labs_archive/ramsey_paley_clique/src/`),
**147/147 primos, p<=1997, concordancia inteira exata**.

Substituindo `c_3(Gamma)=S_512/3072` na formula de C-075:
`c_5 = p(p-1)*S_512/122880` — **identico** a `K_5(P_p)` deste lab
(`teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`,
`teorias/auditoria_promocao_s512_c3_k5_v1.md`). Mesmas constantes (3072, 40,
122880, -3579, 866, -54, 12, 19, 15), mesma construcao (T5, u, traco de
Frobenius da curva de Legendre E_x). A busca de precedencia deste lab
(`referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md`,
`referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`) verificou apenas
literatura **externa** (Katre-Rajwade, Dickson, Carlitz) — nunca o REGISTRY
interno do proprio projeto.

**Consequencia obrigatoria:** este briefing NAO pode pedir "promover a R3
local como resultado inedito" (era o enquadramento do item 1 da fila,
`S1-228`). Por Artigo 5.3 da constituicao, o unico enquadramento permitido e
**"validacao numerica de C-075"**.

## Tarefa (redirecionada do item 1 da fila do scheduler, `S1-228`)

Nao ha pergunta aberta de pesquisa nova aqui — e uma tarefa de verificacao e
correcao documental, com um componente de checagem numerica barata.

1. **Verificacao formal da identidade algebrica.** Reescrever lado a lado a
   formula de C-075 (acima) e a formula deste lab
   (`S_512 = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15*T5`, `c_3(Gamma) =
   S_512/3072`, `K_5(P_p) = p(p-1)*S_512/122880`), termo a termo, e declarar
   explicitamente se sao a mesma expressao (esperado: sim, sao identicas apos
   a substituicao `c_3(Gamma)=S_512/3072`). Se encontrar QUALQUER diferenca de
   sinal, constante ou termo, PARAR e reportar — nao presumir a equivalencia
   sem checar.

2. **Checagem numerica cruzada (leitura/comparacao, nao experimento novo).**
   Ler `labs_archive/ramsey_paley_clique/src/c5_final_verify.js` e seus dados
   (`c5_data_2000.json`) e comparar contra os resultados ja existentes deste
   lab em `resultados/auditoria_normalizacao_global_s512_k5.txt` e
   `resultados/auditoria_incidencia_k5_fator_40.txt` no range de primos
   compartilhado. Confirmar que os valores batem (ambos ja passaram
   independentemente — o objetivo e documentar a concordancia, nao gerar dado
   novo). Se os datasets nao tiverem primos em comum suficientes para
   comparar diretamente, calcular `c_5` pela formula de C-075 para os primos
   ja tabelados neste lab e comparar com o `S_512`/`K_5` ja calculado aqui —
   isso PODE ser feito com um script descartavel em `pesquisa/lab/scratch/`
   que so avalia a formula fechada (nao precisa recontar cliques do zero).

3. **Redigir a nota `v2`** (pode virar `teorias/normalizacao_global_s512_c3_gamma_k5_v2.md`
   como proposta de conteudo, mas a EXPLORACAO entrega so a nota N-001;
   promover o `v2` para `teorias/` e decisao do diretor depois de ver a nota)
   com:
   - a comparacao formal da tarefa 1;
   - o resultado da checagem numerica da tarefa 2;
   - classificacao recomendada: NAO "R3 local inedito", mas sim **"validacao
     numerica de C-075 (REGISTRY, 24/mai) — a composicao S_512 -> c_3(Gamma)
     -> K_5(P_p) deste lab e a MESMA formula, com notacao propria"**;
   - recomendacao explicita de correcao de linguagem: quais frases do
     `README.md` e `LOG_PESQUISA.md` deste lab dizem "sem precedente direto
     localizado" para esta cadeia especifica e deveriam citar C-075 em vez
     disso (nao editar os arquivos — so listar as frases e a correcao
     sugerida; edicao e do diretor).

## Faixas de dados autorizadas

- Nenhum calculo novo de contagem de cliques ou traços de Frobenius em escala
  nova. Este briefing e sobre comparar formulas e dados JA existentes dos dois
  lados (este lab e `labs_archive/ramsey_paley_clique/`).
- Se for necessario avaliar a formula fechada em primos adicionais para a
  tarefa 2, usar apenas primos pequenos (p<=200) e registrar exatamente quais.
- **PROIBIDO** tocar `c_6`/`W_3`, `c_7`, ou qualquer arquivo do
  `exploratorio_c6/`. Fora de escopo deste briefing.
- **PROIBIDO** editar `README.md` ou `LOG_PESQUISA.md` deste lab (protegidos —
  AGENTS.md §11 e §45; a correcao de linguagem e sugerida na nota, aplicada
  pelo diretor depois).

## Orcamento da exploracao

- Scripts descartaveis SOMENTE em `pesquisa/lab/scratch/`.
- Tarefa e majoritariamente leitura/comparacao — custo baixo, sem necessidade
  de seeds/replicas (nao ha medicao de dependencia estatistica aqui, e
  verificacao de identidade formal + concordancia numerica exata).

## Formato da nota esperada

- Comparacao lado a lado das duas formulas (C-075 vs deste lab), termo a
  termo, com veredito explicito "identicas" ou "divergem em: ...".
- Resultado da checagem numerica cruzada (quantos primos comparados, erro
  maximo observado — esperado zero, dado que ambas as formulas ja foram
  validadas exatas independentemente).
- Classificacao recomendada citando C-075 (nunca "descoberta").
- Lista de frases no README/LOG deste lab que precisam de correcao de
  linguagem de originalidade, com a correcao sugerida.
- Recomendacao final: propor `STV-P-001` citando C-075 / manter como nota
  informativa sem proposta / outra acao.

## Cautelas obrigatorias

1. Nao declarar "formula original" ou "sem precedente" para esta cadeia em
   NENHUM lugar da nota — o precedente e C-075, ponto final (AGENTS.md §17).
2. Nao promover nada em `hipoteses.md`/`avancos.md` — isso e papel do diretor
   apos ver a nota.
3. Nao reabrir o gate de tautologia (§44) para esta cadeia — C-075 ja e R3
   confirmado no REGISTRY ha 2 meses; reabrir o gate aqui seria redundante.
   O gate continua valendo integralmente para `c_6`/`W_3`/`c_7`, que este
   briefing NAO toca.
4. Se a tarefa 1 encontrar QUALQUER divergencia entre as duas formulas
   (nao esperado, mas possivel), parar imediatamente, nao tentar "consertar"
   ou reconciliar sozinho, e reportar a divergencia exata na nota como
   resultado principal — isso mudaria a conclusao inteira.
