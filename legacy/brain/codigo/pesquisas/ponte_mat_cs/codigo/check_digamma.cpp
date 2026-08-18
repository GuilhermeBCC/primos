#define _USE_MATH_DEFINES
#include <cstdio>
#include <cmath>
double digamma_re(double a, double b){
    double res=0;double ca=a,cb=b;
    while(ca<20){double d=ca*ca+cb*cb;res-=ca/d;ca+=1;}
    double m2=ca*ca+cb*cb;res+=0.5*log(m2)-ca/(2*m2);
    double z2r=ca*ca-cb*cb,z2i=2*ca*cb,pw_r=z2r,pw_i=z2i,pw_m,t_r,t_i;
    pw_m=pw_r*pw_r+pw_i*pw_i;res-=pw_r/(12*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res+=pw_r/(120*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res-=pw_r/(252*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res+=pw_r/(240*pw_m);
    t_r=pw_r*z2r-pw_i*z2i;t_i=pw_r*z2i+pw_i*z2r;pw_r=t_r;pw_i=t_i;pw_m=pw_r*pw_r+pw_i*pw_i;res-=5*pw_r/(660*pw_m);
    return res;
}
int main(){
    printf("=== Verificacao digamma ===\n");
    printf("  psi(1)     = %.10f (ref: -0.5772156649)\n", digamma_re(1,0));
    printf("  psi(0.5)   = %.10f (ref: -1.9635100260)\n", digamma_re(0.5,0));
    printf("  psi(0.25)  = %.10f (ref: -4.2274535325)\n", digamma_re(0.25,0));
    printf("\n  Re[psi(0.25+ir/2)] para r = gamma_1/2:\n");
    // For Weil: argumento é 1/4 + ir/2
    // r=0: psi(0.25) = -4.2275
    // r=10: psi(0.25+5i)
    // r=100: psi(0.25+50i)
    // Assintótica: Re[psi(a+ib)] ~ 0.5*ln(a²+b²) para b grande
    double rs[]={0,1,10,50,100,1000};
    for(double r:rs){
        double val=digamma_re(0.25,r/2);
        double asymp=0.5*log(0.0625+r*r/4);
        printf("  r=%-6.0f: psi=%.8f, asymp=%.8f, diff=%.6f\n",r,val,asymp,val-asymp);
    }
    // Phi(r) = Re[psi(1/4+ir/2)] - 0.5*ln(pi)
    printf("\n  Phi(r) = Re[psi(1/4+ir/2)] - 0.5*ln(pi):\n");
    double hlp=0.5*log(M_PI);
    for(double r:rs) printf("  r=%-6.0f: Phi=%.8f\n",r,digamma_re(0.25,r/2)-hlp);
    return 0;
}
