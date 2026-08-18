/*
 * v29_kangaroo_cuda.cu - Kangaroo V29 (Coordenadas Verificadas + Validação Criptográfica)
 *
 * Puzzle #66 RESOLVIDO: chave = 0x2832ed74f2b5e35ee
 * Este motor valida que nosso engine é capaz de encontrar essa chave.
 *
 * Fixes vs V28:
 * 1. Coordenadas Q_pub CORRETAS e VERIFICADAS (Y^2 = X^3+7 mod p confirmado)
 * 2. Hash insertion com 3-state protocol (0=empty, 2=writing, 1=ready)
 * 3. Verificação pós-colisão: computa key*G e compara com Q_pub
 * 4. Diagnósticos de progresso detalhados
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

__device__ __constant__ u256 P_C = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
                                     0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};

/* ---------- 256-bit Modular Arithmetic ---------- */
__device__ int cmp256(const u256*a,const u256*b){
    for(int i=7;i>=0;i--){if(a->x[i]>b->x[i])return 1;if(a->x[i]<b->x[i])return -1;}return 0;
}
__device__ u256 add256(u256 a,u256 b,uint32_t*co){
    u256 r;uint64_t c=0;
    for(int i=0;i<8;i++){c+=(uint64_t)a.x[i]+b.x[i];r.x[i]=(uint32_t)c;c>>=32;}
    if(co)*co=(uint32_t)c;return r;
}
__device__ u256 sub256(u256 a,u256 b,uint32_t*bo){
    u256 r;int64_t c=0;
    for(int i=0;i<8;i++){c+=(int64_t)a.x[i]-b.x[i];r.x[i]=(uint32_t)c;c=(c<0)?-1:0;}
    if(bo)*bo=(c<0)?1:0;return r;
}
__device__ u256 madd(u256 a,u256 b){
    uint32_t c=0;u256 r=add256(a,b,&c);
    if(c||cmp256(&r,&P_C)>=0){uint32_t b2;r=sub256(r,P_C,&b2);}return r;
}
__device__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    if(bo){uint32_t c;r=add256(r,P_C,&c);}return r;
}
__device__ u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){uint64_t c=0;for(int j=0;j<8;j++){
        uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;m[i+j]=(uint32_t)p;c=p>>32;}m[i+8]=(uint32_t)c;}
    /* Secp256k1 fast reduction */
    uint64_t K=0x1000003D1ULL;uint32_t t[8];for(int i=0;i<8;i++)t[i]=m[i];
    uint64_t c=0;for(int i=0;i<8;i++){uint64_t p=t[i]+(uint64_t)m[i+8]*K+c;t[i]=(uint32_t)p;c=p>>32;}
    uint64_t p2=t[0]+c*K;t[0]=(uint32_t)p2;c=p2>>32;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c;t[i]=(uint32_t)p3;c=p3>>32;}
    p2=t[0]+c*K;t[0]=(uint32_t)p2;c=p2>>32;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c;t[i]=(uint32_t)p3;c=p3>>32;}
    u256 r;for(int i=0;i<8;i++)r.x[i]=t[i];
    if(cmp256(&r,&P_C)>=0){uint32_t bo;r=sub256(r,P_C,&bo);}return r;
}
__device__ u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
__device__ u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

/* ---------- EC Point Operations ---------- */
struct Pt{u256 x,y;int inf;};

__device__ Pt ecadd(Pt A,Pt B){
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
__device__ Pt ecmul(Pt P,uint64_t klo,uint64_t khi){
    Pt R={{0},{0},1};Pt Q=P;uint64_t k[2]={klo,khi};
    for(int w=0;w<2;w++){uint64_t t=k[w];
    for(int i=0;i<64;i++){if(t&1)R=ecadd(R,Q);Q=ecadd(Q,Q);t>>=1;}}return R;
}

/* ---------- Config ---------- */
#define NJ 32
#define DP_MASK 0x3FFF      /* 1 in 16384 — prevents Hash overflow for >10B jumps */
#define HASH_SZ 4194319    /* prime ~4M to hold the DPs */

struct DPE{uint32_t state;uint64_t xlo;uint32_t type;uint64_t slo,shi,dist;};

__device__ Pt g_JP[NJ];
__device__ uint64_t g_JD[NJ];
__device__ int g_found=0;
__device__ uint64_t g_tslo,g_tshi,g_td,g_wslo,g_wshi,g_wd;

/* ---------- Hash Insert (3-state: 0=empty, 2=writing, 1=ready) ---------- */
/* Returns 1 if merged with a kangaroo of the SAME type, 0 otherwise */
__device__ int dp_insert(uint64_t xlo,int type,uint64_t slo,uint64_t shi,uint64_t dist,DPE*ht){
    uint32_t h=(uint32_t)(xlo%HASH_SZ);
    for(int pr=0;pr<64;pr++){
        int old=atomicCAS((int*)&ht[h].state,0,2); /* try claim empty slot */
        if(old==0){
            /* We claimed it. Write data, then mark ready */
            ht[h].xlo=xlo;ht[h].type=type;
            ht[h].slo=slo;ht[h].shi=shi;ht[h].dist=dist;
            __threadfence(); /* ensure writes visible before marking ready */
            ht[h].state=1;
            return 0;
        }
        if(old==1){ /* slot ready — safe to read */
            if(ht[h].xlo==xlo){
                if(ht[h].type!=(uint32_t)type){
                    if(atomicCAS(&g_found,0,1)==0){
                        if(type==1){
                            g_tslo=slo;g_tshi=shi;g_td=dist;
                            g_wslo=ht[h].slo;g_wshi=ht[h].shi;g_wd=ht[h].dist;
                        }else{
                            g_wslo=slo;g_wshi=shi;g_wd=dist;
                            g_tslo=ht[h].slo;g_tshi=ht[h].shi;g_td=ht[h].dist;
                        }
                    }
                    return 0;
                } else {
                    return 1; /* MERGED! */
                }
            }
        }
        /* old==2 means another thread writing — skip this slot */
        h=(h+1)%HASH_SZ;
    }
    return 0;
}

/* ---------- Kernels ---------- */
__global__ void kern_init_jumps(Pt G,uint64_t avg){
    if(threadIdx.x==0&&blockIdx.x==0){
        uint64_t s=0xDEADBEEFCAFE1337ULL;
        for(int i=0;i<NJ;i++){
            s=s*6364136223846793005ULL+1442695040888963407ULL;
            uint64_t d=(s%avg)+1;g_JD[i]=d;g_JP[i]=ecmul(G,d,0);
        }
    }
}

__global__ void kern_init_pos(Pt G,Pt Q,Pt*pos,uint64_t*slo,uint64_t*shi,
                              uint64_t*dist,int*typ,int off,int cnt){
    int lid=blockIdx.x*blockDim.x+threadIdx.x;
    if(lid>=cnt)return;
    int gid=off+lid;
    uint64_t seed=0xA5A5A5A5A5A5A5A5ULL+(uint64_t)gid*0x9E3779B97F4A7C15ULL;
    seed=seed*6364136223846793005ULL+1442695040888963407ULL;uint64_t rlo=seed;
    seed=seed*6364136223846793005ULL+1442695040888963407ULL;uint64_t rhi=seed;
    dist[lid]=0;
    if(gid%2==0){
        typ[lid]=1;slo[lid]=rlo;shi[lid]=2+(rhi%4);
        pos[lid]=ecmul(G,rlo,2+(rhi%4));
    }else{
        typ[lid]=2;slo[lid]=rlo;shi[lid]=rhi&1;
        Pt o=ecmul(G,rlo,rhi&1);pos[lid]=ecadd(Q,o);
    }
}

#define BATCH_K 8

__global__ void kern_burst(Pt*pos,uint64_t*slo,uint64_t*shi,uint64_t*dist,
                           int*typ,DPE*ht,int N,int steps, Pt Q_target, Pt G_gen, int epoch){
    __shared__ Pt sJP[NJ];__shared__ uint64_t sJD[NJ];
    if(threadIdx.x<NJ){sJP[threadIdx.x]=g_JP[threadIdx.x];sJD[threadIdx.x]=g_JD[threadIdx.x];}
    __syncthreads();

    int tid=blockIdx.x*blockDim.x+threadIdx.x;
    if(tid*BATCH_K >= N) return;

    Pt P[BATCH_K];
    uint64_t d[BATCH_K], sl[BATCH_K], sh[BATCH_K];
    int tp[BATCH_K], valid[BATCH_K], J[BATCH_K];

    for (int k = 0; k < BATCH_K; k++) {
        int gid = tid * BATCH_K + k;
        if (gid < N) {
            P[k] = pos[gid]; d[k] = dist[gid];
            sl[k] = slo[gid]; sh[k] = shi[gid];
            tp[k] = typ[gid]; valid[k] = 1;
        } else { valid[k] = 0; }
    }

    u256 dn[BATCH_K], nm[BATCH_K], cum[BATCH_K];

    for(int s=0; s<steps; s++){
        if(g_found) break;

        int num_valid = 0;
        for (int k = 0; k < BATCH_K; k++) {
            if (!valid[k]) continue;
            J[k] = P[k].x.x[0] % NJ;
            Pt Q = sJP[J[k]];
            
            // Assume P != Q (Probabilidade 1 em 2^256)
            nm[k] = msub(Q.y, P[k].y);
            dn[k] = msub(Q.x, P[k].x);
            
            if (num_valid == 0) {
                cum[k] = dn[k];
            } else {
                int prev_k = -1;
                for (int pk = k - 1; pk >= 0; pk--) { if (valid[pk]) { prev_k = pk; break; } }
                cum[k] = mmul(cum[prev_k], dn[k]);
            }
            num_valid++;
        }

        if (num_valid > 0) {
            int last_k = -1;
            for (int pk = BATCH_K - 1; pk >= 0; pk--) { if (valid[pk]) { last_k = pk; break; } }
            
            u256 inv_cum = minv(cum[last_k]);

            for (int k = BATCH_K - 1; k >= 0; k--) {
                if (!valid[k]) continue;
                
                u256 inv_dn;
                int prev_k = -1;
                for (int pk = k - 1; pk >= 0; pk--) { if (valid[pk]) { prev_k = pk; break; } }

                if (prev_k >= 0) {
                    inv_dn = mmul(inv_cum, cum[prev_k]);
                    inv_cum = mmul(inv_cum, dn[k]);
                } else {
                    inv_dn = inv_cum;
                }

                Pt Q = sJP[J[k]];
                u256 lm = mmul(nm[k], inv_dn);
                u256 l2 = mmul(lm, lm);
                u256 rx = msub(l2, P[k].x); rx = msub(rx, Q.x);
                u256 ry = mmul(lm, msub(P[k].x, rx)); ry = msub(ry, P[k].y);
                
                P[k].x = rx;
                P[k].y = ry;
                d[k] += sJD[J[k]];

                if ((P[k].x.x[0] & DP_MASK) == 0) {
                    uint64_t x64 = ((uint64_t)P[k].x.x[1] << 32) | P[k].x.x[0];
                    if (dp_insert(x64, tp[k], sl[k], sh[k], d[k], ht)) {
                        int gid = tid * BATCH_K + k;
                        uint64_t seed = 0xA5A5A5A5A5A5A5A5ULL + (uint64_t)(gid + epoch * N + d[k]) * 0x9E3779B97F4A7C15ULL;
                        seed = seed * 6364136223846793005ULL + 1442695040888963407ULL; uint64_t rlo = seed;
                        seed = seed * 6364136223846793005ULL + 1442695040888963407ULL; uint64_t rhi = seed;
                        d[k] = 0;
                        if (tp[k] == 1) {
                            sl[k] = rlo; sh[k] = 2 + (rhi % 4);
                            P[k] = ecmul(G_gen, rlo, sh[k]);
                        } else {
                            sl[k] = rlo; sh[k] = rhi & 1;
                            Pt o = ecmul(G_gen, rlo, sh[k]); P[k] = ecadd(Q_target, o);
                        }
                    }
                }
            }
        }
    }

    for (int k = 0; k < BATCH_K; k++) {
        int gid = tid * BATCH_K + k;
        if (gid < N) {
            pos[gid] = P[k]; dist[gid] = d[k];
            slo[gid] = sl[k]; shi[gid] = sh[k];
        }
    }
}

/* Verification kernel: compute key*G and check against Q_pub */
__global__ void kern_verify(Pt G,Pt Q_expected,uint64_t klo,uint64_t khi,int*result){
    if(threadIdx.x==0&&blockIdx.x==0){
        Pt R=ecmul(G,klo,khi);
        *result=(cmp256(&R.x,&Q_expected.x)==0 && cmp256(&R.y,&Q_expected.y)==0)?1:0;
    }
}

int main(){
    printf("================================================================\n");
    printf("  V29 KANGAROO CUDA - Bitcoin Puzzle #66 [Verified Coords]\n");
    printf("================================================================\n");fflush(stdout);

    cudaDeviceProp prop;CHECK_CUDA(cudaGetDeviceProperties(&prop,0));
    printf("  GPU: %s | VRAM: %zu MB | SMs: %d\n",
           prop.name,prop.totalGlobalMem/(1024*1024),prop.multiProcessorCount);fflush(stdout);

    /* Generator G (secp256k1) */
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    /* Puzzle #66 Q_pub — compressed: 024ee2be2d4e9f92d2f5a4a03058617dc45befe22938feed5b7a6b7282dd74cbdd */
    /* Y^2 = X^3+7 mod p VERIFIED ✓ */
    Pt Q;
    Q.x={{0xdd74cbdd,0x7a6b7282,0x38feed5b,0x5befe229,0x58617dc4,0xf5a4a030,0x4e9f92d2,0x4ee2be2d}};
    Q.y={{0xe2eb2238,0xf4cf8e72,0x259b9bab,0x2a3d1902,0x59c29747,0x418e5164,0x62f21c90,0x7b4c61e9}};
    Q.inf=0;

    printf("  Target: Puzzle #66 (2^65 <= key < 2^66)\n");
    printf("  Q.x = %08x%08x...%08x\n",Q.x.x[7],Q.x.x[6],Q.x.x[0]);fflush(stdout);

    /* Step 0: Verify known answer */
    printf("  [0] Verifying known key 0x2832ed74f2b5e35ee on GPU...\n");fflush(stdout);
    int*d_vr;CHECK_CUDA(cudaMalloc(&d_vr,sizeof(int)));
    kern_verify<<<1,1>>>(G,Q,0x832ed74f2b5e35eeULL,0x2ULL,d_vr);
    CHECK_CUDA(cudaDeviceSynchronize());
    int vr=0;CHECK_CUDA(cudaMemcpy(&vr,d_vr,sizeof(int),cudaMemcpyDeviceToHost));
    cudaFree(d_vr);
    if(vr){printf("  [0] VERIFIED: 0x2832ed74f2b5e35ee * G == Q_pub ✓\n");}
    else{printf("  [0] FAILED: key*G != Q_pub. Coordinates or EC math is wrong!\n");fflush(stdout);return 1;}
    fflush(stdout);

    /* Step 1: Init jump table */
    /* For Pollard's Kangaroo, mean jump size should be sqrt(N) = sqrt(2^65) \approx 6.07 * 10^9.
       Since our jump is (s % avg_jump) + 1, we set avg_jump = 12,000,000,000 to get a mean of 6 billion. */
    uint64_t avg_jump=12000000000ULL; 
    printf("  [1] Init %d jump points (avg_mean=~6B)...\n",NJ);fflush(stdout);
    kern_init_jumps<<<1,1>>>(G,avg_jump);CHECK_CUDA(cudaDeviceSynchronize());
    printf("  [1] Done.\n");fflush(stdout);

    /* Step 2: Allocate kangaroos */
    int BLK=128,THR=128;
    int NK=BLK * THR * BATCH_K; // 131072 kangaroos!
    printf("  [2] Allocating %d kangaroos (Batch K=%d)...\n",NK, BATCH_K);fflush(stdout);

    Pt*d_pos;uint64_t*d_slo,*d_shi,*d_dist;int*d_typ;DPE*d_ht;
    CHECK_CUDA(cudaMalloc(&d_pos,NK*sizeof(Pt)));
    CHECK_CUDA(cudaMalloc(&d_slo,NK*sizeof(uint64_t)));
    CHECK_CUDA(cudaMalloc(&d_shi,NK*sizeof(uint64_t)));
    CHECK_CUDA(cudaMalloc(&d_dist,NK*sizeof(uint64_t)));
    CHECK_CUDA(cudaMalloc(&d_typ,NK*sizeof(int)));
    CHECK_CUDA(cudaMalloc(&d_ht,(size_t)HASH_SZ*sizeof(DPE)));
    CHECK_CUDA(cudaMemset(d_ht,0,(size_t)HASH_SZ*sizeof(DPE)));

    size_t used=NK*(sizeof(Pt)+3*sizeof(uint64_t)+sizeof(int))+(size_t)HASH_SZ*sizeof(DPE);
    printf("  [2] VRAM: ~%zu MB used\n",used/(1024*1024));fflush(stdout);

    /* Step 3: Init positions in TDR-safe batches */
    printf("  [3] Computing starting positions (batches of 256)...\n");fflush(stdout);
    int bs=256;
    for(int off=0;off<NK;off+=bs){
        int cnt=(NK-off<bs)?NK-off:bs;
        kern_init_pos<<<(cnt+63)/64,64>>>(G,Q,d_pos+off,d_slo+off,d_shi+off,
                                           d_dist+off,d_typ+off,off,cnt);
        CHECK_CUDA(cudaDeviceSynchronize());
        if((off/bs)%16==0){printf("      batch %d/%d\n",off/bs+1,(NK+bs-1)/bs);fflush(stdout);}
    }
    printf("  [3] All kangaroos ready.\n");fflush(stdout);

    /* Step 4: Search loop */
    int stp=2000;  /* more steps per burst for efficiency */
    printf("  [4] Searching (%d steps/burst, DP=1/%d)...\n",stp,DP_MASK+1);fflush(stdout);

    int epoch=0;
    time_t t0=time(NULL);
    while(1){
        kern_burst<<<BLK,THR>>>(d_pos,d_slo,d_shi,d_dist,d_typ,d_ht,NK,stp,Q,G,epoch);
        CHECK_CUDA(cudaDeviceSynchronize());
        epoch++;

        int found=0;
        cudaMemcpyFromSymbol(&found,g_found,sizeof(int));
        if(found){
            uint64_t tslo,tshi,td,wslo,wshi,wd;
            cudaMemcpyFromSymbol(&tslo,g_tslo,sizeof(uint64_t));
            cudaMemcpyFromSymbol(&tshi,g_tshi,sizeof(uint64_t));
            cudaMemcpyFromSymbol(&td,g_td,sizeof(uint64_t));
            cudaMemcpyFromSymbol(&wslo,g_wslo,sizeof(uint64_t));
            cudaMemcpyFromSymbol(&wshi,g_wshi,sizeof(uint64_t));
            cudaMemcpyFromSymbol(&wd,g_wd,sizeof(uint64_t));

            /* 128-bit addition */
            uint64_t Tlo=tslo+td;uint64_t Thi=tshi+(Tlo<tslo?1:0);
            uint64_t Wlo=wslo+wd;uint64_t Whi=wshi+(Wlo<wslo?1:0);
            /* 128-bit subtraction: S = T - W */
            uint64_t Slo,Shi;
            if(Thi>Whi||(Thi==Whi&&Tlo>=Wlo)){
                Slo=Tlo-Wlo;Shi=Thi-Whi-(Tlo<Wlo?1:0);
            }else{
                Slo=Wlo-Tlo;Shi=Whi-Thi-(Wlo<Tlo?1:0);
            }

            time_t t1=time(NULL);
            printf("\n  *** COLLISION (epoch %d, %ld sec) ***\n",epoch,(long)(t1-t0));
            printf("  Tame: s=0x%llx%016llx d=%llu\n",tshi,tslo,td);
            printf("  Wild: s=0x%llx%016llx d=%llu\n",wshi,wslo,wd);
            printf("  Candidate key: 0x%llx%016llx\n",Shi,Slo);fflush(stdout);

            /* Verify candidate on GPU */
            int*d_v2;CHECK_CUDA(cudaMalloc(&d_v2,sizeof(int)));
            kern_verify<<<1,1>>>(G,Q,Slo,Shi,d_v2);
            CHECK_CUDA(cudaDeviceSynchronize());
            int v2=0;CHECK_CUDA(cudaMemcpy(&v2,d_v2,sizeof(int),cudaMemcpyDeviceToHost));
            cudaFree(d_v2);

            if(v2){
                printf("  ✅ VERIFIED: key * G == Q_pub\n");
                printf("  🔑 PRIVATE KEY: 0x%llx%016llx\n\n",Shi,Slo);
                fflush(stdout);break;
            }else{
                printf("  ❌ FALSE POSITIVE: key * G != Q_pub. Continuing search...\n");
                fflush(stdout);
                /* Reset collision flag and continue */
                int zero=0;
                cudaMemcpyToSymbol(g_found,&zero,sizeof(int));
            }
        }
        if(epoch%20==0){
            time_t t1=time(NULL);double el=difftime(t1,t0);
            double jt=(double)epoch*NK*stp;
            printf("  Epoch %d | %.0fs | %.1fB jumps | %.1fM j/s\n",
                   epoch,el,jt/1e9,jt/el/1e6);fflush(stdout);
        }
    }

    cudaFree(d_pos);cudaFree(d_slo);cudaFree(d_shi);cudaFree(d_dist);cudaFree(d_typ);cudaFree(d_ht);
    return 0;
}
