// research-meta
// id: research.tarefas.t-239.compute-ap-sucessor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
//
// Sucessor de `compute_ap_fast` em
// `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (l.96-127,
// sha256 do arquivo 4a367ad3ab25...), entregue por T-239 para resolver `OP-899`. A fonte legada
// NAO e editada; este arquivo e a versao corrigida e depende dos simbolos do mesmo arquivo
// (`i64`, `mulmod`, `powmod`, `Pt`, `INF_P`, `padd`, `smul`, `D`, `eisenstein_bf`) e de
// `cornacchia_v2` (research/evidencias/cornacchia-v2.cpp).
//
// O QUE MUDA em relacao a compute_ap_fast (tres mudancas, cada uma medida em T-239):
//   1. guarda: `c[i]==c[0]||c[i]==-c[0]` -> so o candidato duplicado e pulado. A original nunca
//      testava -c[0] (c[1] == -c[0] sempre). Os numeros estao em resultado.md.
//   2. Cornacchia: `cornacchia_v2` no lugar de `cornacchia` (T-235, OP-893).
//   3. desambiguacao: [p+1-c]P = O para UM ponto P aceita mais de um candidato quando a ordem de P
//      divide p+1-c e p+1-c' (por ex. c' = -c). A funcao testa TODOS os candidatos distintos contra
//      pontos sucessivos da curva e so devolve quando restar exatamente um; senao devolve 0
//      (nunca um palpite). O ponto verdadeiro sobrevive sempre: [p+1-a_p]P = O para todo P.
//
// Dominio: p primo, 5 <= p < 2^31. Devolve 0 para p = 2 mod 3 (supersingular, a_p = 0), p = 7, e
// quando nao distingue (0 nunca e a_p de p = 1 mod 3: 4p = a^2 + 3b^2 com a = 0 daria 4p = 3b^2).
static bool ponto_em_x_v2(i64 x, i64 p, Pt &P) {
    i64 rhs = ((mulmod(mulmod(x, x, p), x, p) + D) % p + p) % p;   // mesma conta de m2_ec_fast.cpp l.103
    if (!rhs) return false;
    if (powmod(rhs, (p - 1) / 2, p) != 1) return false;
    i64 y;
    if (p % 4 == 3) y = powmod(rhs, (p + 1) / 4, p);
    else {  // Tonelli-Shanks, copiado de m2_ec_fast.cpp l.107-114
        i64 q = p - 1; int ss2 = 0; while (!(q & 1)) { q >>= 1; ss2++; }
        i64 z = 2; while (powmod(z, (p - 1) / 2, p) != p - 1) z++;
        i64 M = ss2, cc = powmod(z, q, p), tt = powmod(rhs, q, p), R = powmod(rhs, (q + 1) / 2, p);
        while (tt != 1) {
            i64 i = 1; i64 tmp = mulmod(tt, tt, p); while (tmp != 1) { tmp = mulmod(tmp, tmp, p); i++; }
            i64 b = cc; for (i64 j = 0; j < M - i - 1; j++) b = mulmod(b, b, p);
            M = i; cc = mulmod(b, b, p); tt = mulmod(tt, cc, p); R = mulmod(R, b, p);
        }
        y = R;
    }
    if (mulmod(y, y, p) != rhs) return false;
    P = {x, y, false};
    return true;
}

static int g_v2_pontos_usados = 0;   // diagnostico: quantos pontos foram necessarios na ultima chamada
static int g_v2_nsurv = 0, g_v2_surv[6];   // diagnostico: candidatos que sobraram na ultima chamada

int compute_ap_fast_v2(i64 p) {
    g_v2_pontos_usados = 0; g_v2_nsurv = 0;
    if (p < 5 || p % 3 == 2 || (27 * D * D) % p == 0) return 0;
    int s, t;
    if (!cornacchia_v2(p, s, t) && !eisenstein_bf(p, s, t)) return 0;
    int c[6] = {2 * s + t, -(2 * s + t), s + 2 * t, -(s + 2 * t), t - s, -(t - s)};
    int cand[6]; int nc = 0;
    for (int i = 0; i < 6; i++) {        // candidatos distintos (guarda corrigida: so duplicata e pulada)
        bool dup = false;
        for (int j = 0; j < nc; j++) if (cand[j] == c[i]) dup = true;
        if (!dup) cand[nc++] = c[i];
    }
    const int MAX_PONTOS = 24;
    for (i64 x = 1; x < p && nc > 1 && g_v2_pontos_usados < MAX_PONTOS; x++) {
        Pt P = INF_P;
        if (!ponto_em_x_v2(x, p, P)) continue;
        g_v2_pontos_usados++;
        int k = 0;
        for (int j = 0; j < nc; j++) {
            i64 N = p + 1 - cand[j];
            if (smul(N, P, p).inf) cand[k++] = cand[j];
        }
        nc = k;
    }
    g_v2_nsurv = nc; for (int j = 0; j < nc; j++) g_v2_surv[j] = cand[j];
    return nc == 1 ? cand[0] : 0;
}
