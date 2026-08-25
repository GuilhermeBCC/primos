# T-096 — restringe a funcao objetivo `cv_at` as janelas comuns as quatro escalas.
# Aplicar sobre o fonte congelado ja com `find_theta_refinado.patch`.
# Uso: sed -i -f restringir-janelas.sed <copia.cpp>   (NW_CV=4; a configuracao
# livre de controle usa a MESMA cadeia com 7 no lugar de 4)
#
# 1) introduz a constante nova logo apos `int NW=7;` — NW NAO e alterado, porque
#    a mesma constante governa a tabela M2 de censo (m2_ec_logdetrend.cpp:301).
s|^    int NW=7;$|    int NW=7;\n    int NW_CV=4;  // T-096: janelas comuns as quatro escalas|
# 2) troca NW por NW_CV nos tres lacos de `cv_at`. O alvo `w<NW;w++` casa os tres
#    e NAO casa `wi<NW;wi++` da tabela M2, porque a variavel de laco tem outro nome.
s/w<NW;w++/w<NW_CV;w++/g
