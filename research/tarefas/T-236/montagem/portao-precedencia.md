---
id: T-236.montagem.portao-precedencia
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico (cientifico-T236-s1), etapa 0
tarefa_id: T-236
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# Portão de precedência da montagem de T-236 (saída integral)

Motor: `node research/ferramentas/portao-precedencia.js buscar` (Node v26.7.0), na raiz do repositório,
em 2026-10-11, antes de congelar o bundle. Saída: stdout integral (JSON abaixo), sha256 `c012235592e92db1e13ef6424050083449bbe8cbb10115af9d584efe2c4f6442` (54707 bytes do stdout).

Comando, verbatim:

    node research/ferramentas/portao-precedencia.js buscar --termo Hagedorn --termo Hajdu --termo Costello --termo Ziller --termo "h(25)" --termo "j(P_25)" --em fontes-legadas/brain/REGISTRY.md --em fontes-legadas/brain/.research/RETRACTIONS.md --em fontes-legadas/brain/.research/STATE.md --em research/tarefas/T-226/outbox --em research/tarefas/T-225/outbox --controle "Jacobsthal::fontes-legadas/brain/REGISTRY.md" --controle "Ziller::research/tarefas/T-226/outbox/resultado.md" --max-hits 400

Leitura da montagem (não é conclusão): 20 arquivos varridos, 153 hits (Hajdu 24, Costello 23, Ziller 44,
h(25) 24, j(P_25) 19, Hagedorn 19); os dois controles reencontrados. Os hits estão em T-225/T-226 (que já leram
Ziller 2019 e registraram o vão de Hagedorn) e nenhum em REGISTRY/RETRACTIONS/STATE. Isto é "hits para estas
consultas nestas raízes", não prova de que o projeto nunca tratou h(25) em outro lugar; a tarefa não afirma novidade:
é leitura de literatura (OP-887) e herda o resultado de T-226 como contexto.

## Saída integral

```json
{
  "consultas": [
    {
      "original": "Hagedorn",
      "efetiva": "hagedorn",
      "casamento": "sem_comparador",
      "code_points": [
        "U+0048",
        "U+0061",
        "U+0067",
        "U+0065",
        "U+0064",
        "U+006F",
        "U+0072",
        "U+006E"
      ]
    },
    {
      "original": "Hajdu",
      "efetiva": "hajdu",
      "casamento": "sem_comparador",
      "code_points": [
        "U+0048",
        "U+0061",
        "U+006A",
        "U+0064",
        "U+0075"
      ]
    },
    {
      "original": "Costello",
      "efetiva": "costello",
      "casamento": "sem_comparador",
      "code_points": [
        "U+0043",
        "U+006F",
        "U+0073",
        "U+0074",
        "U+0065",
        "U+006C",
        "U+006C",
        "U+006F"
      ]
    },
    {
      "original": "Ziller",
      "efetiva": "ziller",
      "casamento": "sem_comparador",
      "code_points": [
        "U+005A",
        "U+0069",
        "U+006C",
        "U+006C",
        "U+0065",
        "U+0072"
      ]
    },
    {
      "original": "h(25)",
      "efetiva": "h 25",
      "casamento": "sem_comparador",
      "code_points": [
        "U+0068",
        "U+0028",
        "U+0032",
        "U+0035",
        "U+0029"
      ]
    },
    {
      "original": "j(P_25)",
      "efetiva": "j p 25",
      "casamento": "sem_comparador",
      "code_points": [
        "U+006A",
        "U+0028",
        "U+0050",
        "U+005F",
        "U+0032",
        "U+0035",
        "U+0029"
      ]
    }
  ],
  "raizes": [
    "fontes-legadas/brain/REGISTRY.md",
    "fontes-legadas/brain/.research/RETRACTIONS.md",
    "fontes-legadas/brain/.research/STATE.md",
    "research/tarefas/T-226/outbox",
    "research/tarefas/T-225/outbox"
  ],
  "arquivos_varridos": 20,
  "controles": [
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "passou": true
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "passou": true
    }
  ],
  "hits": [
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/codigo/tabela.js",
      "linha": 56,
      "trecho": "[\"021\", \"O1-f\", \"contradita\", \"021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]\", \"mesma afirmacao de O1-e com 'Analitico'; o item 'comparar com Jacobsthal exatos e Ford-Green-Konyagin' (l.53) e complementado pelas refs. de 021a (Hajdu-Saradha, Ziller, Costello-Watts, FGKMT l.107-131). Leitura rival A4: como cota superior, 021a confirma\"],"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-225/outbox/codigo/tabela.js",
      "linha": 56,
      "trecho": "[\"021\", \"O1-f\", \"contradita\", \"021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]\", \"mesma afirmacao de O1-e com 'Analitico'; o item 'comparar com Jacobsthal exatos e Ford-Green-Konyagin' (l.53) e complementado pelas refs. de 021a (Hajdu-Saradha, Ziller, Costello-Watts, FGKMT l.107-131). Leitura rival A4: como cota superior, 021a confirma\"],"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/codigo/tabela.js",
      "linha": 56,
      "trecho": "[\"021\", \"O1-f\", \"contradita\", \"021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]\", \"mesma afirmacao de O1-e com 'Analitico'; o item 'comparar com Jacobsthal exatos e Ford-Green-Konyagin' (l.53) e complementado pelas refs. de 021a (Hajdu-Saradha, Ziller, Costello-Watts, FGKMT l.107-131). Leitura rival A4: como cota superior, 021a confirma\"],"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/codigo/tabela.js",
      "linha": 58,
      "trecho": "[\"021\", \"O1-d\", \"complementada\", \"021a.excerto.txt:107-123 [LIDO - excerto §1]\", \"a literatura citada computa j(P_k) e h(k) (Hajdu-Saradha k<=23 e j(P24)=234; Ziller ate 43 fatores); o valor para k=25=pi(97) NAO esta no excerto. Pode virar perde-precedencia: ver proposta 1\"],"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/codigo/tabela.js",
      "linha": 58,
      "trecho": "[\"021\", \"O1-d\", \"complementada\", \"021a.excerto.txt:107-123 [LIDO - excerto §1]\", \"a literatura citada computa j(P_k) e h(k) (Hajdu-Saradha k<=23 e j(P24)=234; Ziller ate 43 fatores); o valor para k=25=pi(97) NAO esta no excerto. Pode virar perde-precedencia: ver proposta 1\"],"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/codigo/verifica-trechos.js",
      "linha": 37,
      "trecho": "[\"M021-e\", X + \"021a.excerto.txt\", \"Ziller computed the\"],"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 33,
      "trecho": "### tarefa: Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 33,
      "trecho": "### tarefa: Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 33,
      "trecho": "### tarefa: Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 35,
      "trecho": "- objetivo: obter, com corpo lido, os valores publicados de j(P_k) para k = pi(B) nas escalas medidas pelas bacias CRT (em especial k = 25, B = 97) e decidir se a hipotese aberta \"K_crit(97) = 257, falta prova de UNSAT\" e o ajuste K_crit ~ 0.43 pi(B)^2 ja estao resolvidos ou contraditos na literatura citada por openai/math 021 (refs. Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 35,
      "trecho": "- objetivo: obter, com corpo lido, os valores publicados de j(P_k) para k = pi(B) nas escalas medidas pelas bacias CRT (em especial k = 25, B = 97) e decidir se a hipotese aberta \"K_crit(97) = 257, falta prova de UNSAT\" e o ajuste K_crit ~ 0.43 pi(B)^2 ja estao resolvidos ou contraditos na literatura citada por openai/math 021 (refs. Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 35,
      "trecho": "- objetivo: obter, com corpo lido, os valores publicados de j(P_k) para k = pi(B) nas escalas medidas pelas bacias CRT (em especial k = 25, B = 97) e decidir se a hipotese aberta \"K_crit(97) = 257, falta prova de UNSAT\" e o ajuste K_crit ~ 0.43 pi(B)^2 ja estao resolvidos ou contraditos na literatura citada por openai/math 021 (refs. Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 36,
      "trecho": "- morte: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 36,
      "trecho": "- morte: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 64,
      "trecho": "- **criada** `T-226` — Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 64,
      "trecho": "- **criada** `T-226` — Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/propostas.md",
      "linha": 64,
      "trecho": "- **criada** `T-226` — Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/resultado.md",
      "linha": 110,
      "trecho": "| 021 | O1-d — Bacias CRT (frente C/G, sem objetivo) | `021a:109-121`: Hajdu–Saradha (j(P24) = 234 < 236 = h(24)), Ziller até 43 fatores | `:613` *A hipótese K_crit(97) = 257 permanece plausível*; `:653` não reivindica valores exatos | complementada | os valores para k = 25 = π(97) não estão no excerto. A classe pode subir para perde-precedência: ver proposta 1 |"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/resultado.md",
      "linha": 110,
      "trecho": "| 021 | O1-d — Bacias CRT (frente C/G, sem objetivo) | `021a:109-121`: Hajdu–Saradha (j(P24) = 234 < 236 = h(24)), Ziller até 43 fatores | `:613` *A hipótese K_crit(97) = 257 permanece plausível*; `:653` não reivindica valores exatos | complementada | os valores para k = 25 = π(97) não estão no excerto. A classe pode subir para perde-precedência: ver proposta 1 |"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-225/outbox/resultado.md",
      "linha": 284,
      "trecho": "quem a executar: só há conflito com o CP-SAT se j(P_25) − 1 < 257."
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/tabelas/familia-x-afirmacao.csv",
      "linha": 109,
      "trecho": "\"021\",\"O1-d\",\"frente C/G, sem objetivo (registrada, nao conta)\",\"complementada\",\"021a.excerto.txt:107-123 [LIDO - excerto §1]\",\"fontes-legadas/.../Bacias Compostas Induzidas por CRT.md:613,653\",\"K_crit(97)=257 plausivel, falta prova de UNSAT; nao reivindica valores exatos de Jacobsthal\",\"a literatura citada computa j(P_k) e h(k) (Hajdu-Saradha k<=23 e j(P24)=234; Ziller ate 43 fatores); o valor para k=25=pi(97) NAO esta no excerto. Pode virar perde-precedencia: ver proposta 1\""
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/tabelas/familia-x-afirmacao.csv",
      "linha": 109,
      "trecho": "\"021\",\"O1-d\",\"frente C/G, sem objetivo (registrada, nao conta)\",\"complementada\",\"021a.excerto.txt:107-123 [LIDO - excerto §1]\",\"fontes-legadas/.../Bacias Compostas Induzidas por CRT.md:613,653\",\"K_crit(97)=257 plausivel, falta prova de UNSAT; nao reivindica valores exatos de Jacobsthal\",\"a literatura citada computa j(P_k) e h(k) (Hajdu-Saradha k<=23 e j(P24)=234; Ziller ate 43 fatores); o valor para k=25=pi(97) NAO esta no excerto. Pode virar perde-precedencia: ver proposta 1\""
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-225/outbox/tabelas/familia-x-afirmacao.csv",
      "linha": 111,
      "trecho": "\"021\",\"O1-f\",\"frente C/G, sem objetivo (registrada, nao conta)\",\"contradita\",\"021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]\",\"fontes-legadas/.../primos_gaps/RESUMO.md:22,53\",\"'Escala quadratica: K_crit ~ 0.43 pi(B)^2 (Iwaniec 1978) Analitico'; comparar com Jacobsthal exatos e Ford-Green-Konyagin\",\"mesma afirmacao de O1-e com 'Analitico'; o item 'comparar com Jacobsthal exatos e Ford-Green-Konyagin' (l.53) e complementado pelas refs. de 021a (Hajdu-Saradha, Ziller, Costello-Watts, FGKMT l.107-131). Leitura rival A4: como cota superior, 021a confirma\""
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-225/outbox/tabelas/familia-x-afirmacao.csv",
      "linha": 111,
      "trecho": "\"021\",\"O1-f\",\"frente C/G, sem objetivo (registrada, nao conta)\",\"contradita\",\"021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]\",\"fontes-legadas/.../primos_gaps/RESUMO.md:22,53\",\"'Escala quadratica: K_crit ~ 0.43 pi(B)^2 (Iwaniec 1978) Analitico'; comparar com Jacobsthal exatos e Ford-Green-Konyagin\",\"mesma afirmacao de O1-e com 'Analitico'; o item 'comparar com Jacobsthal exatos e Ford-Green-Konyagin' (l.53) e complementado pelas refs. de 021a (Hajdu-Saradha, Ziller, Costello-Watts, FGKMT l.107-131). Leitura rival A4: como cota superior, 021a confirma\""
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-225/outbox/tabelas/familia-x-afirmacao.csv",
      "linha": 111,
      "trecho": "\"021\",\"O1-f\",\"frente C/G, sem objetivo (registrada, nao conta)\",\"contradita\",\"021a.excerto.txt:77-87,64-67 [LIDO - excerto §1]\",\"fontes-legadas/.../primos_gaps/RESUMO.md:22,53\",\"'Escala quadratica: K_crit ~ 0.43 pi(B)^2 (Iwaniec 1978) Analitico'; comparar com Jacobsthal exatos e Ford-Green-Konyagin\",\"mesma afirmacao de O1-e com 'Analitico'; o item 'comparar com Jacobsthal exatos e Ford-Green-Konyagin' (l.53) e complementado pelas refs. de 021a (Hajdu-Saradha, Ziller, Costello-Watts, FGKMT l.107-131). Leitura rival A4: como cota superior, 021a confirma\""
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/codigo/razao-k2.js",
      "linha": 9,
      "trecho": "// finalidade: le as tabelas publicadas de h(k) = j(P_k) congeladas no bundle (Ziller-Morack Tabela 1, n <= 54;"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/codigo/razao-k2.js",
      "linha": 10,
      "trecho": "//   Ziller 2019 Tabela 2, 20 <= k <= 43), confere consistencia interna (p_n e o n-esimo primo; h = 2*omega + 2;"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/codigo/razao-k2.js",
      "linha": 33,
      "trecho": "// --- Ziller-Morack Tabela 1 (linhas 1273-1327 do texto integral): grupos de 5 inteiros n pn h(n) omega(n) nseq"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/codigo/razao-k2.js",
      "linha": 41,
      "trecho": "// --- Ziller 2019 Tabela 2 (linhas 539-562): k pk qk h(k) H(k) [...]"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/codigo/razao-k2.js",
      "linha": 61,
      "trecho": "console.log(`k=25: p_25=${k25.p}; h(25)=j(P_25) ZIM=${k25.h}, ZIL=${z25.h}; H(25) ZIL=${z25.H}; j(P_25)-1=${k25.h - 1}`);"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/codigo/razao-k2.js",
      "linha": 61,
      "trecho": "console.log(`k=25: p_25=${k25.p}; h(25)=j(P_25) ZIM=${k25.h}, ZIL=${z25.h}; H(25) ZIL=${z25.H}; j(P_25)-1=${k25.h - 1}`);"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/codigo/razao-k2.js",
      "linha": 71,
      "trecho": "console.log(`k=25: 0.43*25^2 = ${(0.43*625).toFixed(2)}; diferenca 0.43*25^2 - (h(25)-1) = ${(0.43*625-(k25.h-1)).toFixed(2)}; (h(25)-1)/25^2 = ${((k25.h-1)/625).toFixed(4)}`);"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/codigo/verifica-trechos.js",
      "linha": 32,
      "trecho": "[\"T11\", FX + \"HSA-2012-jacobsrev-preprint-extrato.md\", \"Recently, Hagedorn [2] has computed\"],"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/codigo/verifica-trechos.js",
      "linha": 34,
      "trecho": "[\"T13\", FX + \"COW-1208-5342v2-extrato.md\", \"are known only for k ≤ 49, with the computation of h(49) by Hagedorn taking 3 months on\"],"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/codigo/verifica-trechos.js",
      "linha": 39,
      "trecho": "[\"T18\", \"fontes-t225/openai-math/excertos/021a.excerto.txt\", \"Ziller computed the\"],"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/codigo/verifica-trechos.js",
      "linha": 56,
      "trecho": "[\"N3\", FX + \"HSA-2012-jacobsrev-preprint-extrato.md\", \"H(25) = h(25)\"],"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 23,
      "trecho": "| `ziller-1903.11973v2.pdf` | `https://arxiv.org/pdf/1903.11973v2` |"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 24,
      "trecho": "| `ziller-morack-1611.03310.pdf` | `https://arxiv.org/pdf/1611.03310` |"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 25,
      "trecho": "| `costello-watts-1208.5342v2.pdf` | `https://arxiv.org/pdf/1208.5342v2` |"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 26,
      "trecho": "| `hajdu-saradha-preprint-jacobsrev.pdf` | `https://dea.lib.unideb.hu/server/api/core/bitstreams/47cc1a12-eea7-4f8e-b6cc-e40a9d7b105e/content` |"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 31,
      "trecho": "`.txt` são os do script: `ziller.txt`, `ziller-morack-1611.03310.txt`,"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 32,
      "trecho": "`hajdu-saradha-preprint-jacobsrev.txt` e `costello-watts-1208.5342v2.txt`. Conferir o `sha256`"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 32,
      "trecho": "`hajdu-saradha-preprint-jacobsrev.txt` e `costello-watts-1208.5342v2.txt`. Conferir o `sha256`"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 39,
      "trecho": "Tentativas sem sucesso, registradas para quem refizer: os PDFs de `ams.org` (Hajdu–Saradha 2012,"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 40,
      "trecho": "Costello–Watts 2015 e Hagedorn 2009, em Math. Comp.) devolveram HTTP 403 em 2026-10-09."
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 40,
      "trecho": "Costello–Watts 2015 e Hagedorn 2009, em Math. Comp.) devolveram HTTP 403 em 2026-10-09."
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 66,
      "trecho": "`k=25: p_25=97; h(25)=j(P_25) ZIM=258, ZIL=258; H(25) ZIL=258; j(P_25)-1=257`."
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/como-regenerar.md",
      "linha": 66,
      "trecho": "`k=25: p_25=97; h(25)=j(P_25) ZIM=258, ZIL=258; H(25) ZIL=258; j(P_25)-1=257`."
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 37,
      "trecho": "- morte: morre se Bacias §14, primos_gaps/RESUMO.md e complexidade_np_bacias_crt/RESUMO.md ja citarem Ziller ou Hagedorn junto de K_crit(97) (portao de T-226: zero hits para Ziller/Hajdu/Saradha/Costello/Morack em 191 arquivos)"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 37,
      "trecho": "- morte: morre se Bacias §14, primos_gaps/RESUMO.md e complexidade_np_bacias_crt/RESUMO.md ja citarem Ziller ou Hagedorn junto de K_crit(97) (portao de T-226: zero hits para Ziller/Hajdu/Saradha/Costello/Morack em 191 arquivos)"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 37,
      "trecho": "- morte: morre se Bacias §14, primos_gaps/RESUMO.md e complexidade_np_bacias_crt/RESUMO.md ja citarem Ziller ou Hagedorn junto de K_crit(97) (portao de T-226: zero hits para Ziller/Hajdu/Saradha/Costello/Morack em 191 arquivos)"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 37,
      "trecho": "- morte: morre se Bacias §14, primos_gaps/RESUMO.md e complexidade_np_bacias_crt/RESUMO.md ja citarem Ziller ou Hagedorn junto de K_crit(97) (portao de T-226: zero hits para Ziller/Hajdu/Saradha/Costello/Morack em 191 arquivos)"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 38,
      "trecho": "- porque: T-226 leu no corpo (extrato verbatim) j(P_25) = h(25) = 258 em Ziller 2019 Tabela 2 (linha 544) e Ziller-Morack 2017 Tabela 1 (linha 1323), e a equivalencia K_crit(B) = j(P_pi(B)) - 1 e exata pela definicao de cobertura do proprio artigo (Bacias §2) e por j*(n) = j(n) - 1 (Ziller-Morack l.38-39). Logo K_crit(97) = 257 e K = 258 e insatisfazivel segundo calculo exaustivo publicado. Bacias §14 (l.611-613), primos_gaps/RESUMO.md (itens 3 e 5, l.59) e complexidade_np_bacias_crt/RESUMO.md (itens 3 e 6) seguem pedindo \"prova formal de UNSAT para K=258\" e \"comparar com Jacobsthal exatos\" como trabalho futuro. Sem anotar, a proxima sessao gasta horas de CP-SAT num valor tabelado desde (pelo menos) 2017, e a frente C continua com uma \"hipotese\" que perdeu precedencia. Anotar (nao retratar): o CP-SAT K=257 SAT fica como reproducao independente do valor publicado; o K=258 fica decidido pela literatura (computacional, nao certificado formal)."
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 38,
      "trecho": "- porque: T-226 leu no corpo (extrato verbatim) j(P_25) = h(25) = 258 em Ziller 2019 Tabela 2 (linha 544) e Ziller-Morack 2017 Tabela 1 (linha 1323), e a equivalencia K_crit(B) = j(P_pi(B)) - 1 e exata pela definicao de cobertura do proprio artigo (Bacias §2) e por j*(n) = j(n) - 1 (Ziller-Morack l.38-39). Logo K_crit(97) = 257 e K = 258 e insatisfazivel segundo calculo exaustivo publicado. Bacias §14 (l.611-613), primos_gaps/RESUMO.md (itens 3 e 5, l.59) e complexidade_np_bacias_crt/RESUMO.md (itens 3 e 6) seguem pedindo \"prova formal de UNSAT para K=258\" e \"comparar com Jacobsthal exatos\" como trabalho futuro. Sem anotar, a proxima sessao gasta horas de CP-SAT num valor tabelado desde (pelo menos) 2017, e a frente C continua com uma \"hipotese\" que perdeu precedencia. Anotar (nao retratar): o CP-SAT K=257 SAT fica como reproducao independente do valor publicado; o K=258 fica decidido pela literatura (computacional, nao certificado formal)."
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 38,
      "trecho": "- porque: T-226 leu no corpo (extrato verbatim) j(P_25) = h(25) = 258 em Ziller 2019 Tabela 2 (linha 544) e Ziller-Morack 2017 Tabela 1 (linha 1323), e a equivalencia K_crit(B) = j(P_pi(B)) - 1 e exata pela definicao de cobertura do proprio artigo (Bacias §2) e por j*(n) = j(n) - 1 (Ziller-Morack l.38-39). Logo K_crit(97) = 257 e K = 258 e insatisfazivel segundo calculo exaustivo publicado. Bacias §14 (l.611-613), primos_gaps/RESUMO.md (itens 3 e 5, l.59) e complexidade_np_bacias_crt/RESUMO.md (itens 3 e 6) seguem pedindo \"prova formal de UNSAT para K=258\" e \"comparar com Jacobsthal exatos\" como trabalho futuro. Sem anotar, a proxima sessao gasta horas de CP-SAT num valor tabelado desde (pelo menos) 2017, e a frente C continua com uma \"hipotese\" que perdeu precedencia. Anotar (nao retratar): o CP-SAT K=257 SAT fica como reproducao independente do valor publicado; o K=258 fica decidido pela literatura (computacional, nao certificado formal)."
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 40,
      "trecho": "### oportunidade: vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 40,
      "trecho": "### oportunidade: vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 40,
      "trecho": "### oportunidade: vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 43,
      "trecho": "- morte: morre se o PDF de Hagedorn 2009 continuar inacessivel por todas as vias legitimas do dono, ou se a sua tabela der h(25) = 258 (nada muda alem da prioridade)"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 43,
      "trecho": "- morte: morre se o PDF de Hagedorn 2009 continuar inacessivel por todas as vias legitimas do dono, ou se a sua tabela der h(25) = 258 (nada muda alem da prioridade)"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 44,
      "trecho": "- porque: as tres fontes citam Hagedorn, Math. Comp. 78 (2009) 1073-1087, como a fonte primaria de h(k), k < 50 (Hajdu-Saradha preprint l.73-75; Costello-Watts arXiv l.17, l.514), e T-226 nao conseguiu baixa-lo; tambem leu PRE-PRINTS de Hajdu-Saradha (repositorio Debrecen) e Costello-Watts (arXiv 1208.5342v2, titulo diferente do publicado), sem conferir contra os artigos publicados. O valor 258 esta sustentado por dois trabalhos de Ziller; falta a fonte original (prioridade da primeira publicacao de h(25)) e a confirmacao de que os publicados nao mudaram a tabela. Custo: obter os tres PDFs por acesso institucional ou pelo dono e repetir a varredura de extrato226.js."
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 44,
      "trecho": "- porque: as tres fontes citam Hagedorn, Math. Comp. 78 (2009) 1073-1087, como a fonte primaria de h(k), k < 50 (Hajdu-Saradha preprint l.73-75; Costello-Watts arXiv l.17, l.514), e T-226 nao conseguiu baixa-lo; tambem leu PRE-PRINTS de Hajdu-Saradha (repositorio Debrecen) e Costello-Watts (arXiv 1208.5342v2, titulo diferente do publicado), sem conferir contra os artigos publicados. O valor 258 esta sustentado por dois trabalhos de Ziller; falta a fonte original (prioridade da primeira publicacao de h(25)) e a confirmacao de que os publicados nao mudaram a tabela. Custo: obter os tres PDFs por acesso institucional ou pelo dono e repetir a varredura de extrato226.js."
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 44,
      "trecho": "- porque: as tres fontes citam Hagedorn, Math. Comp. 78 (2009) 1073-1087, como a fonte primaria de h(k), k < 50 (Hajdu-Saradha preprint l.73-75; Costello-Watts arXiv l.17, l.514), e T-226 nao conseguiu baixa-lo; tambem leu PRE-PRINTS de Hajdu-Saradha (repositorio Debrecen) e Costello-Watts (arXiv 1208.5342v2, titulo diferente do publicado), sem conferir contra os artigos publicados. O valor 258 esta sustentado por dois trabalhos de Ziller; falta a fonte original (prioridade da primeira publicacao de h(25)) e a confirmacao de que os publicados nao mudaram a tabela. Custo: obter os tres PDFs por acesso institucional ou pelo dono e repetir a varredura de extrato226.js."
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 44,
      "trecho": "- porque: as tres fontes citam Hagedorn, Math. Comp. 78 (2009) 1073-1087, como a fonte primaria de h(k), k < 50 (Hajdu-Saradha preprint l.73-75; Costello-Watts arXiv l.17, l.514), e T-226 nao conseguiu baixa-lo; tambem leu PRE-PRINTS de Hajdu-Saradha (repositorio Debrecen) e Costello-Watts (arXiv 1208.5342v2, titulo diferente do publicado), sem conferir contra os artigos publicados. O valor 258 esta sustentado por dois trabalhos de Ziller; falta a fonte original (prioridade da primeira publicacao de h(25)) e a confirmacao de que os publicados nao mudaram a tabela. Custo: obter os tres PDFs por acesso institucional ou pelo dono e repetir a varredura de extrato226.js."
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 44,
      "trecho": "- porque: as tres fontes citam Hagedorn, Math. Comp. 78 (2009) 1073-1087, como a fonte primaria de h(k), k < 50 (Hajdu-Saradha preprint l.73-75; Costello-Watts arXiv l.17, l.514), e T-226 nao conseguiu baixa-lo; tambem leu PRE-PRINTS de Hajdu-Saradha (repositorio Debrecen) e Costello-Watts (arXiv 1208.5342v2, titulo diferente do publicado), sem conferir contra os artigos publicados. O valor 258 esta sustentado por dois trabalhos de Ziller; falta a fonte original (prioridade da primeira publicacao de h(25)) e a confirmacao de que os publicados nao mudaram a tabela. Custo: obter os tres PDFs por acesso institucional ou pelo dono e repetir a varredura de extrato226.js."
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 51,
      "trecho": "- porque: tabelas/razao-k2.txt (razao-k2.js sobre Ziller-Morack Tabela 1, 49 linhas, 0 erros de consistencia) da (h(k)-1)/k^2 = 0.5833 em k=6, 0.4112 em k=25 e 0.2939 em k=54, com h(k)-1 > 0.43 k^2 so em 11 de 49 valores de k (6..15 e 20); a \"constante\" 0.43 so descreve a faixa k ~ 10-25 e o valor exato em k=25 ja fica 11.75 abaixo (257 contra 268.75). As fontes citam Iwaniec como h(k) <= C (k log k)^2 (Costello-Watts l.28) ou h(r) << r^2 log r (Hajdu-Saradha l.66), e Costello-Watts registra h(k) <= C k^2 como PERGUNTA de Jacobsthal (l.21-23); \"validado analiticamente\" e \"Analitico\" nos RESUMOs nao tem esse suporte. Alimenta T-227 (OP-877), que ja trata do rebaixamento: o revisor decide se vira insumo dela ou registro separado."
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 51,
      "trecho": "- porque: tabelas/razao-k2.txt (razao-k2.js sobre Ziller-Morack Tabela 1, 49 linhas, 0 erros de consistencia) da (h(k)-1)/k^2 = 0.5833 em k=6, 0.4112 em k=25 e 0.2939 em k=54, com h(k)-1 > 0.43 k^2 so em 11 de 49 valores de k (6..15 e 20); a \"constante\" 0.43 so descreve a faixa k ~ 10-25 e o valor exato em k=25 ja fica 11.75 abaixo (257 contra 268.75). As fontes citam Iwaniec como h(k) <= C (k log k)^2 (Costello-Watts l.28) ou h(r) << r^2 log r (Hajdu-Saradha l.66), e Costello-Watts registra h(k) <= C k^2 como PERGUNTA de Jacobsthal (l.21-23); \"validado analiticamente\" e \"Analitico\" nos RESUMOs nao tem esse suporte. Alimenta T-227 (OP-877), que ja trata do rebaixamento: o revisor decide se vira insumo dela ou registro separado."
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 51,
      "trecho": "- porque: tabelas/razao-k2.txt (razao-k2.js sobre Ziller-Morack Tabela 1, 49 linhas, 0 erros de consistencia) da (h(k)-1)/k^2 = 0.5833 em k=6, 0.4112 em k=25 e 0.2939 em k=54, com h(k)-1 > 0.43 k^2 so em 11 de 49 valores de k (6..15 e 20); a \"constante\" 0.43 so descreve a faixa k ~ 10-25 e o valor exato em k=25 ja fica 11.75 abaixo (257 contra 268.75). As fontes citam Iwaniec como h(k) <= C (k log k)^2 (Costello-Watts l.28) ou h(r) << r^2 log r (Hajdu-Saradha l.66), e Costello-Watts registra h(k) <= C k^2 como PERGUNTA de Jacobsthal (l.21-23); \"validado analiticamente\" e \"Analitico\" nos RESUMOs nao tem esse suporte. Alimenta T-227 (OP-877), que ja trata do rebaixamento: o revisor decide se vira insumo dela ou registro separado."
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 56,
      "trecho": "- morte: morre se a revisao de T-226 derrubar a leitura h(25) = 258 de Ziller Tabela 2"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 56,
      "trecho": "- morte: morre se a revisao de T-226 derrubar a leitura h(25) = 258 de Ziller Tabela 2"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 57,
      "trecho": "- porque: T-225 deixou O1-d como complementada porque \"os valores para k = 25 = pi(97) nao estao no excerto\" (resultado.md l.110); T-226 achou o valor no corpo da ref. [29] de 021a (Ziller, Tabela 2: h(25) = H(25) = 258), e pela regra pre-registrada de T-225 (citacao no manuscrito conta como literatura) a classe e perde-precedencia. O CSV de T-225 e entrega concluida e nao se edita; o registro evita que a proxima leitura da tabela de T-225 repita a classe antiga."
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 57,
      "trecho": "- porque: T-225 deixou O1-d como complementada porque \"os valores para k = 25 = pi(97) nao estao no excerto\" (resultado.md l.110); T-226 achou o valor no corpo da ref. [29] de 021a (Ziller, Tabela 2: h(25) = H(25) = 258), e pela regra pre-registrada de T-225 (citacao no manuscrito conta como literatura) a classe e perde-precedencia. O CSV de T-225 e entrega concluida e nao se edita; o registro evita que a proxima leitura da tabela de T-225 repita a classe antiga."
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 62,
      "trecho": "- **encaminhada** 2 (vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 62,
      "trecho": "- **encaminhada** 2 (vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/propostas.md",
      "linha": 62,
      "trecho": "- **encaminhada** 2 (vao de literatura — Hagedorn 2009 e as versoes publicadas de Hajdu-Saradha 2012 e Costello-Watts 2015 nao lidas (ams.org HTTP 403)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 18,
      "trecho": "critério de morte pré-registrado não disparou: uma das três fontes, lida no corpo, publica j(P_25)."
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 21,
      "trecho": "**Ramo do critério de morte que se aplica: j(P_25) − 1 = 257 → a hipótese aberta do lab"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 22,
      "trecho": "(\"K_crit(97) = 257, falta prova de UNSAT\") perde precedência.** O valor está publicado em Ziller"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 23,
      "trecho": "2019, Tabela 2 (ref. [29] de openai/math 021a), e é corroborado por Ziller–Morack 2017, Tabela 1."
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 31,
      "trecho": "predição \"Ziller publica h(25) = 258, e Hajdu–Saradha e Costello–Watts não publicam o valor\" foi"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 31,
      "trecho": "predição \"Ziller publica h(25) = 258, e Hajdu–Saradha e Costello–Watts não publicam o valor\" foi"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 31,
      "trecho": "predição \"Ziller publica h(25) = 258, e Hajdu–Saradha e Costello–Watts não publicam o valor\" foi"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 31,
      "trecho": "predição \"Ziller publica h(25) = 258, e Hajdu–Saradha e Costello–Watts não publicam o valor\" foi"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 39,
      "trecho": "| Ziller 2019, arXiv:1903.11973v2 (ref. [29] de 021a) | texto integral na montagem (709 linhas); no bundle: blocos verbatim (resumo, definições 1.1–1.3, §3 e Tabela 2, referências) + varredura do integral | `[LIDO — extrato: blocos verbatim + varredura do integral]` |"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 40,
      "trecho": "| Hajdu–Saradha, **pré-print** do repositório da Univ. de Debrecen | texto integral do pré-print na montagem (775 linhas); no bundle: blocos (resumo, introdução, Teorema 1.2, Tabela 1, referências) + varredura. **O artigo publicado (Math. Comp. 81, 2012) NÃO foi lido** (ams.org HTTP 403) | `[LIDO — extrato do pré-print]` |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 41,
      "trecho": "| Costello–Watts, **arXiv:1208.5342v2** (2012) | texto integral na montagem (724 linhas); no bundle: blocos (introdução, uso de Hagedorn, referências) + varredura. **O publicado (Math. Comp. 84, 2015, título \"An upper bound on Jacobsthal's function\") NÃO foi lido** (HTTP 403); identidade pré-print = publicado não conferida | `[LIDO — extrato do arXiv 2012]` |"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 41,
      "trecho": "| Costello–Watts, **arXiv:1208.5342v2** (2012) | texto integral na montagem (724 linhas); no bundle: blocos (introdução, uso de Hagedorn, referências) + varredura. **O publicado (Math. Comp. 84, 2015, título \"An upper bound on Jacobsthal's function\") NÃO foi lido** (HTTP 403); identidade pré-print = publicado não conferida | `[LIDO — extrato do arXiv 2012]` |"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 42,
      "trecho": "| Ziller–Morack 2017, arXiv:1611.03310v2 (fora das três) | texto integral na montagem (1546 linhas); no bundle: definições de j, j\\*, h e Tabela 1 | `[LIDO — extrato]` |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 43,
      "trecho": "| Hagedorn 2009, Math. Comp. 78 (fonte primária de h(k), k < 50, citada pelas três) | **não lido** (HTTP 403) — vão de literatura | — |"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 50,
      "trecho": "**Ziller 2019** `[LIDO — ZIL-1903-11973v2-extrato, linhas 539–562 e 544 do integral]`. A Tabela 2"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 57,
      "trecho": "**j(P_25) = h(25) = 258**, e também **H(25) = 258** (máximo sobre quaisquer 25 primos). O texto"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 57,
      "trecho": "**j(P_25) = h(25) = 258**, e também **H(25) = 258** (máximo sobre quaisquer 25 primos). O texto"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 60,
      "trecho": "**Notação.** Ziller chama de h(k) o valor no primorial e de H(k) o máximo. openai/math 021a usa h(k)"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 62,
      "trecho": "\"j(P_25) ou h(25)\"; nas duas leituras o valor é o mesmo, 258, porque H(25) = h(25) na Tabela 2."
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 62,
      "trecho": "\"j(P_25) ou h(25)\"; nas duas leituras o valor é o mesmo, 258, porque H(25) = h(25) na Tabela 2."
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 64,
      "trecho": "**Corroboração, fora das três fontes: Ziller–Morack 2017** `[LIDO — ZIM-1611-03310v2-extrato,"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 73,
      "trecho": "| fonte (texto lido) | denominador | `258` isolado | `257` isolado | linha `25 97` | `h(25)`/`j(P25)` | controle positivo |"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 73,
      "trecho": "| fonte (texto lido) | denominador | `258` isolado | `257` isolado | linha `25 97` | `h(25)`/`j(P25)` | controle positivo |"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 75,
      "trecho": "| Hajdu–Saradha, pré-print | 775 linhas | 0 | 0 | 0 | 0 | `234` achado (l.89, Teorema 1.2) |"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 76,
      "trecho": "| Costello–Watts, arXiv v2 | 724 linhas | 0 | 0 | 0 | 0 | `742` achado (l.44 e l.568) |"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 79,
      "trecho": "257, `25 97` ou `h(25)`**. Hajdu–Saradha param em r = 24 por construção: \"Table 1. The values of H(r)"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 79,
      "trecho": "257, `25 97` ou `h(25)`**. Hajdu–Saradha param em r = 24 por construção: \"Table 1. The values of H(r)"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 80,
      "trecho": "… for 1 ≤ r ≤ 24\" (integral l.102–103). Costello–Watts usam os valores de Hagedorn para k ≤ 49"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 80,
      "trecho": "… for 1 ≤ r ≤ 24\" (integral l.102–103). Costello–Watts usam os valores de Hagedorn para k ≤ 49"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 85,
      "trecho": "**De onde vem o 258.** Hajdu–Saradha dizem \"Recently, Hagedorn [2] has computed the exact values of"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 85,
      "trecho": "**De onde vem o 258.** Hajdu–Saradha dizem \"Recently, Hagedorn [2] has computed the exact values of"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 86,
      "trecho": "h(r) for r < 50\" (integral l.73–75); Costello–Watts, que esses valores \"are known only for k ≤ 49,"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 87,
      "trecho": "with the computation of h(49) by Hagedorn taking 3 months on\" (integral l.17). A primeira publicação"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 88,
      "trecho": "de h(25) é, portanto, provavelmente Hagedorn 2009 — **não lido**; isso fica como vão (proposta 2)."
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 88,
      "trecho": "de h(25) é, portanto, provavelmente Hagedorn 2009 — **não lido**; isso fica como vão (proposta 2)."
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 90,
      "trecho": "## 3. A ponte K_crit(97) = j(P_25) − 1 — exata, não analogia"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 105,
      "trecho": "pela definição de Ziller–Morack: \"In other words, (j(n) − 1) is the greatest length … of a sequence"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 107,
      "trecho": "4. Os primos ≤ 97 são exatamente p_1, …, p_25: a linha de k = 25 da Tabela 2 de Ziller tem p_k = 97"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 110,
      "trecho": "Então **K_crit(97) = j(P_25) − 1 = 258 − 1 = 257**, com o 258 de Ziller Tabela 2."
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 110,
      "trecho": "Então **K_crit(97) = j(P_25) − 1 = 258 − 1 = 257**, com o 258 de Ziller Tabela 2."
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 116,
      "trecho": "| falha | nenhuma das três, lida no corpo, publica j(P_25) ou h(25) | **não**: Ziller publica (l.544) |"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 116,
      "trecho": "| falha | nenhuma das três, lida no corpo, publica j(P_25) ou h(25) | **não**: Ziller publica (l.544) |"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 116,
      "trecho": "| falha | nenhuma das três, lida no corpo, publica j(P_25) ou h(25) | **não**: Ziller publica (l.544) |"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 117,
      "trecho": "| perde precedência | j(P_25) − 1 = 257 | **sim**: 258 − 1 = 257 |"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 118,
      "trecho": "| defeito do CP-SAT | j(P_25) − 1 < 257 | não |"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 119,
      "trecho": "| compatível e não fechado | j(P_25) − 1 > 257 | não |"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 125,
      "trecho": "menos, Ziller–Morack (arXiv v2 de 31 May 2017, integral l.1) e Ziller 2019; provavelmente desde"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 126,
      "trecho": "Hagedorn 2009 (não lido). A frase do lab \"A hipótese K_crit(97) = 257 permanece plausível, mas exige"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 129,
      "trecho": "independente, a existência de uma cobertura de comprimento j(P_25) − 1; o K = 258 TIMEOUT (l.605) é o"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 144,
      "trecho": "sobre Ziller–Morack Tabela 1 (49 linhas, n = 6..54; n = 2..5 têm a linha embaralhada pelo"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 145,
      "trecho": "`pdftotext` e o parser as descarta) cruzada com Ziller Tabela 2 (24 linhas, k = 20..43): 0 erros de"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 150,
      "trecho": "| (h(25) − 1)/25² = K_crit(97)/π(97)² | 0.4112 |"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 163,
      "trecho": "como cota superior **com log**: \"h(k) ≤ C (k log k)2\" (Costello–Watts, integral l.28) e \"h(r) ≪ r2 log r\""
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 164,
      "trecho": "(Hajdu–Saradha, integral l.63–66, citando Iwaniec [5], Acta Arith. 19 (1971), integral l.746 — referência diferente da de"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 165,
      "trecho": "Costello–Watts [4], Demonstratio Math. 11 (1978), integral l.655). A forma \"h(k) ≤ C k2\" aparece em Costello–Watts como"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 183,
      "trecho": "consultas — `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`, `h(25)`, `j(P_25)` —, com os três"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 183,
      "trecho": "consultas — `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`, `h(25)`, `j(P_25)` —, com os três"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 183,
      "trecho": "consultas — `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`, `h(25)`, `j(P_25)` —, com os três"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 183,
      "trecho": "consultas — `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`, `h(25)`, `j(P_25)` —, com os três"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 183,
      "trecho": "consultas — `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`, `h(25)`, `j(P_25)` —, com os três"
    },
    {
      "termo": "Hajdu",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 189,
      "trecho": "- **Notação colidente:** h(k) é j(P_k) em Ziller, Ziller–Morack, Hajdu–Saradha e Costello–Watts, mas"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 189,
      "trecho": "- **Notação colidente:** h(k) é j(P_k) em Ziller, Ziller–Morack, Hajdu–Saradha e Costello–Watts, mas"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 189,
      "trecho": "- **Notação colidente:** h(k) é j(P_k) em Ziller, Ziller–Morack, Hajdu–Saradha e Costello–Watts, mas"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 193,
      "trecho": "não depende deles (vem de Ziller), mas a afirmação \"não publicam h(25)\" vale só para o texto dos"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 193,
      "trecho": "não depende deles (vem de Ziller), mas a afirmação \"não publicam h(25)\" vale só para o texto dos"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 195,
      "trecho": "- **Fonte primária não lida:** Hagedorn 2009 (HTTP 403). Prioridade histórica de h(25) fica aberta."
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 195,
      "trecho": "- **Fonte primária não lida:** Hagedorn 2009 (HTTP 403). Prioridade histórica de h(25) fica aberta."
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 198,
      "trecho": "- **Parser:** n = 2..5 da Tabela 1 de Ziller–Morack não foram parseados (linhas embaralhadas no"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 205,
      "trecho": "2. pesquisa: vão de literatura (Hagedorn 2009 e os publicados de Math. Comp.);"
    },
    {
      "termo": "Costello",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 216,
      "trecho": "Ziller–Morack, k = 54; B maiores só têm cotas, como as de Costello–Watts). Custo: uma consulta de"
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/resultado.md",
      "linha": 216,
      "trecho": "Ziller–Morack, k = 54; B maiores só têm cotas, como as de Costello–Watts). Custo: uma consulta de"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/tabelas/razao-k2.txt",
      "linha": 3,
      "trecho": "k=25: p_25=97; h(25)=j(P_25) ZIM=258, ZIL=258; H(25) ZIL=258; j(P_25)-1=257"
    },
    {
      "termo": "j(P_25)",
      "arquivo": "research/tarefas/T-226/outbox/tabelas/razao-k2.txt",
      "linha": 3,
      "trecho": "k=25: p_25=97; h(25)=j(P_25) ZIM=258, ZIL=258; H(25) ZIL=258; j(P_25)-1=257"
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/tabelas/razao-k2.txt",
      "linha": 58,
      "trecho": "k=25: 0.43*25^2 = 268.75; diferenca 0.43*25^2 - (h(25)-1) = 11.75; (h(25)-1)/25^2 = 0.4112"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/tabelas/verifica-trechos.txt",
      "linha": 11,
      "trecho": "T11\tOK\tresearch/tarefas/T-226/fontes-externas/HSA-2012-jacobsrev-preprint-extrato.md:138\t\"Recently, Hagedorn [2] has computed\""
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/tarefas/T-226/outbox/tabelas/verifica-trechos.txt",
      "linha": 13,
      "trecho": "T13\tOK\tresearch/tarefas/T-226/fontes-externas/COW-1208-5342v2-extrato.md:77\t\"are known only for k ≤ 49, with the computation of h(49) by Hagedorn taking 3 months on\""
    },
    {
      "termo": "Ziller",
      "arquivo": "research/tarefas/T-226/outbox/tabelas/verifica-trechos.txt",
      "linha": 18,
      "trecho": "T18\tOK\tfontes-t225/openai-math/excertos/021a.excerto.txt:120\t\"Ziller computed the\""
    },
    {
      "termo": "h(25)",
      "arquivo": "research/tarefas/T-226/outbox/tabelas/verifica-trechos.txt",
      "linha": 33,
      "trecho": "N3\tneg-ok\tresearch/tarefas/T-226/fontes-externas/HSA-2012-jacobsrev-preprint-extrato.md:-\t\"H(25) = h(25)\""
    }
  ],
  "total_hits": 153,
  "conclusao": "ocorrencias para as consultas declaradas"
}

```
