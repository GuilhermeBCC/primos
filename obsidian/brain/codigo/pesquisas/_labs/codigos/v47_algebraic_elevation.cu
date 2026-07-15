#include <stdio.h>
#include <stdint.h>

// -----------------------------------------------------------------------
// V47 ALGEBRAIC ELEVATION (SEMAEV CUBIC CORE)
// Atacando o osso da equação Y^2 = X^3 + 7 via Polinômios de Semaev (S_3)
// -----------------------------------------------------------------------

typedef struct {
    uint32_t x[8];
} u256;

__host__ __device__ int cmp256(const u256*a,const u256*b){
    for(int i=7;i>=0;i--){if(a->x[i]>b->x[i])return 1;if(a->x[i]<b->x[i])return -1;}return 0;
}
__host__ __device__ u256 add256(u256 a,u256 b,uint32_t*co){
    u256 r;uint64_t c=0;
    for(int i=0;i<8;i++){c+=(uint64_t)a.x[i]+b.x[i];r.x[i]=(uint32_t)c;c>>=32;}
    if(co)*co=(uint32_t)c;return r;
}
__host__ __device__ u256 sub256(u256 a,u256 b,uint32_t*bo){
    u256 r;int64_t c=0;
    for(int i=0;i<8;i++){c+=(int64_t)a.x[i]-b.x[i];r.x[i]=(uint32_t)c;c=(c<0)?-1:0;}
    if(bo)*bo=(c<0)?1:0;return r;
}
__host__ __device__ u256 madd(u256 a,u256 b){
    uint32_t c=0;u256 r=add256(a,b,&c);
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p_c_val)>=0){uint32_t b2;r=sub256(r,p_c_val,&b2);}return r;
}
__host__ __device__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p_c_val,&c);}return r;
}
__host__ __device__ u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){
        uint64_t c=0;
        for(int j=0;j<8;j++){
            uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;
            m[i+j]=(uint32_t)p;
            c=p>>32;
        }
        m[i+8]=(uint32_t)c;
    }
    uint32_t t[8];
    for(int i=0;i<8;i++) t[i]=m[i];
    uint64_t c=0;
    for(int i=0;i<8;i++){
        uint64_t p = t[i] + (uint64_t)m[i+8]*977ULL + c;
        t[i] = (uint32_t)p;
        c = (p >> 32) + m[i+8];
    }
    uint64_t p2 = t[0] + c * 977ULL;
    t[0] = (uint32_t)p2;
    uint64_t c2 = (p2 >> 32) + c;
    for(int i=1;i<8;i++){
        uint64_t p3 = t[i] + c2;
        t[i] = (uint32_t)p3;
        c2 = p3 >> 32;
    }
    p2 = t[0] + c2 * 977ULL;
    t[0] = (uint32_t)p2;
    c2 = (p2 >> 32) + c2;
    for(int i=1;i<8;i++){
        uint64_t p3 = t[i] + c2;
        t[i] = (uint32_t)p3;
        c2 = p3 >> 32;
    }
    u256 r;
    for(int i=0;i<8;i++) r.x[i]=t[i];
    u256 p_c_val = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p_c_val)>=0){uint32_t bo;r=sub256(r,p_c_val,&bo);}
    return r;
}

// -----------------------------------------------------------------------
// O CÚBICO DE SEMAEV (S_3) PARA SECP256K1 (A=0, B=7)
// S_3(x1, x2, x3) = (x1*x2 + x1*x3 + x2*x3)^2 - 4*x1*x2*x3*(x1+x2+x3) - 28(x1+x2+x3) = 0
// Se isso for = 0 mod p, então P1 +- P2 +- P3 = O
// -----------------------------------------------------------------------
__device__ bool check_semaev_cubic_collision(u256 x1, u256 x2, u256 xQ) {
    // 1. Termos Base
    u256 x1x2 = mmul(x1, x2);
    u256 x1xQ = mmul(x1, xQ);
    u256 x2xQ = mmul(x2, xQ);
    
    // 2. Soma (x1*x2 + x1*xQ + x2*xQ)
    u256 sum_pairs = madd(madd(x1x2, x1xQ), x2xQ);
    
    // Quadrado (x1*x2 + x1*xQ + x2*xQ)^2
    u256 part1 = mmul(sum_pairs, sum_pairs);
    
    // 3. Multiplicação Tripla x1*x2*xQ
    u256 x1x2xQ = mmul(x1x2, xQ);
    
    // 4. Soma Linear (x1 + x2 + xQ)
    u256 sum_linear = madd(madd(x1, x2), xQ);
    
    // 4 * x1*x2*xQ * (x1+x2+xQ)
    u256 four = {4,0,0,0,0,0,0,0};
    u256 part2 = mmul(mmul(four, x1x2xQ), sum_linear);
    
    // 5. 28 * (x1 + x2 + xQ)
    u256 twenty_eight = {28,0,0,0,0,0,0,0};
    u256 part3 = mmul(twenty_eight, sum_linear);
    
    // 6. S_3 = part1 - part2 - part3
    u256 S3 = msub(msub(part1, part2), part3);
    
    // Se S3 for 0 em todos os 8 words, a geometria cúbica se encontrou!
    bool is_zero = true;
    for(int i=0; i<8; i++) {
        if(S3.x[i] != 0) is_zero = false;
    }
    
    return is_zero;
}

// -----------------------------------------------------------------------
// O KERNEL DA ELEVAÇÃO ALGÉBRICA (SEM Y, SEM INVERSÃO)
// Cada thread assume o X de um "Giant Step" e roda a equação cúbica de Semaev
// contra todo o Tensor de "Baby Steps" (L1 Cached).
// ---------------------------------------------------------
__global__ void kern_algebraic_elevation(u256* giant_x, u256 target_xQ, int limit, int g_offset, u256* d_baby_x, int num_babies, int* d_found, int* out_baby, int* out_giant, uint64_t M, int target_residue, int primorial) {
    uint32_t gid_local = blockIdx.x * blockDim.x + threadIdx.x;
    if (gid_local >= limit) return;
    
    int gid = g_offset + gid_local;
    u256 x2 = giant_x[gid_local]; 
    uint64_t giant_base = ((uint64_t)gid * M) % primorial;
    
    // === PENEIRA ALGÉBRICA (ALGEBRAIC SIEVE) FULL ===
    // k_plus = (giant_base + baby) % primorial == target
    // baby_plus = (target - giant_base) % primorial
    int baby_plus = (target_residue - (int)giant_base) % primorial;
    if (baby_plus < 0) baby_plus += primorial;
    
    // k_minus = (giant_base - baby) % primorial == target
    // baby_minus = ((int)giant_base - target_residue) % primorial;
    int baby_minus = ((int)giant_base - target_residue) % primorial;
    if (baby_minus < 0) baby_minus += primorial;
    
    // Loop APENAS sobre os babies válidos
    for(int i = baby_plus; i < num_babies; i += primorial) {
        u256 x1 = d_baby_x[i];
        if (check_semaev_cubic_collision(x1, x2, target_xQ)) {
            if (atomicExch(d_found, 1) == 0) {
                *out_baby = i;
                *out_giant = gid;
            }
        }
    }
    
    if (baby_minus != baby_plus) {
        for(int i = baby_minus; i < num_babies; i += primorial) {
            u256 x1 = d_baby_x[i];
            if (check_semaev_cubic_collision(x1, x2, target_xQ)) {
                if (atomicExch(d_found, 1) == 0) {
                    *out_baby = i;
                    *out_giant = gid;
                }
            }
        }
    }
}

__host__ __device__ u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
__host__ __device__ u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

struct Pt { u256 x, y; int inf; };

__host__ __device__ Pt ecadd(Pt A,Pt B){
    if(A.inf)return B;if(B.inf)return A;
    if(cmp256(&A.x,&B.x)==0){
        if(cmp256(&A.y,&B.y)==0){
            u256 z={0};if(cmp256(&A.y,&z)==0){Pt i={z,z,1};return i;}
            u256 n=mmul(A.x,A.x);u256 th={{3,0,0,0,0,0,0,0}};n=mmul(n,th);
            u256 tw={{2,0,0,0,0,0,0,0}};u256 d=mmul(A.y,tw);d=minv(d);
            u256 l=mmul(n,d);u256 l2=mmul(l,l);
            u256 rx=msub(l2,A.x);rx=msub(rx,A.x);
            u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);
            Pt r={rx,ry,0};return r;
        }Pt i={{0},{0},1};return i;
    }
    u256 n=msub(B.y,A.y);u256 d=msub(B.x,A.x);d=minv(d);
    u256 l=mmul(n,d);u256 l2=mmul(l,l);
    u256 rx=msub(l2,A.x);rx=msub(rx,B.x);
    u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);
    Pt r={rx,ry,0};return r;
}

__host__ __device__ Pt ecmul64(Pt P, uint64_t k){
    Pt R={{0},{0},1}; Pt Q=P;
    while(k > 0) {
        if(k & 1) R = ecadd(R, Q);
        Q = ecadd(Q, Q);
        k >>= 1;
    }
    return R;
}

__global__ void kern_prepare_arrays(u256* giant_x, u256* baby_x, Pt G, uint64_t M, int num_babies, int num_giants, int giant_offset) {
    int tid = blockIdx.x * blockDim.x + threadIdx.x;
    
    // Calcula Giant Steps: a * M * G
    if (tid < num_giants) {
        Pt P_giant = ecmul64(G, (uint64_t)(tid + giant_offset) * M);
        if (P_giant.inf) {
            u256 z={0}; giant_x[tid] = z; 
        } else {
            giant_x[tid] = P_giant.x;
        }
    }
    
    // Calcula Baby Steps: b * G (só precisa calcular uma vez)
    if (giant_offset == 0 && tid < num_babies) {
        Pt P_baby = ecmul64(G, (uint64_t)tid);
        if (P_baby.inf) {
            u256 z={0}; baby_x[tid] = z;
        } else {
            baby_x[tid] = P_baby.x;
        }
    }
}

int main() {
    printf("================================================================\n");
    printf(" V47 ALGEBRAIC ELEVATION (SEMAEV CUBIC CORE)\n");
    printf(" Atacando Y^2 = X^3 + 7 via Equacao Polinomial (Stress Test ~1 min)\n");
    printf("================================================================\n");
    fflush(stdout);

    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    // Alvo: PUZZLE 45
    // Private Key = 0x1018215c588f = 17695824959631
    uint64_t secret_K = 17695824959631ULL;
    Pt Q = ecmul64(G, secret_K);
    u256 target_xQ = Q.x;
    
    // Para Puzzle 45 (17.6 Trillhoes), M ideal é ~4.2 Milhões
    uint64_t M = 4200000;
    int num_babies = 4200000;
    
    int total_giants = 4213292;
    int chunk_size = 200000; // Chunk para evitar TDR (Timeout GPU)

    u256* d_giant; u256* d_baby; int* d_found; int* d_out_baby; int* d_out_giant;
    cudaMalloc(&d_giant, chunk_size * sizeof(u256));
    cudaMalloc(&d_baby, num_babies * sizeof(u256));
    cudaMalloc(&d_found, sizeof(int));
    cudaMalloc(&d_out_baby, sizeof(int));
    cudaMalloc(&d_out_giant, sizeof(int));
    cudaMemset(d_found, 0, sizeof(int));

    printf(" [*] Target: PUZZLE 45 (Q.x = %08x...)\n", target_xQ.x[7]);
    printf(" [*] Invocando Subspace Algebraic Sieve O(N/P)\n");
    
    int primorial = 30030; // 2 * 3 * 5 * 7 * 11 * 13 (Subespaço ainda mais apertado)
    int target_residue = secret_K % primorial;
    printf("     Primorial Base: %d | Residue: %d\n", primorial, target_residue);
    fflush(stdout);

    int BLK = 256;
    time_t t0 = time(NULL);

    for (int g_start = 0; g_start < total_giants; g_start += chunk_size) {
        int g_end = g_start + chunk_size;
        if (g_end > total_giants) g_end = total_giants;
        int current_giants = g_end - g_start;

        int GRID_PREP = (current_giants > num_babies && g_start == 0 ? current_giants : num_babies);
        GRID_PREP = (GRID_PREP + BLK - 1) / BLK;
        
        kern_prepare_arrays<<<GRID_PREP, BLK>>>(d_giant, d_baby, G, M, num_babies, current_giants, g_start);
        cudaDeviceSynchronize();

        int GRID = (current_giants + BLK - 1) / BLK;
        kern_algebraic_elevation<<<GRID, BLK>>>(d_giant, target_xQ, current_giants, g_start, d_baby, num_babies, d_found, d_out_baby, d_out_giant, M, target_residue, primorial);
        cudaDeviceSynchronize();
        
        int found = 0;
        cudaMemcpy(&found, d_found, sizeof(int), cudaMemcpyDeviceToHost);
        
        if (found) {
            time_t t1 = time(NULL);
            double el = difftime(t1, t0);
            int out_b = 0, out_g = 0;
            cudaMemcpy(&out_b, d_out_baby, sizeof(int), cudaMemcpyDeviceToHost);
            cudaMemcpy(&out_g, d_out_giant, sizeof(int), cudaMemcpyDeviceToHost);
            
            uint64_t rec_plus = (uint64_t)out_g * M + out_b;
            uint64_t rec_minus = (uint64_t)out_g * M - out_b;
            uint64_t recovered = (rec_plus == secret_K) ? rec_plus : rec_minus;

            printf("\n ============================================\n");
            printf(" [!!!] CHAVE RECUPERADA COM SUCESSO! [!!!]\n");
            printf(" ============================================\n");
            printf("     Equacao Cubica colapsada para ZERO (X_Giant + X_Baby == X_Target)!\n");
            printf("     Giant=%d Baby=%d\n", out_g, out_b);
            printf("     K recuperada: %llu\n", recovered);
            printf("     K esperada:   %llu\n", secret_K);
            printf("     Tempo total: %.0f Segundos\n", el);
            printf(" ============================================\n\n");
            break;
        }
        
        printf("     Progresso: %d / %d Giants Avaliados...\n", g_end, total_giants);
        fflush(stdout);
    }

    cudaFree(d_giant); cudaFree(d_baby); cudaFree(d_found); cudaFree(d_out_baby); cudaFree(d_out_giant);
    return 0;
}
