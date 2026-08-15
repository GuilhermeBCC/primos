---
id: LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: obsidian/labs/generalizacao_espectral_algebrica/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA — generalizacao_espectral_algebrica

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md` e `LOG_PESQUISA.md`, congelados no bundle de `T-034`:

A constante espectral **`C_spec^{Z[i]}`** — limite do autovalor dominante normalizado do laplaciano do grafo de coprimalidade sobre `{ z em Z[i] : 0 < N(z) <= M }`, com `M -> infinito`. A pergunta: ela é o produto de Euler sobre os primos de Gauss, `prod_pi (1 - (1-w_{N(pi)})/N(pi))` com `w_N` raiz positiva de `w^2 + (N-1)w - (N-1) = 0` — ou seja, o Teorema de Estruturação Espectral é propriedade topológica das ordens de anéis de Dedekind, e não de `Z`?

## O que este lab NÃO é


- Não é o caso `Z`, já fechado: `C-100`/`C-101` (`lambda_1/N -> 0,67846226`, energia `6/pi^2` **exata**, confirmados) — aqui `Z` entra só como **controle** do mesmo código;
- Não é o grafo de disjunção aritmética em `[n,2n]` nem o déficit de cliques `delta_k` — objeto de `LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY`;
- Não é a densidade squarefree / topologia de carries — objetos de `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES` e `LAB-RELACAO-PRIMO-QUADRADO-AVANCADO`;
- Não é o espectro de zeros de zeta nem o termômetro `M_2`.

## Herança

Lab legado em `obsidian/labs/generalizacao_espectral_algebrica/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando o espectro empírico em `M` crescente concordar (`resolvida`) ou discordar (`refutada`) do produto previsto, **dentro de erro declarado antes da medição** e com o caso `Z` reproduzido pelo mesmo código como controle. Encerra por `superada` se a leitura da proposta arquivada `P-006_generalizacao_espectral_gauss` mostrar que a pergunta já foi respondida no próprio projeto — e essa leitura é **item zero**, anterior a qualquer experimento.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Propor qualquer experimento antes de ler `brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/`: a generalização para Gauss **já teve proposta arquivada**, e propor sem ler é re-pesquisa de terreno andado. Custo real da lição, pago pelo lab `STV`: ~2 meses tratando como inédito o que já era claim confirmado do próprio projeto (`LT-008`; ausência de precedente não prova originalidade, §17).

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
