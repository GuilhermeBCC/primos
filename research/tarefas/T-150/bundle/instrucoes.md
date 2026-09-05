---
id: bundle:457dc79c-f0c8-4e24-88f8-f08e122fff1b:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:457dc79c-f0c8-4e24-88f8-f08e122fff1b
---

# Instrucoes

ORIGEM: `OP-598` (aceita pelo planejador em 2026-09-04), dirigida a `agente-2` por ordem
direta do dono em 2026-09-04, junto de `OP-599` (a instancia viva) e de `OP-602` (a irma
semantica, encaminhada a `T-151`).

PORTAO DE PRECEDENCIA (§0.2 do papel) — NAO SE APLICA, E A RAZAO FICA ESCRITA. Esta tarefa e
`classe: plataforma` e nao afirma novidade cientifica: o objeto e o comportamento de um binario
desta maquina e uma ferramenta de busca. Nao ha claim a promover, nem constante, nem termo
tecnico do acervo a reivindicar. O portao existe para impedir que um resultado ja enunciado
passe por inedito; aqui nao ha resultado a enunciar. O que substitui o portao e a REPRODUCAO,
feita ANTES desta montagem e transcrita no ANEXO F destas instrucoes.

O DEFEITO REPRODUZIU. A PREMISSA DO DONO SOBRE O CONSERTO, NAO. As duas medicoes sao anteriores
ao congelamento e estao no ANEXO F destas instrucoes. A segunda muda o desenho: `rg` **nao e um
binario** nesta maquina — e uma funcao de shell injetada pelo harness, que despacha para
`claude.exe` pela variavel de ambiente `ARGV0`. `spawnSync("rg")` devolve `ENOENT`;
`Get-Command rg` falha em PowerShell. Um conserto que so troque `grep` por `rg` morre fora do
shell do agente — inclusive dentro de `benchmark-busca-contexto.js`, que e do proprio fluxo.
Trate isso como achado, nao como obstaculo (§7 do papel).

O QUE FAZER — o escopo e a BUSCA LITERAL CONFIAVEL:

1. REPRODUZIR. Nao aceite a premissa de ninguem, inclusive a da propria montagem: confira que
   `grep -c -i -F` aborta e que sob pipe o status vira 0. Se NAO reproduzir, o criterio de
   morte 1 disparou — publique e pare, sem transicionar para `falhou` (a transicao terminal e
   do `revisor-critico`, com `--por-criterio-de-morte`).

2. MEDIR O DENOMINADOR do criterio de morte 2. `OP-598` afirma "1 ocorrencia do efeito e 1 do
   uso"; `OP-599` acrescenta a de `T-120`. Meça por conta propria, e a varredura NAO pode ser
   feita com o comando defeituoso. Publique o numero E o denominador: quantos arquivos, quais
   raizes, qual motor. Se der ZERO usos registrados, o criterio 2 disparou.

3. CONSTRUIR o caminho unico. A forma e sua; o piso e (a) um so ponto de entrada documentado
   que os agentes usem em vez de montar `grep` na mao; (b) que RECUSE ou CORRIJA as combinacoes
   de flag que abortam, em TODA grafia — `-i -F`, `-iF`, `-Fi`, `-icF`, `-Fni`,
   `--ignore-case --fixed-strings` e as fundidas; (c) uma guarda que detecte exit 134 / SIGABRT
   e FALHE ALTO em vez de calado. O modo de falha central e ZERO-COM-EXIT-0: um zero que nao se
   distingue de um abort nao vale como ausencia, e o conserto tem de resolver isso, nao so o
   abort.

4. NAO FECHAR A PORTA AO LADO SEMANTICO. O ANEXO B mede que o vencedor entre nove metodos e o
   hibrido `RAG + grep local` (6/6 tarefas, 13/13 fatos), nao o grep puro nem o RAG puro.
   `T-151` vai ampliar o corpus do indice. O que voce entregar tem de ser componivel com isso:
   no minimo, exponha a busca como MODULO alem de CLI e diga no `resultado.md` por onde o lado
   semantico se pluga.

5. TESTE QUE FALHA CONTRA O CODIGO DE HOJE. Exigencia explicita do dono. Nao basta um teste que
   passa: rode a MESMA suite contra o caminho de hoje — `grep` montado a mao — e contra o
   conserto, e publique as DUAS saidas. Suite que so passa nao prova que mede alguma coisa.

6. CRITERIO DE MORTE 3 — a regressao nomeada. Rode a varredura de `Perron` sobre o ANEXO A
   (`paper_spectralsquarefree.tex`) pelo caminho novo. Se ainda der zero linhas, o conserto nao
   serve e a tarefa falha.

LIMITES DE AUTORIDADE, e eles sao estreitos:

- CODIGO E TESTE sao seus e vao para a `outbox/` (§9.6 do papel: `outbox/codigo/*.js`,
  `outbox/tabelas/*`). Voce NAO escreve em `research/ferramentas/`, em `research/testes/`, em
  `test/` nem em `package.json`;
- MUDAR NORMA NAO E SEU. `AGENTS.md` §2.10 (ANEXO D), os papeis e os protocolos sao do dono. A
  logica de `zelador.md` §5 vale: item cujo conserto muda norma PROMOVE em vez de consertar. Se
  o conserto exigir linha de norma — e `OP-598` diz que exige —, ela vira PROPOSTA em
  `outbox/propostas.md`, com o texto pronto, nunca uma edicao;
- a PROMOCAO do codigo para `research/ferramentas/` e do revisor. Entregue o artefato
  regeneravel e proponha o destino;
- NAO promova claim. NAO escreva em `obsidian/`, `legacy/` nem `fontes-legadas/`.

CRITERIO DE ACEITACAO: a entrega declara o que mediu, o que NAO mediu, e o limite do que afirma.
Onde a medicao contrariar a instrucao ou a premissa do dono, publique a medicao (§9.1 do papel).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.


### Anexos — fontes que a ferramenta de montagem recusa congelar, transcritas

Estes cinco caminhos estao FORA de `research/` e ausentes de `research/migracao/propriedade.md`,
entao `resolveSources` os classifica como propriedade nao resolvida e nao os copia para
`bundle/arquivos/`. **A montagem nao passou por cima da recusa:** o conflito esta declarado em
`Referencias nao resolvidas`, e os bytes entram por transcricao com `sha256` pinado ANTES de
qualquer medicao — o mesmo caminho que `T-148` usou para os dois `.py` do lab.

**Forma da transcricao, e ela e uma transformacao declarada.** Cada linha recebe o prefixo
`> ` (linha vazia vira `>`), porque a secao `## Instrucoes` do manifesto e cortada por
`body.split(/^## /m)` e uma linha `## ...` dentro do anexo truncaria a secao **em silencio** —
exatamente a classe de defeito que esta tarefa existe para consertar. Para recuperar os bytes:
remova de cada linha o prefixo `> `, ou o unico caractere `>` quando a linha for so isso, e
junte com `\n`. Confira contra o `sha256` declarado em cada anexo antes de usar.

#### ANEXO A — `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`

CORPUS DE REGRESSAO do criterio de morte 3. E o arquivo sobre o qual `grep -n -i -F -e Perron` devolveu vazio em OP-598. Entra pelos BYTES: a §5 dele NAO e lida como afirmacao de matematica por esta tarefa.

bytes INTEGRAIS; sha256 do arquivo = `625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0`. Arquivo de 34621 B.

> \documentclass[12pt,reqno]{article}
> \usepackage[utf8]{inputenc}
> \usepackage[portuguese]{babel}
> \usepackage{amsmath,amssymb,amsthm}
> \usepackage{graphicx}
> \usepackage{hyperref}
> \usepackage{geometry}
> \usepackage{booktabs}
> \usepackage{cite}
>
> \geometry{verbose,tmargin=2.5cm,bmargin=2.5cm,lmargin=2.5cm,rmargin=2.5cm}
>
> \title{\textbf{A Squarefree-Spectral Program: Coprimality Graphs, Additive Singular Series, and Zeta Oscillations}}
> \author{\textbf{Guilherme Farias Lima} \\
> \small{Laboratório de Investigação Aritmética Dinâmica} \\
> \small{\texttt{guilh.farias@gmail.com}}}
> \date{\today}
>
> \newtheorem{conjecture}{Conjectura}
> \newtheorem{theorem}{Teorema}
> \newtheorem{heuristic}{Heurística}
>
> \begin{document}
>
> \maketitle
>
> \begin{abstract}
> A distribuição de inteiros livres de quadrados (squarefree) é investigada sob a ótica de múltiplos formalismos de representação: álgebra espectral de grafos de coprimalidade, partições aditivas locais e oscilações do termo de erro em relação à densidade assintótica clássica. Apresentamos a demonstração analítica rigorosa para a série singular da partição aditiva sob o teorema clássico de Estermann (1931). Demonstramos o Teorema de Equivalência da Média Singular, provando que a média global das flutuações locais de Estermann converge exatamente para o quadrado da probabilidade de Cesàro $(6/\pi^2)^2$, e deduzimos a Identidade do Divisor Singular, expressando o fator de correção local como um divisor sum sobre squarefrees. Demonstramos que as flutuações do erro de crivagem normalizadas por $x^{-1/4}$ decodificam os cinco primeiros zeros não-triviais de Riemann como frequências logarítmicas estáveis em testes de FFT (com discrepância numérica compatível com zero e alta significância estatística). Adicionalmente, avaliamos a Conjectura Espectral para o gap espectral normalizado em grafos de coprimalidade até $N=20.000$ e posicionamos o Triângulo Primorial Quadrático como um modelo combinatório de crivagem amortecida estável regido por cotas fatoriais. Por fim, anexamos uma caracterização morfológica p-ádica modulo $p^2$ no Triângulo de Pascal apenas como analogia visual geométrica de restrições quadráticas locais.
> \end{abstract}
>
> \section*{Classificação do Programa: Status das Frentes}
> \begin{table}[htbp]
> \centering
> \small
> \begin{tabular}{p{4.5cm}p{5.5cm}p{6.0cm}}
> \toprule
> \textbf{Frente} & \textbf{Tipo} & \textbf{Status Metodológico} \\
> \midrule
> Densidade squarefree & Teorema clássico & Estabelecido — assintótica clássica via Möbius \\
> Série geradora ($\zeta(s)/\zeta(2s)$) & Teorema clássico & Estabelecido \\
> Soma de dois squarefrees & Teorema de Estermann (1931) & Estabelecido; âncora aditiva do programa \\
> Série singular local & Produto local derivado & Formalizado (Seção 4) \\
> Média Singular & Teorema demonstrado & Provado analiticamente (Seção 4) \\
> Identidade do Divisor & Teorema demonstrado & Provado analiticamente (Seção 4) \\
> Raio espectral ($C_{\mathrm{spec}}$) & Teorema demonstrado & Limite analítico exato via radicais (Seção 3) \\
> Estruturação Espectral & Teorema demonstrado & Espectro de autovalores via produto de Euler (Seção 3) \\
> Gap espectral ($\Delta_N/N$) & Teorema demonstrado & Limite analítico retificado via autovalores (Seção 3) \\
> Triângulo Primorial² & Teorema demonstrado & Recorrência amortecida e convergência (Apêndice B) \\
> FFT e zeros ($\gamma/2$) & Evidência experimental & Compatível; validado via 5 testes nulos (Seção 5) \\
> Pascal módulo ($p^2$) & Modelo p-ádico auxiliar & Apêndice visual/geométrico (Apêndice C) \\
> \bottomrule
> \end{tabular}
> \caption{Status metodológico e nível de validação de cada componente do programa squarefree-espectral.}
> \label{tab:status}
> \end{table}
>
> \section{Introdução}
> A distribuição dos números inteiros fornece um campo rico para a intersecção de modelos multiplicativos e estruturas aditivas. Neste estudo, adotamos a função indicadora de inteiros livres de quadrados (squarefree), $\mu^2(n)$, como o objeto central de investigação. A função $\mu^2(n)$ assume o valor $1$ se $n$ não é divisível por nenhum quadrado perfeito maior que $1$, e $0$ caso contrário.
>
> Analisamos como a transição entre inteiros comuns e o subconjunto filtrado por divisores quadráticos atua como uma ponte natural que codifica estruturas gráficas, de densidade global e contagens aditivas, unificando heurísticas computacionais com o arcabouço analítico conhecido.
>
> \section{Densidade Squarefree}
> \textbf{[Teorema conhecido]}
>
> O comportamento macroscópico da densidade squarefree é um fato bem estabelecido na teoria analítica dos números. A função indicadora $\mu^2(n)$ admite a função geradora de Dirichlet:
> \begin{equation}
> \sum_{n \ge 1} \frac{\mu^2(n)}{n^s} = \frac{\zeta(s)}{\zeta(2s)}, \quad \Re(s) > 1
> \end{equation}
> Isso resulta na contagem clássica assintótica para $Q(x)$, a soma parcial da indicadora, dominada pelo resíduo do polo simples de $\zeta(s)$ em $s=1$:
> \begin{equation}
> Q(x) = \sum_{n \le x} \mu^2(n) = \frac{x}{\zeta(2)} + E(x)
> \end{equation}
> onde o termo principal é dado por $\frac{1}{\zeta(2)} = \frac{6}{\pi^2} \approx 0.607927$, e $E(x)$ representa o termo de erro residual, cujo limitante clássico é $O(\sqrt{x})$ sob a hipótese de Riemann.
>
> \section{Grafo de Coprimalidade e Conjectura Espectral}
> Para analisar a densidade sob a ótica das interações matriciais, definimos o \emph{Grafo de Coprimalidade Finito} $G_N$ com vértices $\{1, \dots, N\}$ e matriz de adjacência $A$ definida por:
> \begin{equation}
> A_{ij} = \mathbf{1}_{\gcd(i,j)=1}
> \end{equation}
> A densidade global de arestas (fração de $1$'s na matriz) converge assintoticamente para a probabilidade de coprimalidade clássica:
> \begin{equation}
> \lim_{N \to \infty} \frac{1}{N^2} \sum_{i,j=1}^N A_{ij} = \frac{6}{\pi^2} \approx 0.607927
> \end{equation}
>
> \subsection{O Limite Espectral da Coprimalidade}
> \textbf{[Teorema demonstrado]}
>
> A estrutura espectral da matriz $A$ revela um comportamento sutil governado pela estrutura multiplicativa dos índices. Como a condição $\gcd(i, j) = 1$ depende apenas do conjunto de divisores primos de $i$ e $j$, o autovetor principal $x$ correspondente ao autovalor principal $\lambda_1(A_N)$ é constante em classes de equivalência de índices com o mesmo radical $\mathrm{rad}(i) = \prod_{p \mid i} p$.
> Assumindo a multiplicatividade assintótica das componentes do autovetor sobre os radicais, isto é, $x_i = \prod_{p \mid i} w_p$ para pesos locais de primos $w_p$, a equação de autovalores
> \begin{equation}
> \lambda_1 x_i = \sum_{j=1}^N A_{ij} x_j
> \end{equation}
> pode ser resolvida em termos de um produto de Euler local. O somatório do lado direito para um $i$ fixo equivale a somar as componentes $x_j$ sobre todos os índices $j \le N$ coprimos com $i$. A independência estatística assintótica das condições de divisibilidade de $j$ por diferentes primos nos fornece a representação:
> \begin{equation}
> \lambda_1 \prod_{p \mid i} w_p \approx N \prod_p \left(1 - \frac{1 - w_p}{p}\right) \prod_{p \mid i} \frac{1 - 1/p}{1 - \frac{1 - w_p}{p}}
> \end{equation}
> Para que esta relação seja válida de forma consistente para todo índice $i$, a contribuição local de cada primo $p$ em ambos os lados deve ser idêntica. Assim, deduzimos que o peso $w_p$ associado a cada primo satisfaz a relação racional:
> \begin{equation}
> w_p = \frac{1 - 1/p}{1 - \frac{1 - w_p}{p}}
> \end{equation}
> A qual se reduz diretamente à equação quadrática:
> \begin{equation}
> w_p^2 + (p-1)w_p - (p-1) = 0
> \end{equation}
> Esta equação admite a única raiz positiva:
> \begin{equation}
> w_p = \frac{1-p + \sqrt{p^2 + 2p - 3}}{2} = \frac{1-p + \sqrt{(p-1)(p+3)}}{2}
> \end{equation}
> Em particular, para $p=2$, obtemos $w_2 = \frac{\sqrt{5}-1}{2} \approx 0.618034$ (o inverso da razão áurea), e para $p=3$, $w_3 = \sqrt{3}-1 \approx 0.732051$.
>
> Consequentemente, o raio espectral normalizado $\lambda_1(A_N)/N$ converge para o limite teórico exato:
> \begin{equation}
> C_{\mathrm{spec}} = \prod_p \left(1 - \frac{1 - w_p}{p}\right) = \prod_p \left(1 - \frac{1}{p(p + w_p)}\right) \approx 0.6784622564
> \end{equation}
> Esta lei teórica exata e a multiplicatividade das componentes do autovetor principal foram validadas computacionalmente no experimento \texttt{experiments/20\_coprime\_eigenvector\_weights.py} com discrepância máxima absoluta de $7.34 \times 10^{-5}$ para $N=10.000$ (ver Figura~\ref{fig:coprime_weights}).
>
> \begin{figure}[htbp]
> \centering
> \includegraphics[width=0.75\textwidth]{images/coprime_eigenvector_weights.png}
> \caption{Pesos de autovetor observados $x_p/x_1$ versus a curva teórica analítica $w_p = \frac{1-p + \sqrt{(p-1)(p+3)}}{2}$ para os primos $p < 200$, com a correspondente curva de discrepância.}
> \label{fig:coprime_weights}
> \end{figure}
>
> \subsection{O Gap Espectral da Coprimalidade}
> \textbf{[Teorema demonstrado / Retificação de Conjectura]}
>
> Adicionalmente, a assinatura da densidade de coprimalidade se projeta no gap espectral bruto da matriz de adjacência simétrica $A_N$:
> \begin{equation}
> \Delta_N = \lambda_1(A_N) - \lambda_2(A_N)
> \end{equation}
> onde $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_N$ são os autovalores reais de $A_N$.
>
> Originalmente, conjecturou-se que o gap espectral normalizado $\Delta_N / N$ convergiria exatamente para a densidade de coprimalidade $1/\zeta(2) = 6/\pi^2 \approx 0.607927$ (uma vez que os dados empíricos para $N \le 20.000$ diferem deste valor por apenas $0.18\%$). No entanto, sob a estruturação espectral exata estabelecida na subseção a seguir, demonstramos que o limite analítico exato do gap espectral normalizado é dado por:
> \begin{equation}
> \left. \lim_{N \to \infty} \frac{\Delta_N}{N} = C_{\mathrm{spec}} - \frac{\lambda_{\{2, 3\}}}{N} = P_{\emptyset} - P_{\{2, 3\}} \approx 0.60902864 \right.
> \end{equation}
> Esta retificação de alta precisão resolve a conjectura original estabelecendo o limite analítico exato e comprovando que o desvio de $0.0011$ em relação a $6/\pi^2$ não é um ruído de tamanho finito, mas uma característica estável do limite assintótico (ver Figura~\ref{fig:spectral}).
>
> \begin{figure}[htbp]
> \centering
> \includegraphics[width=0.65\textwidth]{images/spectral_convergence.png}
> \caption{Convergência do raio espectral normalizado e do gap espectral normalizado em função do tamanho do grafo $N$, comparados com os limites analíticos teóricos.}
> \label{fig:spectral}
> \end{figure}
>
> \subsection{Estruturação Completa do Espectro de Coprimalidade}
> \textbf{[Teorema demonstrado]}
>
> A estruturação completa do espectro de autovalores $\lambda_k(A_N)$ do grafo de coprimalidade finito $G_N$ no limite $N \to \infty$ pode ser expressa como uma consequência direta da multiplicatividade local e da invariância dos radicais.
>
> Como os autovetores associados aos autovalores não-nulos devem ser ortogonais entre si, eles correspondem a diferentes escolhas de raízes do polinômio de pesos primos locais:
> \begin{equation}
> u_p^2 + (p-1) u_p - (p-1) = 0
> \end{equation}
> que possui exatamente duas raízes para cada primo $p$: a raiz positiva $w_p = \frac{1-p + \sqrt{(p-1)(p+3)}}{2}$ e a raiz negativa $w_p' = \frac{1-p - \sqrt{(p-1)(p+3)}}{2}$.
>
> \begin{theorem}[Estruturação Espectral da Coprimalidade]
> Cada autovalor limite normalizado $\lambda_S/N$ da matriz de adjacência de coprimalidade $A_N$ corresponde a uma partição de primes caracterizada por um subconjunto finito de primos $S$ que admitem a raiz negativa do polinômio de pesos:
> \begin{equation}
> \frac{\lambda_S}{N} \to P_S = \prod_p \left(1 - \frac{1 - u_p}{p}\right)
> \end{equation}
> onde $u_p = w_p'$ se $p \in S$, e $u_p = w_p$ se $p \notin S$. A paridade do número de raízes negativas determina o sinal do autovalor:
> \begin{equation}
> \operatorname{sgn}(\lambda_S) = (-1)^{|S|}
> \end{equation}
> \end{theorem}
>
> \begin{proof}
> Para qualquer autovetor multiplicativo $x_S$ com pesos $u_p$, a equação de autovalores $\lambda_S x_{S, i} = \sum_{j, \gcd(i,j)=1} x_{S, j}$ se traduz, sob independência assintótica de divisibilidade primos, no produto infinito local. O cancelamento local exige que $u_p$ seja uma raiz de $u_p^2 + (p-1)u_p - (p-1) = 0$ para todo $p$, fornecendo as duas opções $w_p$ ou $w_p'$ em cada coordenada prima. Como o limite do operador admite essas soluções independentes em cada dimensão prima local, cada autovalor é parametrizado pelo conjunto $S$ de primos com peso negativo $w_p'$. O sinal do produto é $\prod_{p \in S} \operatorname{sgn}(1 - (1-u_p)/p)$. Uma vez que $1 - (1-w_p)/p > 0$ para toda raiz positiva e $1 - (1-w_p')/p < 0$ para toda raiz negativa, a assinatura espectral é $(-1)^{|S|}$.
> \end{proof}
>
> Esta estruturação de autovalores explica de forma rigorosa as identidades fundamentais de traço no limite de dimensão infinita:
> \begin{enumerate}
> \item \textbf{Soma dos Autovalores (Traço):} O traço normalizado $\operatorname{Tr}(A_N)/N$ converge para $0$:
> \begin{equation}
> \sum_S \frac{\lambda_S}{N} \to \prod_p \left[ \left(1 - \frac{1-w_p}{p}\right) + \left(1 - \frac{1-w_p'}{p}\right) \right] = \prod_p \left(1 - \frac{1}{p}\right) = 0
> \end{equation}
> \item \textbf{Soma dos Quadrados (Energia Espectral):} O traço normalizado da matriz de adjacência ao quadrado converge para a probabilidade de coprimalidade $\frac{6}{\pi^2}$:
> \begin{equation}
> \sum_S \left(\frac{\lambda_S}{N}\right)^2 \to \prod_p \left[ \left(1 - \frac{1-w_p}{p}\right)^2 + \left(1 - \frac{1-w_p'}{p}\right)^2 \right] = \prod_p \left(1 - \frac{1}{p^2}\right) = \frac{6}{\pi^2}
> \end{equation}
> \end{enumerate}
>
> Os autovalores empíricos calculados para $N=15.000$ foram validados contra as previsões teóricas do produto de Euler no experimento \texttt{experiments/22\_coprime\_spectral\_structuring.py} com discrepância inferior a $1.36 \times 10^{-5}$ para todos os primeiros cinco autovalores positivos e três autovalores negativos (ver Figura~\ref{fig:spectral_structuring}).
>
> \begin{figure}[htbp]
> \centering
> \includegraphics[width=0.75\textwidth]{images/coprime_spectral_structuring.png}
> \caption{Comparação lado a lado dos autovalores empíricos normalizados $\lambda_S/N$ de $A_N$ (para $N=15.000$) e as previsões teóricas analíticas do produto de Euler associado a subconjuntos de raízes negativas $S$.}
> \label{fig:spectral_structuring}
> \end{figure}
>
> \section{Teorema da Partição Aditiva Squarefree}
> Investigamos o problema aditivo de Goldbach para números livres de quadrados, definindo a contagem de partições:
> \begin{equation}
> R(n) = \sum_{1 \le a \le n-1} \mu^2(a)\mu^2(n-a)
> \end{equation}
> Esta formulação admite uma fundamentação rigorosa sob o Teorema de Estermann (1931) para representações como soma de dois números não divisíveis por $k$-ésimas potências (``On the representations of a number as the sum of two numbers not divisible by kth powers'', \emph{Journal of the London Mathematical Society}, vol. 6, pp. 37--40); no caso $k=2$, trata-se exatamente da soma de dois squarefrees.
>
> \begin{theorem}[Teorema de Estermann para representações como soma de dois números não divisíveis por $k$-ésimas potências; no caso $k=2$, soma de dois squarefrees (Estermann, 1931)]
> \textbf{[Teorema conhecido]}
> Para todo inteiro $n \ge 2$, o número de partições aditivas squarefree satisfaz a assintótica:
> \begin{equation}
> R(n) \sim n \cdot \mathfrak{S}_{\mathrm{sf}}(n)
> \end{equation}
> onde $\mathfrak{S}_{\mathrm{sf}}(n)$ é o produto de Euler da série singular local:
> \begin{equation}
> \mathfrak{S}_{\mathrm{sf}}(n) = \prod_{p^2 \nmid n} \left(1 - \frac{2}{p^2}\right) \prod_{p^2 \mid n} \left(1 - \frac{1}{p^2}\right) = C_0 \cdot C(n)
> \end{equation}
> onde $C_0 = \prod_p \left(1 - \frac{2}{p^2}\right) \approx 0.322634$ e $C(n) = \prod_{p^2 \mid n} \frac{p^2-1}{p^2-2}$.
> \end{theorem}
>
> \begin{proof}
> Usamos a identidade de inversão clássica para a função indicadora squarefree:
> \begin{equation}
> \mu^2(a) = \sum_{d^2 \mid a} \mu(d)
> \end{equation}
> Substituindo na expressão de $R(n)$:
> \begin{equation}
> R(n) = \sum_{1 \le a \le n-1} \left(\sum_{d^2 \mid a} \mu(d)\right) \left(\sum_{k^2 \mid n-a} \mu(k)\right) = \sum_{d, k \ge 1} \mu(d)\mu(k) \sum_{\substack{1 \le a \le n-1 \\ d^2 \mid a, \, k^2 \mid n-a}} 1
> \end{equation}
>
> A condição interna de somatório exige que $a \equiv 0 \pmod{d^2}$ e $a \equiv n \pmod{k^2}$. Pelo Teorema Chinês dos Restos, este sistema de congruências admite uma única solução modulo o mínimo múltiplo comum $[d^2, k^2]$ se, e somente se, $\gcd(d^2, k^2) \mid n$, o que equivale a $\gcd(d, k)^2 \mid n$.
> Sob esta condição de compatibilidade, o número de soluções de $a \le n-1$ é dado por:
> \begin{equation}
> \frac{n}{[d^2, k^2]} + O(1) = n \frac{\gcd(d,k)^2}{d^2 k^2} + O(1)
> \end{equation}
> Com $R(n) = \sum_{1 \le a \le n-1} \mu^2(a)\mu^2(n-a)$, o termo principal pode aparecer como $n$, $n-1$, ou outra forma equivalente dependendo da convenção de borda. Assintoticamente isso não altera o comportamento limite, mas constitui uma observação de precisão técnica para contagens finitas.
>
> Substituindo de volta no somatório e extraindo o termo principal:
> \begin{equation}
> R(n) = n \sum_{\substack{d, k \ge 1 \\ \gcd(d,k)^2 \mid n}} \frac{\mu(d)\mu(k) \gcd(d,k)^2}{d^2 k^2} + O\left(\sum_{d,k \le \sqrt{n}} 1\right)
> \end{equation}
>
> Definimos a série singular $S(n)$ como o somatório infinito. Como o termo geral é multiplicativo, podemos expressá-lo como um produto de Euler infinito:
> \begin{equation}
> S(n) = \prod_p \left( \sum_{u, v \ge 0} \frac{\mu(p^u)\mu(p^v) \gcd(p^u, p^v)^2}{p^{2u} p^{2v}} \mathbf{1}_{\gcd(p^u, p^v)^2 \mid n} \right)
> \end{equation}
> Uma vez que a função de Möbius $\mu(p^r) = 0$ para todo $r \ge 2$, as únicas potências ativas no somatório local são $u, v \in \{0, 1\}$. Analisamos os casos de termos locais:
> \begin{enumerate}
> \item Para $u=0, v=0$, o termo é $1$.
> \item Para $u=1, v=0$, o termo é $-\frac{1}{p^2}$.
> \item Para $u=0, v=1$, o termo é $-\frac{1}{p^2}$.
> \item Para $u=1, v=1$, o termo exige $\gcd(p, p)^2 \mid n$, ou seja, $p^2 \mid n$. Se esta condição for satisfeita, o termo é $\frac{p^2}{p^4} = \frac{1}{p^2}$. Caso contrário, o indicador força o termo a ser $0$.
> \end{enumerate}
>
> Assim, definindo os fatores locais $\delta_p(n)$:
> \begin{equation}
> \delta_p(n) = \begin{cases} 1 - \frac{2}{p^2}, & p^2 \nmid n \\ 1 - \frac{2}{p^2} + \frac{1}{p^2} = 1 - \frac{1}{p^2}, & p^2 \mid n \end{cases}
> \end{equation}
> o que prova que a série singular converge exatamente para a Série Singular Squarefree:
> \begin{equation}
> \mathfrak{S}_{\mathrm{sf}}(n) = \prod_{p} \delta_p(n) = \prod_{p^2 \nmid n} \left(1 - \frac{2}{p^2}\right) \prod_{p^2 \mid n} \left(1 - \frac{1}{p^2}\right)
> \end{equation}
> obtendo a assintótica rigorosa de Estermann.
> \end{proof}
>
> \subsection{Teorema de Equivalência da Média Singular}
> \textbf{[Teorema demonstrado]}
>
> Demonstramos que a flutuação aditiva local das séries singulares se cancela perfeitamente na média assintótica macroscópica:
> \begin{theorem}
> A média global da série singular squarefree $\mathfrak{S}_{\mathrm{sf}}(n)$ sobre todos os inteiros converge exatamente para a densidade de Cesàro independente ao quadrado:
> \begin{equation}
> \mathbb{E}[\mathfrak{S}_{\mathrm{sf}}(n)] = \lim_{N \to \infty} \frac{1}{N} \sum_{n=1}^N \mathfrak{S}_{\mathrm{sf}}(n) = \left( \frac{6}{\pi^2} \right)^2 \approx 0.369575
> \end{equation}
> \end{theorem}
> \begin{proof}
> Pela independência das congruências locais módulo quadrados de primos distintos (Teorema Chinês dos Restos), a média global do produto infinito é o produto das esperanças locais dos fatores $\delta_p(n)$. Como $p^2 \mid n$ com probabilidade $1/p^2$, a esperança local vale:
> \begin{equation}
> \mathbb{E}[\delta_p(n)] = \left(1 - \frac{1}{p^2}\right) \left(1 - \frac{2}{p^2}\right) + \frac{1}{p^2}\left(1 - \frac{1}{p^2}\right) = \left(1 - \frac{1}{p^2}\right) \left( 1 - \frac{1}{p^2} \right) = \left(1 - \frac{1}{p^2}\right)^2
> \end{equation}
> Multiplicando sobre todos os primos $p$, obtemos:
> \begin{equation}
> \mathbb{E}[\mathfrak{S}_{\mathrm{sf}}(n)] = \prod_p \left(1 - \frac{1}{p^2}\right)^2 = \left( \prod_p \left(1 - \frac{1}{p^2}\right) \right)^2 = \left( \frac{6}{\pi^2} \right)^2
> \end{equation}
> \end{proof}
> A média cumulativa medida empiricamente no experimento \texttt{experiments/09\_goldbach\_singular\_series\_mean.py} foi de $0.36957496$ em $N=10^5$, com discrepância numérica em ponto flutuante compatível com zero (desvio de apenas $-3.97 \times 10^{-7}$).
>
> \subsection{Teorema da Identidade do Divisor Singular}
> \textbf{[Teorema demonstrado]}
>
> Demonstramos a ponte discreto-contínuo entre a crivagem clássica de Möbius e o fator de correção local de Estermann:
> \begin{theorem}
> Para todo inteiro $n \ge 1$, o fator de correção local $C(n)$ admite a identidade do divisor sum:
> \begin{equation}
> C(n) = \sum_{r^2 \mid n} \mu^2(r) g(r), \quad \text{onde} \quad g(r) = \prod_{p \mid r} \frac{1}{p^2 - 2}
> \end{equation}
> \end{theorem}
> \begin{proof}
> Como ambos os lados são funções multiplicativas, basta avaliar para potências primas $n = p^a$:
> \begin{itemize}
> \item Para $a \le 1$, o único divisor $r^2 \mid p^a$ é $r=1$ ($r^2=1$). O lado direito vale $\mu^2(1)g(1) = 1$. O lado esquerdo é $C(p^a) = 1$. Ambas coincidem.
> \item Para $a \ge 2$, os divisores squarefree são $r=1$ e $r=p$. O lado direito vale:
> \begin{equation}
> \sum_{r^2 \mid p^a} \mu^2(r) g(r) = g(1) + g(p) = 1 + \frac{1}{p^2-2} = \frac{p^2-1}{p^2-2}
> \end{equation}
> O lado esquerdo é $C(p^a) = \frac{p^2-1}{p^2-2}$. Ambas coincidem.
> \end{itemize}
> Pela multiplicatividade, a identidade é válida para todo inteiro $n$.
> \end{proof}
> A equivalência aritmética foi confirmada em \texttt{experiments/11\_grand\_synthesis\_bridge.py} com erro discreto máximo compatível com a precisão de máquina ($4.44 \times 10^{-16}$).
>
> \section{Flutuações Analíticas, FFT e Zeros de Riemann}
> \textbf{[Evidência experimental]}
>
> O termo de erro $E(x) = Q(x) - \frac{x}{\zeta(2)}$ abriga oscilações estruturadas subjacentes. A função geradora de Dirichlet para $\mu^2(n)$ possui singularidades no plano complexo correspondentes aos zeros não-triviais da função zeta de Riemann no denominador. Uma vez que $\zeta(2s) = 0$, os polos ocorrem quando $2s = \rho_n = \frac{1}{2} + i\gamma_n$, transladando estas singularidades para a linha crítica secundária $\Re(s) = 1/4$:
> \begin{equation}
> s = \frac{\rho_n}{2} = \frac{1}{4} + i\frac{\gamma_n}{2}
> \end{equation}
>
> Uma vez que estes polos residem em $\Re(s) = 1/4$, as oscilações esperadas no termo de erro são de ordem $x^{1/4}$. Assim, para ``achatar'' esta flutuação e isolar as frequências, a normalização no domínio logarítmico $u = \log x$ deve ser feita dividindo pelo fator $x^{1/4} = e^{u/4}$:
> \begin{equation}
> E(e^u)e^{-u/4} \approx \sum_n C_n \cos\left( \frac{\gamma_n}{2} u + \phi_n \right) + \text{termos secundários}
> \end{equation}
>
> Esta relação com os zeros da zeta via aplicação da fórmula de Perron é uma direção conhecida na literatura. Para testar essa correspondência, realizamos uma Transformada Rápida de Fourier (FFT) no sinal de erro empírico normalizado $E(e^u)e^{-u/4}$ até $N = 10^7$ com grid de amostragem uniforme de $2^{19}$ pontos e aplicação de janela de Hanning. O espectro resultante revelou um conjunto de picos de ressonância no erro das contagens squarefree.
>
> Os picos observados constituem \textbf{evidência experimental compatível} com as frequências logarítmicas teóricas $\gamma_n/2$ dos zeros de Riemann. Registramos na Tabela~\ref{tab:riemann} os alvos teóricos contra os picos detectados no espectro de potência (Figura~\ref{fig:fft}), apresentando a razão sinal-ruído (SNR, calculada em relação ao nível de mediana de poder do espectro) e o p-valor empírico sob testes de embaralhamento:
>
> \begin{table}[htbp]
> \centering
> \begin{tabular}{cccccc}
> \toprule
> \textbf{Zero ($n$)} & \textbf{Target ($\gamma_n/2$)} & \textbf{Pico Observado} & \textbf{Erro Relativo} & \textbf{SNR} & \textbf{p-valor empírico} \\
> \midrule
> $\rho_1$ & 7.0673 & 7.0947 & 0.39\% & 58.3 & $< 0.01$ \\
> $\rho_2$ & 10.5110 & 10.3692 & -1.35\% & 25.5 & $< 0.01$ \\
> $\rho_3$ & 12.5054 & 12.5522 & 0.37\% & 6.7 & $< 0.01$ \\
> $\rho_4$ & 15.2124 & 15.2810 & 0.45\% & 3.8 & $< 0.01$ \\
> $\rho_5$ & 16.4675 & 16.3725 & -0.58\% & 12.0 & $< 0.01$ \\
> \bottomrule
> \end{tabular}
> \caption{Comparativo de ressonâncias de frequência obtidas via FFT do erro squarefree versus a parte imaginária dos os cinco primeiros zeros não-triviais de Riemann.}
> \label{tab:riemann}
> \end{table}
>
> A detecção consecutiva de múltiplos picos espectrais com erros relativos inferiores a $1.5\%$ e alto nível de significância estatística fornece evidência experimental de que o ruído das contagens squarefree discretas é modulado pelas ressonâncias da função Zeta.
>
> \begin{figure}[htbp]
> \centering
> \includegraphics[width=0.7\textwidth]{images/fft_power_spectrum.png}
> \caption{Espectro de potência obtido via FFT sobre o erro normalizado $E(x)x^{-1/4}$, evidenciando os picos empíricos próximos aos alvos teóricos dos zeros de Riemann deslocados ($\gamma_n/2$).}
> \label{fig:fft}
> \end{figure}
>
> \subsection{Testes de Significância Estatística e Hipóteses Nulas}
> Para controlar a robustez espectral do experimento e afastar a possibilidade de artefatos de janela ou flutuações fortuitas, submetemos os resultados a testes nulos:
> \begin{enumerate}
> \item \textbf{Embaralhamento (Signal Shuffle)}: Ao desordenar aleatoriamente o sinal de erro reescalado, destruindo sua correlação temporal, o espectro de potência entra em colapso. O pico principal em $\gamma \approx 7.09$ desaparece completamente, a potência máxima cai por 4 ordens de magnitude e a razão sinal-ruído (SNR) cai para $4.47$, condizente com ruído de fundo aleatório. O cálculo de p-valores empíricos sob 100 permutações atesta que a probabilidade de gerar picos semelhantes por acaso é $p < 0.01$.
> \item \textbf{Modelo Bernoulli Aleatório}: Simulamos um processo estocástico de crivo onde os números são mantidos com probabilidade constante $p = 6/\pi^2$. Pelo Teorema Central do Limite, as somas parciais definem um passeio aleatório clássico cuja variância acumula linearmente com $x$. A série reescalada por $x^{-1/4}$ diverge no limite assintótico como $x^{1/4}$, resultando em um perfil de ruído vermelho ($1/f^2$) clássico que diverge nas baixas frequências, sem qualquer ressonância pontual estruturada em $\gamma_n/2$.
> \item \textbf{Invariância de Parâmetros}: Repetições do teste com outras janelas de suavização (Hamming, Blackman e retangular) e variando as dimensões do grid ($2^{18}, 2^{19}, 2^{20}$ amostras) em escalas crescentes ($N \in [10^6, 10^7]$) comprovaram a estabilidade e invariância dos picos espectrais detectados.
> \end{enumerate}
>
> \section{Conclusões}
> O Programa Squarefree-Espectral conecta propriedades fundamentais da divisibilidade e crivagem quadrática. Consolida-se a proposição aditiva de Estermann, a média singular $(6/\pi^2)^2$ e a ponte do divisor sum. Os experimentos esparsos sustentam as conjecturas sobre o gap espectral do grafo de coprimalidade até a escala exploratória de $N=20.000$. O monitoramento de ressonâncias zeta em crivos aritméticos sugere pontes férteis entre a análise de harmônicos discretos e a teoria analítica dos números.
>
> \section*{Agradecimentos}
> O autor agradece às discussões enriquecedoras e auditorias analíticas conduzidas pelo agente Antigravity (Google DeepMind) durante a consolidação do rigor R4 desta pesquisa.
>
> \appendix
> \section{Suíte de Experimentos Reprodutíveis}
> Para garantir a falsificabilidade e a reprodutibilidade dos resultados empíricos apresentados neste programa, a suíte de códigos do projeto está organizada sob a seguinte estrutura de scripts independentes:
> \begin{itemize}
> \item \texttt{experiments/01\_squarefree\_density.py}: Computa a contagem cumulativa $Q(x)$ até $N=10^7$ e valida a densidade macroscópica em relação a $6/\pi^2$.
> \item \texttt{experiments/02\_additive\_singular\_series.js}: Executa a contagem exata de partições $R(n)$ e a compara com o produto de Euler da série singular local.
> \item \texttt{experiments/03\_coprime\_graph\_spectrum.py}: Constrói as matrizes de adjacência de coprimalidade e calcula seus autovalores principais e gaps via métodos esparsos (\texttt{scipy.sparse.linalg.eigsh}).
> \item \texttt{experiments/04\_fft\_riemann\_squarefree.py}: Executa a amostragem logarítmica com peso $x^{-1/4}$ e aplica a FFT para gerar as ressonâncias e mapear os zeros da função Zeta.
> \item \texttt{experiments/07\_fft\_significance.py}: Testes de significância, SNR e p-valores sob shuffle.
> \item \texttt{experiments/09\_goldbach\_singular\_series\_mean.py}: Partições squarefree Goldbach e média singular.
> \item \texttt{experiments/10\_damped\_primorial\_triangle.py}: Construção e convergência do Triângulo Primorial Amortecido.
> \item \texttt{experiments/11\_grand\_synthesis\_bridge.py}: Identidade do Divisor Singular e ponte de normalização.
> \item \texttt{experiments/20\_coprime\_eigenvector\_weights.py}: Validação experimental dos pesos multiplicativos dos radicais no autovetor principal do grafo de coprimalidade.
> \end{itemize}
>
> Todos os dados brutos e imagens gerados por estes experimentos são salvos de forma padronizada nos subdiretórios \texttt{outputs/csv/} e \texttt{outputs/plots/}.
>
> \section{O Triângulo Primorial Amortecido e a Estabilidade de Möbius}
> \textbf{[Teorema demonstrado]}
>
> Mapeamos a estrutura combinatória de $\prod_{i=1}^k (1 - 1/p_i^2)$ através do Triângulo Primorial Quadrático $T(k, j)$ regido pela regra de Pascal amortecida:
> \begin{equation}
> T(k+1, j) = T(k, j) + \frac{1}{p_{k+1}^2} T(k, j-1)
> \end{equation}
> onde $T(k, 0) = 1$ e $T(k, j) = 0$ para $j < 0$ ou $j > k$.
>
> Provamos as seguintes propriedades assintóticas de estabilidade:
> \begin{enumerate}
> \item \textbf{Soma Alternada (Möbius)}: A soma de cada linha converge para a constante squarefree:
> \begin{equation}
> \lim_{k \to \infty} \sum_{j=0}^k (-1)^j T(k, j) = \frac{6}{\pi^2} \approx 0.607927
> \end{equation}
> \item \textbf{Soma Absoluta}: A soma absoluta converge para um limite rígido finito:
> \begin{equation}
> \lim_{k \to \infty} \sum_{j=0}^k T(k, j) = \prod_p \left(1 + \frac{1}{p^2}\right) = \frac{15}{\pi^2} \approx 1.51982
> \end{equation}
> \item \textbf{Limitante Fatorial}: Cada nó satisfaz a cota fatorial $T(k, j) \le P_2^j / j!$, onde $P_2 = \sum_p 1/p^2 \approx 0.452247$. O decaimento fatorial rápido garante que o triângulo amorteça e se estabilize termodinamicamente na barreira de $\zeta(2)$.
> \end{enumerate}
>
> O experimento \texttt{experiments/10\_damped\_primorial\_triangle.py} gerou a matriz de $50 \times 50$, confirmando zero violações de limite e desvios de linha mínimos em $k=50$.
>
> \begin{figure}[htbp]
> \centering
> \includegraphics[width=0.7\textwidth]{images/damped_primorial_triangle.png}
> \caption{Log-densidade das amplitudes combinatórias do Triângulo Primorial Amortecido, evidenciando o decaimento fatorial para coeficientes superiores $j \ge 2$.}
> \label{fig:primorial}
> \end{figure}
>
> \section{Modelo p-ádico auxiliar: Pascal Módulo $p^2$}
> Para uma caracterização morfológica das restrições de divisibilidade quadrática local, incluímos a projeção do Triângulo de Pascal módulo $p^2$ como modelo visual.
>
> Pelo Teorema de Kummer (1852), o expoente p-ádico de um coeficiente binomial $\binom{n}{k}$ é ditado pelo número de ``carries'' (vai-um) ao somar $k$ e $n-k$ na base $p$:
> \begin{equation}
> v_p\binom{n}{k} = \#(\text{carries em base } p)
> \end{equation}
>
> A condição $\binom{n}{k} \not\equiv 0 \pmod{p^2}$ é equivalente a $v_p\binom{n}{k} \le 1$. O Triângulo de Pascal módulo $p$ (Sierpinski clássico, sob teorema de Lucas) mapeia a ausência de carries ($v_p = 0$). O Triângulo de Pascal módulo $p^2$ (Sierpinski quadrático) estende este fractal permitindo no máximo 1 carry ($v_p \le 1$). Ao plotar essa matriz (Figura~\ref{fig:sierpinski}), observamos o preenchimento dos vazios clássicos com sub-redes geométricas de coeficientes congruentes a $p \pmod{p^2}$.
>
> É importante destacar que este modelo fractal é apresentado estritamente como uma \textbf{analogia p-ádica geométrica}, não como um fundamento ou demonstração da conjectura principal. Ambos os sistemas funcionam como filtros de divisibilidade por $p^2$ aplicados a espaços distintos: inteiros lineares $n$ no caso squarefree, e coeficientes binomiais $\binom{n}{k}$ no caso do Triângulo de Pascal. Embora os teoremas analíticos garantam que os gaps entre números squarefree adjacentes sejam globalmente ilimitados na reta real, a topologia p-ádica de Kummer fornece um modelo geométrico local para padrões de divisibilidade por $p^2$ em blocos digitais finitos, sem impor limitações à distribuição real de gaps.
>
> \begin{figure}[htbp]
> \centering
> \includegraphics[width=0.75\textwidth]{images/sierpinski_quadratico.png}
> \caption{Comparação lado a lado do fractal clássico do Triângulo de Pascal módulo $p=2$ (Lucas) com a estrutura enriquecida módulo $p^2=4$ (Kummer).}
> \label{fig:sierpinski}
> \end{figure}
>
> \bibliographystyle{plain}
> \begin{thebibliography}{9}
>
> \bibitem{hardy}
> Hardy, G. H., \& Wright, E. M. (2008). \emph{An Introduction to the Theory of Numbers} (6th ed.). Oxford University Press.
>
> \bibitem{titchmarsh}
> Titchmarsh, E. C. (1986). \emph{The Theory of the Riemann Zeta-Function} (2nd ed.). Oxford University Press.
>
> \bibitem{tenenbaum}
> Tenenbaum, G. (2015). \emph{Introduction to Analytic and Probabilistic Number Theory}. Graduate Studies in Mathematics, Vol. 163, American Mathematical Society.
>
> \bibitem{estermann}
> Estermann, T. (1931). On the representations of a number as the sum of two numbers not divisible by $k$th powers. \emph{Journal of the London Mathematical Society}, 6, 37--40.
>
> \bibitem{lucas}
> Lucas, É. (1878). Sur les congruences des números binomiaux. \emph{American Journal of Mathematics}, 1(3), 229-232.
>
> \bibitem{kummer}
> Kummer, E. E. (1852). Über die Ergänzungssätze zu den allgemeinen Reciprocitätsgesetzen. \emph{Journal für die reine und angewandte Mathematik}, 44, 93-146.
>
> \bibitem{chan}
> Chan, T. H. (2011). Gaps between squarefree numbers. \emph{International Journal of Number Theory}, 7(03), 701-709.
>
> \bibitem{mathworld}
> Wolfram Research, Inc. (2026). ``Squarefree''. \emph{MathWorld--A Wolfram Web Resource}. \url{https://mathworld.wolfram.com/Squarefree.html}
>
> \end{thebibliography}
>
> \end{document}
>


#### ANEXO B — `.rag/benchmark-contexto-ponta-a-ponta.md`

A restricao de desenho medida: o placar dos nove metodos. A secao `Limites` dele importa tanto quanto a tabela.

bytes INTEGRAIS; sha256 do arquivo = `65857c52072a91bcaece8e99766a538e1bfabe6c9760753e9962c10486c59994`. Arquivo de 2598 B.

> # Benchmark ponta a ponta de montagem de contexto
>
> Gerado por `npm run research:context:e2e`: 6 tarefas, 13 fatos-oráculo e 3 repetições.
>
> | método | tarefas respondíveis | fatos presentes | mediana ms | chamadas medianas | bytes medianos entregues | arquivos abertos |
> |---|---:|---:|---:|---:|---:|---:|
> | grep guiado | 6/6 | 13/13 (100.0%) | 127.19 | 2 | 798 | 0 |
> | RAG atual | 1/6 | 4/13 (30.8%) | 203.91 | 1 | 8845 | 5 |
> | RAG diverso | 0/6 | 2/13 (15.4%) | 211.74 | 1 | 9045 | 6 |
> | RAG decomposto | 3/6 | 9/13 (69.2%) | 452.15 | 2 | 9967 | 4 |
> | RAG aprimorado | 5/6 | 11/13 (84.6%) | 424.97 | 2 | 49265 | 9 |
> | RAG autônomo local | 3/6 | 9/13 (69.2%) | 2370.71 | 15 | 28795 | 8 |
> | RAG hierárquico local | 4/6 | 9/13 (69.2%) | 1993.57 | 15 | 28780 | 6 |
> | RAG + catálogo de papéis | 5/6 | 12/13 (92.3%) | 2437.39 | 15 | 28639 | 6 |
> | RAG + grep local | 6/6 | 13/13 (100.0%) | 536.78 | 4 | 3877 | 0 |
>
> ## Caso a caso
>
> | tarefa | grep | RAG atual | RAG diverso | RAG decomposto | RAG aprimorado | RAG autônomo | RAG hierárquico | RAG + catálogo | RAG + grep |
> |---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
> | separacao-tres-atores | 3/3 | 1/3 | 1/3 | 3/3 | 3/3 | 1/3 | 0/3 | 3/3 | 3/3 |
> | limites-do-harness | 2/2 | 2/2 | 0/2 | 2/2 | 2/2 | 2/2 | 2/2 | 2/2 | 2/2 |
> | projecao-e-historico | 2/2 | 0/2 | 0/2 | 2/2 | 2/2 | 1/2 | 1/2 | 1/2 | 2/2 |
> | bundle-e-implementacao | 2/2 | 0/2 | 0/2 | 0/2 | 0/2 | 1/2 | 2/2 | 2/2 | 2/2 |
> | escritor-e-lease | 2/2 | 1/2 | 1/2 | 1/2 | 2/2 | 2/2 | 2/2 | 2/2 | 2/2 |
> | oportunidade-e-zeladoria | 2/2 | 0/2 | 0/2 | 1/2 | 2/2 | 2/2 | 2/2 | 2/2 | 2/2 |
>
> ## Limites
>
> - respondível significa que todos os trechos-oráculo chegaram ao contexto; não mede redação nem julgamento do agente
> - grep recebe uma regex preparada por fato e RAG decomposto recebe uma subconsulta preparada por fato; esse custo humano não entra nos números
> - RAG autônomo recebe somente pergunta e papel; o planejador local não recebe fatos, regex, subconsultas nem corpus
> - RAG hierárquico usa a mesma entrada autônoma, mas reranqueia linhas nos três documentos mais fortes e aponta símbolos exportados de código
> - RAG + catálogo só o ativa em perguntas sobre quem, papel ou responsável; acrescenta nome, caminho e introdução derivados em memória, sem fatos-oráculo ou restante do corpus
> - bytes UTF-8 são proxy de contexto e não tokens do modelo principal
> - o oráculo exige o fato no arquivo declarado; uma fonte normativa alternativa que permita responder não conta como acerto
> - os casos cobrem governança e ferramentas, não mérito científico
>
>


#### ANEXO C — `.rag/benchmark-comparativo.md`

hit@1 e MRR@6 de grep guiado contra RAG local; separa LOCALIZAR de EXTRAIR.

bytes INTEGRAIS; sha256 do arquivo = `2005ba7216d4a3b2c917496868d48d39ae3ed497512c2e50a55a56566c8b124a`. Arquivo de 2141 B.

> # Benchmark comparativo — localização de contexto
>
> Gerado por `npm run research:search:benchmark`. Cada método executou 3 vezes por caso; são 12 casos. A posição é avaliada até o corte 6; `>6` indica que a fonte apareceu depois do corte e `—` que não apareceu na saída.
>
> ## Resultado agregado
>
> | método | hit@1 | hit@3 | hit@6 | MRR@6 | mediana ms | p95 entre casos ms | bytes medianos | arquivos medianos |
> |---|---:|---:|---:|---:|---:|---:|---:|---:|
> | grep guiado | 0.333333 | 0.75 | 0.916667 | 0.5375 | 62.85 | 117.92 | 478 | 3 |
> | RAG local | 0.666667 | 0.833333 | 1 | 0.7875 | 335.66 | 401.49 | 2300 | 5 |
>
> ## Caso a caso — posição do primeiro arquivo esperado
>
> | caso | grep | RAG local |
> |---|---:|---:|
> | zelador-ferramenta-fluxo | >6 | 2 |
> | revisor-merito | 3 | 1 |
> | revisor-conformidade | 5 | 2 |
> | limite-bundle | 2 | 1 |
> | projecao-nao-fonte | 1 | 1 |
> | decisao-exata | 4 | 1 |
> | rag-catalogo-papeis | 1 | 5 |
> | historico-motivo-digest | 3 | 1 |
> | curador-abre-lab | 3 | 1 |
> | oportunidade-registra | 1 | 1 |
> | fonte-externa-profundidade | 1 | 1 |
> | rag-somente-local | 2 | 4 |
>
> ## Prós e contras observados
>
> ### Grep guiado
> - Pró: nao exige indice nem modelo; resultado e linha literal da fonte
> - Pró: latencia e comportamento sao deterministas para a mesma regex
> - Contra: exige que o agente antecipe palavras, grafia e sinonimos
> - Contra: devolve corpo das linhas e pode ampliar a entrada do agente quando a regex e larga
>
> ### RAG local
> - Pró: aceita parafrase e devolve somente caminho, linhas, secao e hash
> - Pró: combina exato, BM25 e embeddings; IDs exatos pulam o modelo
> - Contra: exige Ollama, modelo local e indice regenerado
> - Contra: similaridade nao garante cobertura; toda fonte indicada ainda precisa ser aberta e confirmada
>
> ## Limites
>
> - casos cobrem governanca e ferramentas, nao bundles cientificos
> - arquivos esperados foram declarados manualmente; nao provam que sejam o contexto completo
> - grep recebe regex guiada e por isso sua preparacao humana nao entra na latencia
> - bytes UTF-8 medem a saida real do processo, inclusive a estrutura JSON do RAG, e nao sao tokens de modelo
>
>


#### ANEXO D — `AGENTS.md`

AGENTS.md §2.10, a norma que o defeito atravessa. Transcrito SO o §2.10 (declarado): o resto de AGENTS.md nao e objeto desta tarefa e DESPERTAR.md §3 manda o agente do fluxo nao le-lo. O proprio bundle ja entrega o resumo normativo de §2.10 em `instrucoes.md` (REGRA_AFIRMACAO); o texto integral esta aqui porque a entrega PROPOE acrescimo a ele e proposta de norma tem de citar a norma.

TRECHO DECLARADO, linhas 139-173 de 308; sha256 do arquivo INTEIRO = `f78e52006eced7d94bc475d167a61b9c9892b7e183816f5c138b5f7e52f4f1fb`; sha256 do trecho transcrito = `dcc206f3cc632f1e11c363c3e25f0227cb2323df976ac86ec69f5f91cb26019b`. Arquivo de 17055 B.

> ### 2.10 Afirmação sobre o repositório nomeia o comando que a produziu
>
> A §2.4 cobre **número**. Esta cobre **afirmação de fato**: o que um arquivo contém, o que
> uma ferramenta faz, se algo existe, se um argumento foi resolvido, se um defeito reproduz.
>
> **A regra.** Ao afirmar algo sobre o estado do repositório, nomeie o comando que produziu a
> afirmação — `grep`, o script que rodou, o teste que passou. Se a afirmação veio de **ler** e
> não de **rodar**, ela é leitura e se escreve como leitura: *"lendo X, parece que…"*.
>
> **Por que existe.** Em 2026-08-15 três afirmações minhas entraram em documento de decisão
> vindas de leitura, e a medição posterior desmentiu as três:
>
> | afirmado | medido depois |
> |---|---|
> | *"`R-13` sozinho já decide a questão da coluna `Data`"* | vive em **outra tabela**, com outro cabeçalho — é analogia, não prova no lugar |
> | *"`RC-T-040` tem `ator: undefined` gravado"* | **zero** arquivos têm essa string; era chave **ausente**, outra família de defeito |
> | *"a acusação de `OP-033` cai"* | caiu **metade**; a outra não dependia de datas e sobreviveu inteira |
>
> As três eram plausíveis, e é isso que as torna caras: afirmação errada com a assinatura de
> quem tem autoridade circula sem ser reconferida. Nenhuma foi pega por revisão de estilo —
> duas foram pegas por revisor adversarial, e uma por mim, tarde.
>
> **Como se confere.** É verificação de artefato, não de intenção: leia o parecer, a decisão
> ou o resultado e pergunte, por afirmação, *"onde está o comando?"*. Afirmação sem comando é
> **não-verificada** e não sustenta conclusão — mesma consequência que a §2.4 dá a número sem
> fonte.
>
> **O que a regra não pede.** Não pede comando para juízo (*"este desenho é mais barato"*),
> para citação de documento que você reproduz literalmente, nem para o que você declara como
> hipótese. Pede para o que você apresenta como **fato do repositório**.
>
> **Rodar é mais barato que corrigir.** Em todos os três casos o comando que teria desfeito o
> erro levava menos de um minuto, e os três custaram uma correção pública dentro do mesmo
> turno — mais cara em confiança do que qualquer minuto economizado.
>


#### ANEXO E — `package.json`

onde os scripts npm sao declarados; necessario para propor o ponto de entrada sem chutar o nome.

bytes INTEGRAIS; sha256 do arquivo = `efaf2c78a9865a666c86dcaf8316b204667dbd5694398cfe0abe9fc266a7ca8c`. Arquivo de 3713 B.

> {
>   "name": "primos",
>   "version": "1.0.0",
>   "private": true,
>   "description": "Tabela e grafico da acumulacao da coluna total_inf para numeros primos.",
>   "scripts": {
>     "test": "node test/run.js",
>     "research:validate": "node research/ferramentas/validar.js",
>     "research:preflight": "npm run research:validate",
>     "research:task": "node research/ferramentas/tarefas.js",
>     "research:despertar": "node research/ferramentas/despertar.js",
>     "research:planejar": "node research/ferramentas/planejar.js",
>     "research:labs": "node research/ferramentas/labs.js",
>     "research:propor": "node research/ferramentas/propor.js",
>     "research:retrospectiva": "node research/ferramentas/retrospectiva.js",
>     "research:fila": "node research/ferramentas/tarefas.js list --root research/tarefas",
>     "research:revisao": "node research/ferramentas/revisao-critica.js",
>     "research:context": "node research/ferramentas/montar-contexto.js",
>     "research:context:e2e": "node research/ferramentas/benchmark-contexto-ponta-a-ponta.js",
>     "research:historico": "node research/ferramentas/historico.js",
>     "research:oportunidade": "node research/ferramentas/oportunidades.js",
>     "research:zeladoria": "node research/ferramentas/zeladoria.js",
>     "research:painel": "node research/ferramentas/painel/servidor.js",
>     "research:project": "node research/ferramentas/projetar.js",
>     "research:rag": "node research/ferramentas/rag-piloto.js",
>     "research:rag:auto": "node research/ferramentas/rag-orquestrador-local.js",
>     "research:rag:benchmark": "node research/ferramentas/benchmark-rag-piloto.js",
>     "research:rag:index": "node research/ferramentas/rag-piloto.js indexar",
>     "research:rag:stress": "node research/ferramentas/benchmark-rag-complexo.js",
>     "research:search:benchmark": "node research/ferramentas/benchmark-busca-contexto.js",
>     "research:migrate": "node research/ferramentas/migrar.js",
>     "legado:registry": "node lib/legado-cmd.js legacy/scripts/validate_registry.js",
>     "legado:audit": "node lib/legado-cmd.js legacy/scripts/audit.js",
>     "legado:operacao": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-ledgers.js",
>     "legado:verificar": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/verificar-loop.js",
>     "legado:contradicoes": "node lib/legado-cmd.js legacy/labs/_governanca/ferramentas/detectar-contradicoes.js",
>     "legado:preflight": "npm run legado:registry && npm run legado:operacao && npm run legado:audit && npm run legado:verificar && npm run legado:contradicoes",
>     "legado:mertens-export": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-exportar-sequencia.js",
>     "legado:mertens-analyze": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-analisar-sequencia.js",
>     "legado:mertens-cycle": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ciclo.js",
>     "legado:mertens-second-order": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-ajustar-segunda-ordem.js",
>     "legado:mertens-veredito": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-veredito.js",
>     "legado:mertens-oraculo": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-oraculo-exato.js",
>     "legado:mertens-nulos": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-gerar-nulos.js",
>     "legado:mertens-confirmar": "node lib/legado-cmd.js legacy/labs/mertens_oscilacao_segunda_ordem/codigo/pesquisa-confirmar-preditor.js",
>     "start": "node server.js",
>     "table": "node gerar-tabela.js"
>   }
> }
>


#### ANEXO F — `REPRODUCAO CONGELADA (transcricao de shell desta rodada)`

A REPRODUCAO, feita ANTES do congelamento. Duas medicoes: (1) o defeito de OP-598 reproduz, inclusive o zero-com-exit-0 sob pipe; (2) a premissa da ordem sobre `rg` NAO se sustenta como escrita — nao ha binario `rg` nesta maquina. A etapa 1 tem de RECONFERIR as duas: este anexo e ponto de partida, nao veredito.

transcricao produzida nesta montagem; sha256 do texto = `ffe772ee25c32a3a1624d65dc9f5f09982b0a6aa5c4210d1cba0fc679f198de9`. Arquivo de 4519 B.

> Todos os comandos abaixo rodaram em 2026-09-05, nesta maquina, ANTES do congelamento do
> bundle. Fonte do texto: a saida bruta do shell, copiada sem edicao alem do recorte de PATH.
>
> --- 1. Identificacao do ambiente
> $ grep --version | head -2
> grep (GNU grep) 3.0
> Copyright (C) 2017 Free Software Foundation, Inc.
>
> $ which grep
> /usr/bin/grep
>
> --- 2. O defeito. Fixture: printf 'hello Perron world\n' > t1.txt (uma linha, ASCII puro)
> $ grep -c -i -F 'Perron' t1.txt   ; echo "exit=$?"
> /usr/bin/bash: line 29: 36180 Aborted    grep -c -i -F 'Perron' t1.txt
> exit=134
>
> $ grep -c -i -E 'Perron' t1.txt   ; echo "exit=$?"
> 1
> exit=0
>
> $ grep -c -i 'perron' t1.txt      ; echo "exit=$?"
> 1
> exit=0
>
> $ grep -c -F 'Perron' t1.txt      ; echo "exit=$?"
> 1
> exit=0
>
> $ grep -icF 'Perron' t1.txt       ; echo "exit=$?"
> /usr/bin/bash: line 37: 36184 Aborted    grep -icF 'Perron' t1.txt
> exit=134
>
> $ grep -Fi 'Perron' t1.txt        ; echo "exit=$?"
> /usr/bin/bash: line 39: 36185 Aborted    grep -Fi 'Perron' t1.txt
> exit=134
>
> LEITURA: `-i` sozinho, `-F` sozinho e `-i -E` funcionam. So a conjuncao de `-i` com `-F`
> aborta, e aborta em qualquer grafia — separada, fundida e invertida. Confirma OP-598.
>
> --- 3. O NEGATIVO FALSO SILENCIOSO, que e o dano de verdade
> $ grep -n -i -F 'Perron' t1.txt | head -20 ; echo "exit_do_pipeline=$?"
> exit_do_pipeline=0
>
> LEITURA: zero linhas, exit 0. O `Aborted` foi para o stderr do shell e o status do pipeline
> virou o do `head`. Um agente que le so stdout e o exit code nao tem como distinguir isto de
> "o termo nao aparece na fonte". E este o modo de falha que a tarefa tem de fechar — o abort
> sozinho seria barulhento e inofensivo.
>
> --- 4. A PREMISSA DA ORDEM SOBRE `rg`, E ELA NAO SE SUSTENTA COMO ESCRITA
> A ordem do dono declara: "que use `rg` (medido: existe e funciona aqui, ripgrep 14.1.1)".
> Metade e verdade. `rg --version` de fato responde `ripgrep 14.1.1 (rev 83c373b274)` no shell
> do agente. Mas nao ha binario `rg` nesta maquina:
>
> $ which rg
> which: no rg in (/c/Users/guilh/bin:/mingw64/bin:/usr/local/bin:/usr/bin:/bin:...)
>
> $ type rg
> rg is a function
> rg ()
> {
>     local _cc_bin="${CLAUDE_CODE_EXECPATH:-}";
>     [[ -x $_cc_bin ]] || _cc_bin=/c/Users/guilh/.local/bin/claude.exe;
>     ...
>     ARGV0=rg "$_cc_bin" ${1+"$@"};
> }
>
> $ node -e 'const{spawnSync}=require("child_process");const r=spawnSync("rg",["--version"]);console.log(r.status, r.error&&r.error.code)'
> null ENOENT
>
> $ node -e '...spawnSync("where.exe",["rg"])...'
> INFORMACOES: nao foi possivel localizar arquivos para o(s) padrao(oes) especificado(s).
> where falhou: status 1
>
> PowerShell> Get-Command rg
> O termo 'rg' nao e reconhecido como nome de cmdlet, funcao, arquivo de script ou programa.
>
> $ ls -la /c/Users/guilh/.local/bin/
> blender-mcp.exe  python3.11.exe  uv.exe  uvw.exe  uvx.exe      <- nao ha claude.exe aqui
>
> A UNICA rota que funciona fora do shell bash do agente:
> $ node -e 'const{spawnSync}=require("child_process");const p=process.env.CLAUDE_CODE_EXECPATH;
>   const r=spawnSync(p,["--version"],{encoding:"utf8",env:{...process.env,ARGV0:"rg"}});
>   console.log(r.status, JSON.stringify(r.stdout.slice(0,40)))'
> 0 "ripgrep 14.1.1 (rev 83c373b274)\n\nfeatures:"
>
> com CLAUDE_CODE_EXECPATH =
> C:\Users\guilh\AppData\Local\Packages\Claude_pzs8sxrjxfjjc\LocalCache\Roaming\Claude\claude-code\2.1.260\claude.exe
>
> LEITURA, e ela e uma restricao de desenho, nao um detalhe: `rg` nesta maquina e uma funcao
> de shell injetada pelo harness do agente, que despacha para o executavel do proprio Claude
> Code por variavel de ambiente. Existe so (a) dentro do shell bash do agente e (b) por um
> caminho versionado (`.../2.1.260/...`) dentro de um pacote da Microsoft Store. Nao existe
> para Node, nao existe para PowerShell, nao existe para um humano no terminal, e some quando
> o harness atualizar de versao.
>
> CONSEQUENCIA PARA A ETAPA 1, e ela e obrigatoria: uma ferramenta que so troque `grep` por
> `rg` troca um modo de falha silencioso por outro — ENOENT em vez de abort. O conserto tem de
> RESOLVER o motor explicitamente, declarar qual respondeu, e ter rota que funcione sem `rg`.
>
> CONSEQUENCIA JA VISIVEL NO FLUXO: `research/ferramentas/benchmark-busca-contexto.js` chama
> `spawnSync("rg", [...])` (linha 183) por dentro de `executar()`, que lanca quando o status
> nao e 0 nem 1. Com `r.error = ENOENT` o `status` volta `null`, `null !== 0` e a funcao lanca
> `rg saiu com null`. Nao foi executado nesta rodada — o benchmark leva minutos e depende do
> Ollama — entao isto e LEITURA DE CODIGO, nao medicao, e esta declarado como leitura.
>

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
