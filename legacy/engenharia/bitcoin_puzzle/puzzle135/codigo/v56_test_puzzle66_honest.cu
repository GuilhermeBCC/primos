/*
 * v56_test_puzzle66_honest.cu
 * PHASE 2: Minimal Kangaroo — Puzzle 66 with HONEST start (2^65)
 * Based on PROVEN V45 architecture (uint64_t tracking)
 * Fixed G.y bug. No endo, no negation map, no trivial filter.
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <time.h>

#define CHECK_CUDA(call) do { \
    cudaError_t e = call; \
    if (e != cudaSuccess) { \
        printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
        fflush(stdout); exit(1); \
    } \
} while(0)

struct u256 { uint32_t x[8]; };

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
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p)>=0){uint32_t b2;r=sub256(r,p,&b2);}return r;
}
__host__ __device__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p,&c);}return r;
}
__host__ __device__ u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){
        uint64_t c=0;
        for(int j=0;j<8;j++){
            uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;
            m[i+j]=(uint32_t)p; c=p>>32;
        }
        m[i+8]=(uint32_t)c;
    }
    uint32_t t[8]; for(int i=0;i<8;i++) t[i]=m[i];
    uint64_t c=0;
    for(int i=0;i<8;i++){
        uint64_t p=t[i]+(uint64_t)m[i+8]*977ULL+c;
        t[i]=(uint32_t)p; c=(p>>32)+m[i+8];
    }
    uint64_t p2=t[0]+c*977ULL; t[0]=(uint32_t)p2;
    uint64_t c2=(p2>>32)+c;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    p2=t[0]+c2*977ULL; t[0]=(uint32_t)p2; c2=(p2>>32)+c2;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    u256 r; for(int i=0;i<8;i++) r.x[i]=t[i];
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p)>=0){uint32_t bo;r=sub256(r,p,&bo);}
    return r;
}
__host__ __device__ u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
__host__ __device__ u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

struct Pt{u256 x,y;int inf;};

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

__host__ __device__ Pt ecmul256(Pt P, u256 k){
    Pt R={{0},{0},1}; Pt Q=P;
    for(int w=0;w<8;w++){uint32_t t=k.x[w];
        for(int i=0;i<32;i++){if(t&1)R=ecadd(R,Q);Q=ecadd(Q,Q);t>>=1;}}
    return R;
}
__host__ __device__ Pt ecmul64(Pt P, uint64_t k){
    Pt R={{0},{0},1}; Pt Q=P;
    while(k>0){if(k&1)R=ecadd(R,Q);Q=ecadd(Q,Q);k>>=1;}
    return R;
}

/* ---- Config ---- */
#define NJ 64
#define DP_MASK 0x3FFFF     /* 1 in 262144 */
#define HASH_SZ 8388617     /* prime ~8M */
#define BATCH_K 4

struct DPE {
    uint32_t state;
    uint64_t xlo;
    uint32_t type;
    uint64_t slo;
    uint64_t dist;
};

__constant__ Pt C_JUMP[NJ];
__constant__ uint64_t C_DIST[NJ];

__device__ int g_found=0;
__device__ uint64_t g_tslo, g_td, g_wslo, g_wd;
__device__ unsigned long long g_dp_count=0;

__device__ int dp_insert(uint64_t xlo, int type, uint64_t slo, uint64_t dist, DPE* ht) {
    uint32_t h = (uint32_t)(xlo % HASH_SZ);
    for (int pr = 0; pr < 64; pr++) {
        int old = atomicCAS((int*)&ht[h].state, 0, 2);
        if (old == 0) {
            ht[h].xlo = xlo; ht[h].type = type;
            ht[h].slo = slo; ht[h].dist = dist;
            __threadfence(); ht[h].state = 1;
            atomicAdd(&g_dp_count, 1ULL);
            return 0;
        }
        if (old == 1) {
            if (ht[h].xlo == xlo) {
                if (ht[h].type != (uint32_t)type) {
                    if (atomicCAS(&g_found, 0, 1) == 0) {
                        if (type == 1) {
                            g_tslo = slo; g_td = dist;
                            g_wslo = ht[h].slo; g_wd = ht[h].dist;
                        } else {
                            g_wslo = slo; g_wd = dist;
                            g_tslo = ht[h].slo; g_td = ht[h].dist;
                        }
                    }
                    return 1;
                }
                return 0;
            }
        }
        h = (h + 1) % HASH_SZ;
    }
    return 0;
}

__global__ void kern_init(Pt* pos, uint64_t* slo, uint64_t* dist, int* typ,
                          uint32_t N, Pt G, Pt Q, Pt START_PT) {
    uint32_t gid = blockIdx.x * blockDim.x + threadIdx.x;
    if (gid >= N) return;
    int type = (gid % 2 == 0) ? 1 : 2; // 1=tame, 2=wild
    // Random offset in [0, range/2) — keeps everything in uint64_t
    // range = 2^65, so range/2 = 2^64. Use full 64-bit seed.
    uint64_t seed = 0xA5A5A5A5A5A5A5A5ULL + (uint64_t)gid * 0x9E3779B97F4A7C15ULL;
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    uint64_t rlo = seed; // [0, 2^64) offset
    Pt RLO_G = ecmul64(G, rlo);
    if (type == 1) {
        // Tame: position = START_PT + rlo*G = (start_k + rlo)*G
        // scalar tracked: slo = rlo (offset from start_k)
        pos[gid] = ecadd(START_PT, RLO_G);
    } else {
        // Wild: position = Q + rlo*G = (k + rlo)*G  
        // scalar tracked: slo = rlo (offset from Q)
        pos[gid] = ecadd(Q, RLO_G);
    }
    slo[gid] = rlo; dist[gid] = 0; typ[gid] = type;
}

__global__ void kern_walk(Pt* pos, uint64_t* slo, uint64_t* dist, int* typ,
                          DPE* ht, uint32_t N, int steps) {
    __shared__ Pt sJP[NJ]; __shared__ uint64_t sJD[NJ];
    if(threadIdx.x < NJ) { sJP[threadIdx.x] = C_JUMP[threadIdx.x]; sJD[threadIdx.x] = C_DIST[threadIdx.x]; }
    __syncthreads();

    int tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid * BATCH_K >= N) return;

    Pt P[BATCH_K]; uint64_t d[BATCH_K], sl[BATCH_K];
    int tp[BATCH_K], valid[BATCH_K], J[BATCH_K];

    for(int k=0;k<BATCH_K;k++){
        int gid=tid*BATCH_K+k;
        if(gid<N){P[k]=pos[gid];d[k]=dist[gid];sl[k]=slo[gid];tp[k]=typ[gid];valid[k]=1;}
        else{valid[k]=0;}
    }

    u256 dn[BATCH_K], nm[BATCH_K], cum[BATCH_K];

    for(int s=0;s<steps;s++){
        if(g_found) break;
        int nv=0;
        for(int k=0;k<BATCH_K;k++){
            if(!valid[k]) continue;
            J[k]=P[k].x.x[0]%NJ;
            nm[k]=msub(sJP[J[k]].y, P[k].y);
            dn[k]=msub(sJP[J[k]].x, P[k].x);
            if(nv==0){cum[k]=dn[k];}
            else{int pk=-1;for(int i=k-1;i>=0;i--){if(valid[i]){pk=i;break;}}cum[k]=mmul(cum[pk],dn[k]);}
            nv++;
        }
        if(nv>0){
            int lk=-1;for(int i=BATCH_K-1;i>=0;i--){if(valid[i]){lk=i;break;}}
            u256 ic=minv(cum[lk]);
            for(int k=BATCH_K-1;k>=0;k--){
                if(!valid[k]) continue;
                u256 id;
                int pk=-1;for(int i=k-1;i>=0;i--){if(valid[i]){pk=i;break;}}
                if(pk>=0){id=mmul(ic,cum[pk]);ic=mmul(ic,dn[k]);}else{id=ic;}
                u256 lm=mmul(nm[k],id);u256 l2=mmul(lm,lm);
                u256 rx=msub(l2,P[k].x);rx=msub(rx,sJP[J[k]].x);
                u256 ry=mmul(lm,msub(P[k].x,rx));ry=msub(ry,P[k].y);
                P[k].x=rx; P[k].y=ry;
                d[k]+=sJD[J[k]];
                if((P[k].x.x[0]&DP_MASK)==0){
                    uint64_t x64=((uint64_t)P[k].x.x[1]<<32)|P[k].x.x[0];
                    dp_insert(x64,tp[k],sl[k],d[k],ht);
                }
            }
        }
    }
    for(int k=0;k<BATCH_K;k++){
        int gid=tid*BATCH_K+k;
        if(gid<N){pos[gid]=P[k];dist[gid]=d[k];slo[gid]=sl[k];}
    }
}

int main(){
    printf("================================================================\n");
    printf(" V56 PHASE 2: HONEST PUZZLE 66 | start_k=2^65 | Fixed G.y\n");
    printf(" Known answer: 0x2832ED74F2B5E35EE\n");
    printf("================================================================\n");
    fflush(stdout);

    /* CORRECT secp256k1 generator */
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    /* Puzzle 66 Q — matches proven V45 values */
    Pt Q;
    Q.x={{0xDD74CBDD,0x7A6B7282,0x38FEED5B,0x5BEFE229,0x58617DC4,0xF5A4A030,0x4E9F92D2,0x4EE2BE2D}};
    Q.y={{0xE2EB2238,0xF4CF8E72,0x259B9BAB,0x2A3D1902,0x59C29747,0x418E5164,0x62F21C90,0x7B4C61E9}};
    Q.inf=0;
    printf(" [*] Q.x = %08X%08X...\n", Q.x.x[7], Q.x.x[6]);

    /* Verify G is on curve: y^2 = x^3 + 7 */
    u256 y2 = mmul(G.y, G.y);
    u256 x3 = mmul(mmul(G.x, G.x), G.x);
    u256 seven = {{7,0,0,0,0,0,0,0}};
    u256 rhs = madd(x3, seven);
    printf(" [*] G on curve: %s\n", cmp256(&y2, &rhs)==0 ? "YES" : "NO *** BUG ***");

    /* Verify Q is on curve */
    y2 = mmul(Q.y, Q.y);
    x3 = mmul(mmul(Q.x, Q.x), Q.x);
    rhs = madd(x3, seven);
    printf(" [*] Q on curve: %s\n", cmp256(&y2, &rhs)==0 ? "YES" : "NO *** BUG ***");

    /* start_k = 2^65 */
    u256 start_k = {{0}};
    start_k.x[2] = 0x2; // 2^65 = 2 << 64
    printf(" [*] Computing 2^65 * G...\n"); fflush(stdout);
    Pt START_PT = ecmul256(G, start_k);
    printf("     Done. START.x = %08X%08X...\n", START_PT.x.x[7], START_PT.x.x[6]);

    /* Jump distances: avg ~95M = sqrt(2^65)/64 — OPTIMAL for Puzzle 66 */
    Pt h_jump[NJ]; uint64_t h_dist[NJ];
    uint64_t s=0xDEADBEEFCAFE1337ULL;
    for(int i=0;i<NJ;i++){
        s=s*6364136223846793005ULL+1442695040888963407ULL;
        h_dist[i]=(s%190000000ULL)+1; // avg ~95M
        h_jump[i]=ecmul64(G, h_dist[i]);
    }
    CHECK_CUDA(cudaMemcpyToSymbol(C_JUMP, h_jump, NJ*sizeof(Pt)));
    CHECK_CUDA(cudaMemcpyToSymbol(C_DIST, h_dist, NJ*sizeof(uint64_t)));

    uint32_t NK = 1048576;
    Pt*d_pos; uint64_t*d_slo,*d_dist; int*d_typ; DPE*d_ht;
    CHECK_CUDA(cudaMalloc(&d_pos, NK*sizeof(Pt)));
    CHECK_CUDA(cudaMalloc(&d_slo, NK*sizeof(uint64_t)));
    CHECK_CUDA(cudaMalloc(&d_dist, NK*sizeof(uint64_t)));
    CHECK_CUDA(cudaMalloc(&d_typ, NK*sizeof(int)));
    CHECK_CUDA(cudaMalloc(&d_ht, (size_t)HASH_SZ*sizeof(DPE)));
    CHECK_CUDA(cudaMemset(d_ht, 0, (size_t)HASH_SZ*sizeof(DPE)));

    printf(" [*] Spawning %u kangaroos (honest start from 2^65)...\n", NK); fflush(stdout);
    int BLK=256, GRID=(NK+BLK-1)/BLK;
    kern_init<<<GRID,BLK>>>(d_pos,d_slo,d_dist,d_typ,NK,G,Q,START_PT);
    CHECK_CUDA(cudaDeviceSynchronize());
    printf("     Herd OK!\n"); fflush(stdout);

    int GRID_W=((NK/BATCH_K)+BLK-1)/BLK;
    int stp=20;
    printf(" [*] Hunting (BATCH_K=%d, steps=%d)...\n", BATCH_K, stp); fflush(stdout);

    time_t t0=time(NULL);
    for(int epoch=0;epoch<500000;epoch++){
        kern_walk<<<GRID_W,BLK>>>(d_pos,d_slo,d_dist,d_typ,d_ht,NK,stp);
        CHECK_CUDA(cudaDeviceSynchronize());

        int found=0;
        CHECK_CUDA(cudaMemcpyFromSymbol(&found, g_found, sizeof(int)));
        if(found){
            uint64_t tslo,td,wslo,wd;
            CHECK_CUDA(cudaMemcpyFromSymbol(&tslo, g_tslo, sizeof(uint64_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&td, g_td, sizeof(uint64_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&wslo, g_wslo, sizeof(uint64_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&wd, g_wd, sizeof(uint64_t)));
            time_t t1=time(NULL); double el=difftime(t1,t0);

            printf("\n\n [!!!] COLLISION (Epoch %d, %.0fs) [!!!]\n", epoch, el);
            printf("       Tame: slo=%llu dist=%llu total=%llu\n", tslo, td, tslo+td);
            printf("       Wild: slo=%llu dist=%llu total=%llu\n", wslo, wd, wslo+wd);

            /* Tame scalar = start_k + slo_t + dist_t (mod n)
               Wild scalar = k + slo_w + dist_w (mod n)
               At collision: start_k + slo_t + dist_t = k + slo_w + dist_w
               => k = start_k + (slo_t + dist_t) - (slo_w + dist_w)
               Use u256 arithmetic to avoid uint64_t overflow */
            u256 tame_total, wild_total;
            {
                uint64_t tt = tslo + td;
                tame_total = {{(uint32_t)tt, (uint32_t)(tt>>32), 0,0,0,0,0,0}};
                uint64_t wt = wslo + wd;
                wild_total = {{(uint32_t)wt, (uint32_t)(wt>>32), 0,0,0,0,0,0}};
            }
            // candidate = start_k + tame_total - wild_total
            u256 n_ord = {{0xD0364141,0xBFD25E8C,0xAF48A03B,0xBAAEDCE6,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
            uint32_t co1;
            u256 sk_plus_tt = add256(start_k, tame_total, &co1);
            uint32_t bo1;
            u256 candidate = sub256(sk_plus_tt, wild_total, &bo1);
            if(bo1) { uint32_t co2; candidate = add256(candidate, n_ord, &co2); }

            printf("       Key: 0x");
            for(int i=7;i>=0;i--) printf("%08X",candidate.x[i]);
            printf("\n");

            /* Verify k*G == Q */
            Pt check = ecmul256(G, candidate);
            int ok = (!check.inf && cmp256(&check.x,&Q.x)==0 && cmp256(&check.y,&Q.y)==0);
            printf("       k*G == Q: %s\n", ok ? "VERIFIED!" : "NO — trying opposite sign");

            if(!ok){
                // Try: k = start_k - tame_total + wild_total
                uint32_t bo2;
                u256 sk_minus_tt = sub256(start_k, tame_total, &bo2);
                if(bo2) { uint32_t co3; sk_minus_tt = add256(sk_minus_tt, n_ord, &co3); }
                uint32_t co4;
                candidate = add256(sk_minus_tt, wild_total, &co4);
                check = ecmul256(G, candidate);
                ok = (!check.inf && cmp256(&check.x,&Q.x)==0 && cmp256(&check.y,&Q.y)==0);
                printf("       Opposite: %s\n", ok ? "VERIFIED!" : "FAILED");
            }

            if(ok){
                printf("\n  >>> PUZZLE 66 KEY: 0x");
                for(int i=7;i>=0;i--) printf("%08X",candidate.x[i]);
                printf(" <<<\n");
                FILE*fw=fopen("VITORIA_V56_P66.txt","w");
                if(fw){fprintf(fw,"KEY: 0x");for(int i=7;i>=0;i--)fprintf(fw,"%08X",candidate.x[i]);fprintf(fw,"\n");fclose(fw);}
            } else {
                printf("       False positive, continuing...\n");
                int z=0; CHECK_CUDA(cudaMemcpyToSymbol(g_found,&z,sizeof(int)));
                continue;
            }
            break;
        }

        if(epoch%50==0){
            time_t t1=time(NULL); double el=difftime(t1,t0);
            double jt=(double)(epoch+1)*NK*stp;
            unsigned long long dpc=0;
            CHECK_CUDA(cudaMemcpyFromSymbol(&dpc, g_dp_count, sizeof(unsigned long long)));
            if(el>0) printf("     Epoch %d | %.0fs | %.2fB j | %.1fM j/s | DPs: %llu\r", epoch+1,el,jt/1e9,jt/el/1e6,dpc);
            fflush(stdout);
        }
    }
    printf("\n [*] V56 session ended.\n");
    cudaFree(d_pos);cudaFree(d_slo);cudaFree(d_dist);cudaFree(d_typ);cudaFree(d_ht);
    return 0;
}
