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
    if(cmp256(&r,&P_C)>=0){
        uint32_t bo;
        r=sub256(r,P_C,&bo);
    }
    return r;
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
        typ[lid]=1;slo[lid]=(rlo % (1ULL<<44)) + (1ULL<<44);shi[lid]=0;
        pos[lid]=ecmul(G,slo[lid],0);
    }else{
        typ[lid]=2;slo[lid]=rlo&0xFFFFFFFFULL;shi[lid]=0;
        Pt o=ecmul(G,slo[lid],0);pos[lid]=ecadd(Q,o);
    }
}

__global__ void kern_burst(Pt*pos,uint64_t*slo,uint64_t*shi,uint64_t*dist,
                           int*typ,DPE*ht,int N,int steps, Pt Q_target, Pt G_gen, int epoch){
    __shared__ Pt sJP[NJ];__shared__ uint64_t sJD[NJ];
    if(threadIdx.x<NJ){sJP[threadIdx.x]=g_JP[threadIdx.x];sJD[threadIdx.x]=g_JD[threadIdx.x];}
    __syncthreads();
    int tid=blockIdx.x*blockDim.x+threadIdx.x;if(tid>=N)return;
    Pt P=pos[tid];uint64_t d=dist[tid];uint64_t sl=slo[tid],sh=shi[tid];int tp=typ[tid];
    for(int s=0;s<steps;s++){
        if(g_found)break;
        int j=P.x.x[0]%NJ;
        Pt Q=sJP[j];
        if(cmp256(&P.x,&Q.x)!=0){
            u256 nm=msub(Q.y,P.y);u256 dn=msub(Q.x,P.x);dn=minv(dn);
            u256 lm=mmul(nm,dn);u256 l2=mmul(lm,lm);
            u256 rx=msub(l2,P.x);rx=msub(rx,Q.x);
            u256 ry=mmul(lm,msub(P.x,rx));ry=msub(ry,P.y);
            P.x=rx;P.y=ry;
        }else{P=ecadd(P,Q);}
        d+=sJD[j];
        if((P.x.x[0]&DP_MASK)==0){
            uint64_t x64=((uint64_t)P.x.x[1]<<32)|P.x.x[0];
            if(dp_insert(x64,tp,sl,sh,d,ht)){
                /* RESTART KANGAROO (Anti-Merge) */
                uint64_t seed=0xA5A5A5A5A5A5A5A5ULL+(uint64_t)(tid+epoch*N+d)*0x9E3779B97F4A7C15ULL;
                seed=seed*6364136223846793005ULL+1442695040888963407ULL;uint64_t rlo=seed;
                seed=seed*6364136223846793005ULL+1442695040888963407ULL;uint64_t rhi=seed;
                d=0;
                if(tp==1){
                    sl=(rlo % (1ULL<<44)) + (1ULL<<44);sh=0;
                    P=ecmul(G_gen,sl,sh);
                }else{
                    sl=rlo&0xFFFFFFFFULL;sh=0;
                    Pt o=ecmul(G_gen,sl,sh);P=ecadd(Q_target,o);
                }
            }
        }
    }
    pos[tid]=P;dist[tid]=d;slo[tid]=sl;shi[tid]=sh;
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
    printf("  V30 KANGAROO CUDA - Herd Bounding (Puzzle #66)\n");
    printf("================================================================\n");fflush(stdout);

    cudaDeviceProp prop;CHECK_CUDA(cudaGetDeviceProperties(&prop,0));
    printf("  GPU: %s | VRAM: %zu MB | SMs: %d\n",
           prop.name,prop.totalGlobalMem/(1024*1024),prop.multiProcessorCount);fflush(stdout);

    /* Generator G (secp256k1) */
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    /* Target: 45-bit (Test that works instantly) */
    Pt Q;
    Q.x = {{0xd6e9e0df, 0xae993599, 0x1a47f820, 0x5e603798, 0xe77d674f, 0x65230fe2, 0xc083c6f8, 0x86bb3cf8}};
    Q.y = {{0xa8270f60, 0xfe856902, 0xb79fc0b7, 0x3532ed4e, 0xc66058d3, 0x68e1adfb, 0x3a2d03a2, 0x7075a5e8}};
    Q.inf=0;

    printf("  Target: Topological 45-bit Puzzle (2^44 <= key < 2^45)\n");
    printf("  Q.x = %08x%08x...%08x\n",Q.x.x[7],Q.x.x[6],Q.x.x[0]);fflush(stdout);

    /* Step 0: Verify known answer */
    printf("  [0] Verifying known key 0x1018215c588f on GPU...\n");fflush(stdout);
    int*d_vr;CHECK_CUDA(cudaMalloc(&d_vr,sizeof(int)));
    kern_verify<<<1,1>>>(G,Q,0x1018215c588fULL,0ULL,d_vr);
    CHECK_CUDA(cudaDeviceSynchronize());
    int vr=0;CHECK_CUDA(cudaMemcpy(&vr,d_vr,sizeof(int),cudaMemcpyDeviceToHost));
    cudaFree(d_vr);
    if(vr){printf("  [0] VERIFIED: 0x1018215c588f * G == Q_pub ✓\n");}
    else{printf("  [0] FAILED: key*G != Q_pub. Coordinates or EC math is wrong!\n");fflush(stdout);return 1;}
    fflush(stdout);

    /* Step 1: Init jump table */
    uint64_t avg_jump=4000000ULL; 
    printf("  [1] Init %d jump points (avg_mean=~4M)...\n",NJ);fflush(stdout);
    kern_init_jumps<<<1,1>>>(G,avg_jump);CHECK_CUDA(cudaDeviceSynchronize());
    printf("  [1] Done.\n");fflush(stdout);

    /* Step 2: Allocate kangaroos */
    int NK=32768;int BLK=256,THR=128;
    printf("  [2] Allocating %d kangaroos (Herd Bounding)...\n",NK);fflush(stdout);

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
