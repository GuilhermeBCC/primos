---
id: T-095
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-095
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
classe: pesquisa
prioridade: 0
criterio_de_morte: Quatro ramos pre-registrados, e tres deles sao RESULTADO, nao fracasso. (a) FALHA DE INSTRUMENTO: se a contagem exata de c_3 divergir de p(p-1)(p-5)/48 em QUALQUER primo medido, a implementacao esta errada e nada mais na entrega vale - a tarefa falha e reporta a divergencia. (b) A ANCORA CAI: se o ansatz NAO fechar para k=3 ou k=4, a cadeia inteira de OP-107 cai junto com ela, e isso e o desfecho a registrar. (c) O FALSIFICADOR E FALSO: se o ansatz FECHAR para k=5 ou k=6, a afirmacao de inconsistencia de OP-107 nao procede. (d) TAUTOLOGIA: se qualquer polinomio candidato continuar valendo avaliado em p NAO-primo, ele e identidade formal vazia e o ajuste correspondente e descartado - foi o erro que matou o lab c7 (R-13/P-016). Falha formal distinta, que NAO e nenhum dos quatro: se a contagem exata de c_6 nao alcancar nem os 21 primos p <= 200, a tarefa devolve por orcamento em vez de ajustar sobre amostra que ela mesma nao declarou suficiente.
criado_em: 2026-08-21T18:18:19.837Z
atualizado_em: 2026-08-21T23:26:31.691Z
---

# T-095 — executar neste repositorio o falsificador do ansatz de Jacobi para c_k(P_p), k=3..6, que OP-107 relata e nao pode verificar

## Objetivo

Decidir, por contagem exata de cliques no proprio repositorio, se o ANSATZ DE JACOBI se sustenta: para p = 1 mod 4 com p = a^2 + b^2, a quantidade normalizada c_k(P_p)/(p(p-1)) e polinomio em (p, a)? O relatorio externo de OP-107 afirma que ele FECHA para k=3 e k=4 e e INCONSISTENTE para k=5 (22 equacoes em excesso) e k=6 (13). Essa e a unica perna de OP-107 que nao depende de artefato externo nenhum: contar clique em grafo de Paley e reimplementavel do zero, e e exatamente o que RC-T-055 mede como "falsificador executado que ninguem nesta cadeia executou". Esta tarefa executa.

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-21 ("empurrar o carro-chefe"), sobre a perna verificavel de OP-107.
CONTEXTO QUE JUSTIFICA A PRIORIDADE: LAB-SATO-TATE-VERTICAL-CLIQUES e Tier 1 do projeto e nao recebe
tarefa de CIENCIA desde que existe na camada nova - as 12 tarefas ja ligadas a ele (T-001, T-016..T-020,
T-027..T-031, T-037..T-041, T-051) foram TODAS migracao/plataforma, que o proprio lab.md declara nao ser
pesquisa do objeto. Esta e a primeira que toca o objeto.

O QUE FAZER, na ordem:

1. CONTAGEM EXATA, implementacao propria. Construa P_p (vertices Z/p, u~v se u-v e residuo quadratico)
e conte c_k para k=3..6, para todo primo p = 1 mod 4 na faixa alcancada. Nao reuse numero de
exploratorio_c6/ nem do relatorio externo: eles sao R1-R2 COM RETRATACOES e o README do lab manda cita-los
como hipotese, nunca como valor. Contagem por bitset com recursao sobre vizinhanca comum de indice
crescente e suficiente; c_6 e o gargalo, entao C++ ou equivalente.

2. PORTAO DE INSTRUMENTO, antes de qualquer ajuste. c_3 tem forma fechada classica p(p-1)(p-5)/48.
Confira em TODOS os primos medidos. Ja conferido nesta sessao para p = 13, 17, 29, 37, 41 e 53 (bate nos
seis); reconfira, nao presuma. Se divergir em um so primo, e o ramo (a) do criterio de morte.

3. FAIXA. Minimo exigido: todo p = 1 mod 4 com p <= 200 (sao 21 primos) para k=3..6. Alvo: p <= 409
(39 primos), que e a faixa que o relatorio externo declara ter usado - ele diz 38, e a diferenca de um
e para reconciliar e nao para ignorar (p=5 tem c_3=0 e pode ser o excluido). DECLARE a faixa que voce de
fato alcancou e o custo, por k. Faixa menor que a declarada nao e defeito; faixa nao declarada e.

4. AJUSTE E CONTAGEM DE EQUACOES. Para cada k, normalize p = a^2 + b^2 com a impar e sinal fixado por
convencao DECLARADA ANTES de olhar o resultado (a = 1 mod 4 e a escolha usual; qualquer uma serve, desde
que escrita antes). Monte a base de monomios em (p, a) que voce vai testar e diga QUANTOS monomios sao
e QUANTAS equacoes voce tem: "22 em excesso" e "13 em excesso" so significam alguma coisa contra um
numero de monomios declarado. Reporte o sistema como sobredeterminado ou nao.

5. GATE DE TAUTOLOGIA - OBRIGATORIO, e vem ANTES de escrever qualquer conclusao. Toda formula candidata
que fechar tem de ser avaliada em p NAO-PRIMO. Se continuar valendo, e identidade polinomial vazia: nao
codifica simbolo de Legendre nem traco de Frobenius, e vai para o ramo (d). A ferramenta esta em
`legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js` e roda com
`node <caminho> <arquivo.json>`; o cabecalho dela explica por que validacao out-of-sample NAO protege
contra este erro (a formula c7 de 2026-06-01 acertou 35 primos, incluindo 5 predicoes cegas, e era vazia).

ENTRADAS POR CAMINHO: `research/labs/sato-tate-vertical-cliques/lab.md` (objeto, o que o lab NAO e, e as
tecnicas ja descartadas - leia a secao inteira antes de comecar);
`research/oportunidades/OP-107-c6-do-lab-paley-reduzido-a-um-unico-lema-nomeado-momentos-to.md`;
`legacy/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md` (por que c6/W3 esta
bloqueada; a linha 61 ja enuncia a hipotese de genero 2);
`legacy/brain/REGISTRY.md` linhas de C-074 (c_4 via somas de Jacobi) e C-075 (c_5 via Frobenius de curvas
de Legendre) - as duas formulas ja confirmadas, que sao o teste independente do seu ajuste;
`legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js`.

PRECEDENCIA, e nao pule: Evans-Pulham-Sheehan 1981 ja tem K4 em grafo de Paley. K5+ segue aberto na
literatura. Esta tarefa NAO reivindica novidade sobre k=3 ou k=4 - ela os usa como ancora justamente
porque sao conhecidos. Ausencia de precedente nao prova originalidade (MANIFESTO principio 9).

O QUE NAO FAZER: nao promover claim e nao classificar; nao escrever em `legacy/` nem em
`research/linhagens/`; nao tocar em RC-T-050 nem em T-050; nao usar valor de `exploratorio_c6/` como
evidencia sem revalidar; nao reivindicar nada sobre c_6 ter ou nao ter forma fechada - o relatorio
externo declara `no_verified_path` RELATIVO AO CORPUS QUE ELE MESMO DECLAROU, e isso nao e evidencia de
inexistencia (a cautela de redacao de OP-107 e explicita nisto e vale aqui); nao escrever "falta so um
passo", que mede a forma da ignorancia e nao a direcao.

SAIDAS, tudo na propria outbox: `outbox/resultado.md` com a tabela de c_3..c_6 por primo, a faixa
alcancada, a convencao de sinal de `a` declarada antes do ajuste, a contagem monomios-vs-equacoes por k,
o veredito por ramo do criterio de morte, e a saida do gate de tautologia. Codigo e saida bruta em
`outbox/` tambem, para o negativo (ou o positivo) ser regeneravel por terceiro.
