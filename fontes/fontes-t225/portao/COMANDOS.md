# Comandos do portao de precedencia (etapa 0 de T-225, 2026-10-09)

Motor: `node research/ferramentas/portao-precedencia.js buscar` (Node v26.7.0), raiz do repositorio.
Todas as saidas sao o stdout integral do comando (JSON).

## Consulta 1 -> t225-portao1.json (3 arquivos)

    --termo Jacobsthal --termo "zero-free" --termo "zero livre" --termo "7/8" --termo Chowla --termo Liouville
    --termo "Poisson-Dirichlet" --termo Dickman --termo "Erdős-Pomerance" --termo "Cramér" --termo "quasi"
    --termo "σ > 1/2" --termo "Mertens" --termo "Landau-Siegel" --termo "Siegel" --termo "livre de zeros"
    --em fontes-legadas/brain/REGISTRY.md --em fontes-legadas/brain/.research/RETRACTIONS.md --em fontes-legadas/brain/.research/STATE.md
    --controle "Jacobsthal::fontes-legadas/brain/REGISTRY.md" --controle "C-109::fontes-legadas/brain/REGISTRY.md" --max-hits 400

## Consulta 2 -> t225-portao2.json (405 arquivos; raizes em raizes-consultas-2-e-3.txt)

    --termo Jacobsthal --termo "zero-free" --termo "zero livre" --termo "livre de zeros" --termo "7/8" --termo Chowla
    --termo Liouville --termo "Poisson-Dirichlet" --termo Dickman --termo Pomerance --termo "Landau-Siegel"
    --termo "σ > 1/2" --termo "\sigma > 1/2" --termo "quasi-Riemann" --termo Vinogradov --termo Korobov <raizes>
    --controle "Jacobsthal::fontes-legadas/brain/REGISTRY.md" --controle "Mertens::research/labs/mertens-oscilacao-segunda-ordem/lab.md"
    --controle "σ > 1/2::fontes-t225/git/brain-README.md" --controle "\sigma > 1/2::fontes-t225/git/brain-README.md" --max-hits 400

Tentativa anterior com `--controle "Liouville::research/labs/mertens-oscilacao-segunda-ordem/lab.md"` saiu com
`[PORTAO_PRECEDENCIA:CONTROLE_FALHOU]`: `Liouville` nao esta naquele arquivo; o controle foi trocado por `Mertens`.
Consequencia: o zero de `Liouville` na consulta 2 nao tem controle positivo da MESMA palavra; o controle prova que o
instrumento lia aquele arquivo, nao que `Liouville` seria achado.

## Consulta 3 -> t225-portao3.json (405 arquivos, mesmas raizes; nao entra no bundle por tamanho)

    --termo Poisson --termo "maior fator primo" --termo "largest prime factor" --termo "Erdős" --termo "Erdos"
    --termo "Cramér" --termo "Cramer" --termo "Mertens" --termo "Liouville" --termo "λ(n)" --termo "μ(n)"
    --termo "Möbius" --termo "M(x)" --termo "Ford" --termo "Maynard" --termo "gap máximo" --termo "maior gap" --termo "log p"
    <raizes> --controle "Mertens::research/labs/mertens-oscilacao-segunda-ordem/lab.md"
    --controle "Cramér::fontes-legadas/brain/REGISTRY.md" --controle "Ford::research/linhagens/psq/PSQ-primos-gaps-resumo.md" --max-hits 3000

Contagem por termo (consulta 3, 496 hits): log p 42, Mertens 137, Cramér 69, Cramer 69, Möbius 20, Poisson 92,
M(x) 16, Erdős 7, Erdos 7, λ(n) 18, μ(n) 4, Maynard 6, Ford 4, gap máximo 5; zero hits para
"maior fator primo", "largest prime factor", "Liouville", "maior gap".
