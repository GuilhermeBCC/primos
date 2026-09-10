const fs = require('fs');
const NL = String.fromCharCode(92) + 'n'; // a barra invertida seguida de n, como aparece no fonte C++
let s = fs.readFileSync('divergencia_ap.cpp', 'utf8');
const rep = (a, b) => {
  const n = s.split(a).length - 1;
  if (n !== 1) throw new Error('ancora ' + n + 'x: ' + a.slice(0, 70));
  s = s.replace(a, b);
};

// (1) cabecalho: declara a modificacao
rep(`// divergencia_ap.cpp — T-091`,
`// divergencia_ap_escala.cpp — T-092 (derivado de divergencia_ap.cpp de T-091,
// sha256 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf)
//
// TRES alteracoes, e nenhuma toca os dois motores nem o oraculo:
//   (1) 3o argumento ORA_MAX = teto de p para a chamada do oraculo DENTRO da Fase 2.
//       Ausente => ORA_MAX = MAXP => comportamento identico ao fonte congelado.
//   (2) quando ORA_MAX < MAXP, S_r NAO e acumulado e a Fase 4 imprime NAO MEDIDA,
//       em vez de imprimir mu_oraculo derivado de um oraculo parcial.
//   (3) Fase 0 ganha a quarta linha de ground truth, pi(10^7) = 664579.
// F_compute_ap, D_compute_ap e ref_ap ficam byte a byte como no congelado.
//
// divergencia_ap.cpp — T-091`);

// (2) quarta linha de ground truth
rep(`    long long pi4 = 0, pi5 = 0, pi6 = 0;`,
    `    long long pi4 = 0, pi5 = 0, pi6 = 0, pi7 = 0;`);
rep(`        if (i <= 1000000) pi6++;
    }`,
`        if (i <= 1000000) pi6++;
        if (i <= 10000000) pi7++;
    }`);
rep(`    GT gts[3] = { {"pi(10^4)", pi4, 1229, 10000}, {"pi(10^5)", pi5, 9592, 100000}, {"pi(10^6)", pi6, 78498, 1000000} };`,
    `    GT gts[4] = { {"pi(10^4)", pi4, 1229, 10000}, {"pi(10^5)", pi5, 9592, 100000}, {"pi(10^6)", pi6, 78498, 1000000}, {"pi(10^7)", pi7, 664579, 10000000} };`);
rep(`    for (int i = 0; i < 3; i++) {
        if (MAXP < gts[i].need)`,
`    for (int i = 0; i < 4; i++) {
        if (MAXP < gts[i].need)`);

// (3) ORA_MAX
rep(`    const long long REF_MAX = (argc > 2) ? atoll(argv[2]) : 100000LL;`,
`    const long long REF_MAX = (argc > 2) ? atoll(argv[2]) : 100000LL;
    const long long ORA_MAX = (argc > 3) ? atoll(argv[3]) : MAXP;   // T-092: teto do oraculo na Fase 2
    const bool ora_full = (ORA_MAX >= MAXP);                        // T-092`);

const faixaOld = `    printf("faixa: p <= %lld   |   oraculo de referencia ate p <= %lld${NL}${NL}", MAXP, REF_MAX);`;
const faixaNew = `    printf("faixa: p <= %lld   |   oraculo de referencia ate p <= %lld${NL}", MAXP, REF_MAX);
    printf("oraculo na Fase 2: %s (ORA_MAX = %lld)${NL}${NL}", ora_full ? "LIGADO na faixa inteira" : "DESLIGADO acima de ORA_MAX - a Fase 4 NAO sera medida", ORA_MAX);`;
rep(faixaOld, faixaNew);

// (4) a chamada do oraculo dentro da Fase 2, e a acumulacao de S_r
rep(`        int ar;
        if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); n_oraculo++; if (ar != ad) n_ora_det_errou++; if (ar != af) n_ora_fast_errou++; }
        else ar = ad;
        S_r += ar / sqrt((double)p);`,
`        int ar;
        if (ora_full) {                                              // T-092: bloco identico ao congelado
            if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); n_oraculo++; if (ar != ad) n_ora_det_errou++; if (ar != af) n_ora_fast_errou++; }
            else ar = ad;
            S_r += ar / sqrt((double)p);
        }                                                            // T-092: senao S_r nao e acumulado`);

// (5) Fase 4 so imprime se o oraculo cobriu a faixa inteira
const f4Old = `    // ---------------- FASE 4: mu contra o oraculo, na mesma faixa
    double mu_r = S_r / (double)n_tot;
    printf("-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --${NL}");`;
const f4New = `    // ---------------- FASE 4: mu contra o oraculo, na mesma faixa
    if (!ora_full) {                                                 // T-092
        printf("-- Fase 4: NAO MEDIDA nesta rodada --${NL}");
        printf("   o oraculo da Fase 2 foi desligado (ORA_MAX = %lld < MAXP = %lld).${NL}", ORA_MAX, MAXP);
        printf("   mu_oraculo, o erro de drift contra ground truth e a contagem de erros${NL}");
        printf("   de cada motor contra o oraculo NAO foram medidos em p <= %lld.${NL}", MAXP);
        printf("   Nenhuma coluna da Fase 4 desta rodada e comparavel com a de 10^6.${NL}${NL}");
        printf("   linhas gravadas em divergencias.csv: %lld${NL}", ncsv);
        printf("${NL}tempo total: %.1fs${NL}", chrono::duration<double>(chrono::high_resolution_clock::now() - T0).count());
        return 0;
    }
    double mu_r = S_r / (double)n_tot;
    printf("-- Fase 4: mu do ORACULO sobre a mesma faixa (ground truth) --${NL}");`;
rep(f4Old, f4New);

fs.writeFileSync('divergencia_ap_escala.cpp', s);
console.log('ok');
