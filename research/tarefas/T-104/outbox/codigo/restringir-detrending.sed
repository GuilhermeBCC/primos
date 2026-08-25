# NOTA: este script precisa de mu_bloco.txt no cwd. O conteudo de mu_bloco.txt e o bloco
# das tres leituras de mu transcrito VERBATIM em bundle/instrucoes.md, secao "3b — mu".
# Recrie-o copiando aquele bloco; nao ha slot de outbox para ele.
# T-104 — restringe o DETRENDING as amostras da uniao das 4 janelas comuns [5e2, 5e6].
# Aplicar sobre o fonte ja com find_theta_refinado.patch e restringir-janelas.sed.
# Uso: sed -i -f restringir-detrending.sed <copia.cpp>   (requer mu_bloco.txt no cwd)
#
# 3a) A e B: filtra o laco do `Log fit` (o unico que le `samples`) a uniao [5e2,5e6].
s|^    for(auto&s:samples){lxs\.push_back(log(s\.X)); sys\.push_back(s\.s2r);}$|    for(auto\&s:samples){if(s.X<5e2\|\|s.X>5e6)continue;lxs.push_back(log(s.X)); sys.push_back(s.s2r);}|
# 3b) mu: `N` junta a linha de `mu = S2/total_p` com a do `printf mu_linear`, `r`
#     enfileira o bloco das tres leituras verbatim (sem escape) e `d` remove as duas.
/^    double mu = S2 \/ total_p;  \/\/ linear drift per prime$/{
N
r mu_bloco.txt
d
}
