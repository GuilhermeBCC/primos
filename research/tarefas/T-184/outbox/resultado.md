---
id: RES-T-184
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-184
ator: agente-2
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# RES-T-184 — para os 15 claims `C-prosa` de RES-T-129, existe no inventario de `4dcad5c4` um programa que imprime a grandeza da celula?

## 1. Pre-registro (escrito antes do primeiro veredito)

Escrito depois de congelar o bundle e de conferir o digest do instrumento, e antes de ler as secoes
`Candidatos por claim` e `Linhas por blob` do indice para decidir qualquer claim. O que eu ja tinha
visto na montagem esta declarado na §3.

**Hipotese (a leitura alternativa de `RES-T-129` §7, adotada so como hipotese a testar):** se os 15
`C-prosa` sao, na maioria, saida de programa que existiu e so nao foi nomeado na celula, entao o
indice mostra, para a maioria deles, uma linha de saida que imprime a grandeza da celula.

**Predicao:** `localizado` >= 8 de 15.

**Criterio de sucesso / de morte:** o `criterio_de_morte` da tarefa, lido na §1.4. A predicao acima
e da hipotese, nao da tarefa: os dois desfechos dela sao resultado.

**Rigor pretendido:** R1 — uma leitura, um indice mecanico, um leitor.

### 1.1 A grandeza de cada claim (Instrucoes §3.1)

A grandeza e o numero, a contagem ou a forma que a **celula** afirma como evidencia. Quando a celula
nao afirma grandeza que um programa imprima, a grandeza e a afirmacao computacional central do
**enunciado**. Quando nem o enunciado afirma grandeza impressa — o claim e sobre o proprio codigo
(arquitetura, contagem de linhas de fonte, quantidade de scripts) —, o claim vai para a categoria
`sem-grandeza`, publicada a parte. Decidido por claim na §4, antes do veredito.

### 1.2 O que conta como `localizado` (Instrucoes §3.2)

| caso | veredito |
|---|---|
| uma linha de saida (`S` ou `HS`) congelada de um blob candidato imprime a grandeza: o rotulo ou o formato da linha nomeia a grandeza, e as linhas do mesmo blob amarram o programa ao objeto do claim (mesma curva, discriminante, grafo ou estatistica) | `localizado` |
| idem, mas o programa roda em escala ou dominio diferente do afirmado (parametro) | `localizado`, marcado `escala` |
| dois ou mais blobs diferentes satisfazem a linha 1 | `localizado`, todos listados |
| ha candidato cujas linhas sao consistentes com o claim, mas nenhuma linha congelada mostra a grandeza sendo impressa (faixa 2 sem linha de saida; saida que imprime variavel generica sem rotulo; print em funcao auxiliar) | `indecidivel` |
| alguma pista (documento de `4dcad5c4` ou `research/`) nomeia um programa para o claim e esse programa nao tem linha de saida congelada que decida | `indecidivel` |
| nenhum candidato; ou todos os candidatos de faixa 1 imprimem, visivelmente, outras grandezas, e nenhuma pista nomeia outro programa | `nao localizado` |
| a grandeza e `sem-grandeza` (§1.1) | `sem-grandeza` |

Nome de arquivo, pasta ou comentario **sozinhos** nunca localizam: exige-se a linha de saida.

### 1.3 Copias (Instrucoes §3.3)

Mesmo blob em varios caminhos e um programa. Blobs diferentes sao programas diferentes, mesmo com
nome parecido; se mais de um localiza, listo todos e conto o claim uma vez.

### 1.4 O criterio de morte, ao pe da letra (Instrucoes §3.4)

O ramo 2 de `T-129` dispara em `B >= 35` (`RES-T-129` §1.5). Leio "o total cruzar 35" como **atingir
o limiar do ramo 2**: `28 + L >= 35`, isto e, `L >= 7`. Publico tambem a leitura estrita (`> 35`,
`L >= 8`). `indecidivel` e `sem-grandeza` nao entram em `L`; publico o teto `L + indecidivel` para o
leitor ver se a conclusao muda.

### 1.5 Procedimento

1. aplicar a regra ao controle `C-011` (Instrucoes §4) antes dos 15;
2. para cada claim: fixar a grandeza (§1.1); ler as pistas (documento e camada); ler a tabela de
   candidatos; ler as linhas de todo blob de faixa 1 e as de faixa 2 que alguma pista nomeie; decidir;
3. para cada `nao localizado`: tentar refutar relendo as pistas;
4. contar e aplicar o criterio.

Controles da §4 do papel (shuffle, jitter, binning, seeds, variacao de constante) nao se aplicam:
esta tarefa le fontes; nao mede dependencia, nao usa dado aleatorio, nao ajusta constante.

---
