const makeSynth=function makeSynth(fs){
  const NS=20,MAXD=4096;
  const F=[],B=[];for(let i=0;i<NS;i++){F.push(new Float32Array(MAXD));B.push(new Float32Array(MAXD));}
  const d=new Float32Array(NS),dT=new Float32Array(NS),kJ=new Float32Array(NS),kT=new Float32Array(NS),
        loss=new Float32Array(NS),lpc=new Float32Array(NS),lpF=new Float32Array(NS),lpB=new Float32Array(NS),
        fo=new Float32Array(NS),bo=new Float32Array(NS),fi=new Float32Array(NS),bi=new Float32Array(NS);
  let nS=0,w=0,geomInit=false;
  const P={rpm:0,thr:0,load:0,fireP:1,cutMode:0,on:0,retard:0,ccGain:1,eo:92,dur:176,cyc:360,n:1,offs:[0,0,0,0],decel:0,knock:0,intake:0.3,rich:0,gain:1,four:0,io:343,idur:250,mechAmt:1,raspK:1.4,shellK:8,tickK:0.6,crackK:4,agcT:0.03,agcMax:10,bdK:0.2,bangK:2.3,screamK:0.7,turbo:0,tspd:0,nos:0,wg:0,wgLoud:0.12,crank:0};
  let crS=0,stPh=0,cmPh=0,stN=0,stR1=0,stR2=0;
  let twPh=0,twPh2=0,bovE=0,nhL=0,nhL2=0,twN=0,bovT=0,bovAge=0,bovLen=0,flPh=0,wgS=0,bovHP=0,pk1=0,pk2=0,wPh=0,wPh2=0,flA=1,flD=0.45,wgW=0,wgW2=0,
    evF0=3000,evF1=1200,evDur=0.3,evAtk=0.01,evW0=2600,evWl=0.2,evSh=2,evPs=0.12,evFl=0.9,evR0=22,evR1=9,evWf=3200;
  // normalised 2-pole band-pass (RBJ), peak gain 1
  function BP(){const o={b0:0,a1:0,a2:0,x1:0,x2:0,y1:0,y2:0,
    set(f,q){const w0=2*Math.PI*Math.min(f,0.45*fs)/fs,al=Math.sin(w0)/(2*q),n=1+al;o.b0=al/n;o.a1=-2*Math.cos(w0)/n;o.a2=(1-al)/n;},
    run(x){const y=o.b0*(x-o.x2)-o.a1*o.y1-o.a2*o.y2;o.x2=o.x1;o.x1=x;o.y2=o.y1;o.y1=y;return y;}};o.set(1000,1);return o;}
  const bpA=BP(),bpC=BP(),bpF=BP(),bpW=BP(),bpW2=BP(),bpW3=BP();
  // feedback comb with damping: gives noise the hollow, pitched colour of air in a short duct (harmonics at f, 2f, 3f...)
  function Comb(){const B=new Float32Array(4096);let w=0,l=0;return function(x,f,g,damp){const D=Math.min(4000,Math.max(2,fs/f));let p=w-D;if(p<0)p+=4096;const i0=p|0,fr=p-i0,i1=(i0+1)&4095;const yd=B[i0]+(B[i1]-B[i0])*fr;l+=(yd-l)*damp;const y=x+g*l;B[w]=y;w=(w+1)&4095;return y;};}
  const cbB=Comb(),cbW=Comb(),bpS=BP(),bpS2=BP();let thE=0,th1=0,th2=0,bovCl=false,chA=0,chB=0;
  const thf=150/fs,thr0=0.985,thc1=2*thr0*Math.cos(2*Math.PI*thf),thc2=-thr0*thr0;
  let pw=0.003;
  let rpm=0,thr=0,load=0,gain=1,phase=0;
  const env=new Float32Array(4),atk=new Float32Array(4),amp=new Float32Array(4),open=[0,0,0,0],inO=[0,0,0,0],lastMis=[0,0,0,0];
  const ienv=new Float32Array(4),bal=[1,0.92,1.06,0.96],jit=new Float32Array(4);
  let hk1=0,hk2=0,hkX=0,bd1=0,bd2=0,bodyX=0,boomE=0,boomA=0,crackE=0,crackX=0,crackG=1,shellG=1,envF=0,rb1=0,rb2=0,tickE=0,tb1=0,tb2=0,bgE=0,bgPh=0,bgF=90,bgCk=0,bgN=0,bgLP=0,bxE=0,bxN=0,bxPh=0,bxLP=0,bxLP2=0,hfT=0,hfA=0,hfE=0,hfX=0,hfR1=0,hfR2=0,sa1=0,sa2=0,sb1=0,sb2=0,scA1=0,scA2=0,scB1=0,scB2=0,sGain=0,bnT=1e9,bnA=0,bnBig=0,bnL1=0,bnL2=0,bnLo1=0,bnLo2=0,bnD=0.004,
    bEnv=0,bPk=0,bRise=false,bFl=0,bDrv=3,bR1a=0,bR1b=0,bR2a=0,bR2b=0,bC1=0,bC2=0,bD1=0,bD2=0,bDec=0.9995,bSize=0,fcT=1e9,fcA=0,fcL1=0,fcL2=0,fcLP=0,fcD=0.003;
  function setBoomF(f){const r1=0.9965,r2=0.995;bC1=2*r1*Math.cos(2*Math.PI*f/fs);bC2=2*r2*Math.cos(2*Math.PI*f*1.6/fs);bD1=-r1*r1;bD2=-r2*r2;}
  setBoomF(120);
  // acoustic shock wave (N-wave): fast positive overpressure then a longer, weaker negative phase
  function shock(tt,a,w){w=w||0.0004;return tt<0?0:tt<w?a*Math.sin(Math.PI*tt/w):tt<w*3.5?-0.5*a*Math.sin(Math.PI*(tt-w)/(w*2.5)):0;}
  const sc1=new Float32Array(4),sc2=new Float32Array(4),sy1=new Float32Array(4),sy2=new Float32Array(4),sw=[1,0.7,0.45,0.3];
  function setShell(fr){for(let k=0;k<4;k++){const f=Math.min(0.45*fs,Math.max(200,fr[k]||1000))/fs,r=0.992-k*0.0015;sc1[k]=2*r*Math.cos(2*Math.PI*f);sc2[k]=-r*r;}}
  setShell([650,1100,1900,2850]);
  const hf=165/fs,hr=0.9965,hc1=2*hr*Math.cos(2*Math.PI*hf),hc2=-hr*hr;
  const bfq=85/fs,brr=0.9975,bc1=2*brr*Math.cos(2*Math.PI*bfq),bc2=-brr*brr;
  let pop=0,popLP=0,nlp=0,endLP=0,uPrev=0,dcx=0,dcy=0,olp=0,ilp=0,ibp=0,mech=0,mlp=0,kn=0,kn1=0,kn2=0,knE=0,vt=0,vt1=0,vt2=0;
  let seed=22222;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  let decC=Math.exp(-1/(0.0009*fs));const atkC=1-Math.exp(-1/(0.00016*fs));
  const kf=6400/fs,kr=0.9982,kc1=2*kr*Math.cos(2*Math.PI*kf),kc2=-kr*kr;
  const vf=3100/fs,vr=0.995,vc1=2*vr*Math.cos(2*Math.PI*vf),vc2=-vr*vr;
  function setGeom(g){
    if(g.shell)setShell(g.shell);if(g.shellG!=null)shellG=g.shellG;if(g.crackG!=null)crackG=g.crackG;
    nS=Math.min(g.secs.length,NS);
    for(let i=0;i<nS;i++){const s=g.secs[i];dT[i]=Math.min(MAXD-4,Math.max(1.5,s.len/g.c*fs));loss[i]=Math.exp(-(s.sil?g.silLoss:0.22)*s.len);lpc[i]=s.sil?g.silLP:0.9;if(!geomInit)d[i]=dT[i];}
    for(let i=0;i<nS-1;i++){const a=g.secs[i].dia*g.secs[i].dia,b=g.secs[i+1].dia*g.secs[i+1].dia;kT[i]=(a-b)/(a+b);if(!geomInit)kJ[i]=kT[i];}
    geomInit=true;
  }
  function set(m){if(m.geom)setGeom(m.geom);if(m.bang){const a=m.bang,sz=m.size==null?1:m.size;bSize=sz;boomE=Math.max(boomE,a*0.15);boomA=0;
      // size 0 = small single (firecracker "pap"), size 1 = big multi (low boom)
      bPk=bEnv+a*0.85*(0.3+(1-0.3)*sz);bRise=true;
      if(bEnv<0.05*a)setBoomF((240+60*rnd())*(1-sz)+(100+40*rnd())*sz);
      bDrv=(m.boom?3.4:2.2)*(0.6+0.4*crackG);bDec=Math.exp(-1/(((m.boom?0.022:0.017)*sz+0.007*(1-sz))*fs));
      fcT=0;fcA=a*(1-0.65*sz);fcD=0.002+0.003*rnd();}if(m.bov){const a=Math.min(1,m.bov),r=()=>rnd();bovE=a;bovT=m.bovType||0;bovAge=0;flPh=0.3;bovCl=false;evAtk=0.002+0.004*r();evDur=(0.38+0.75*a)*(0.8+0.4*r());evF0=0.85+0.3*r();evW0=(1100+700*r());evWl=0.25+0.2*r();evFl=(1.4+1.0*a)*(0.85+0.3*r());evR0=11+3*r();evR1=8+2*r();evWf=(720+180*r())*(0.85+0.15*a);bovLen=Math.round((bovT===1?evFl*3.2:evDur*1.1+0.08)*fs);}if(m.p){if(m.p.crank&&!P.crank)thE=0.8;for(const k in m.p)P[k]=m.p[k];decC=Math.exp(-1/(0.0009*Math.sqrt(P.ccGain)*(P.four?0.8:1)*fs));}}
  function rd(buf,dl){let p=w-dl;if(p<0)p+=MAXD;const i0=p|0,fr=p-i0,i1=i0+1===MAXD?0:i0+1;return buf[i0]+(buf[i1]-buf[i0])*fr;}
  function fireDecide(i){
    const cut=P.cutMode,canFire=P.on&&rpm>250&&!(cut===1&&(P.n===1||rnd()<0.6));
    jit[i]=(rnd()-0.5)*(P.four?2.4:1.6);  // combustion varies cycle to cycle, so blowdown timing wanders slightly
    let pf=P.fireP;if(lastMis[i])pf=Math.min(1,pf+(P.four?0.3:0.5));if(cut===2)pf*=0.5;
    const fired=canFire&&rnd()<pf;
    if(fired){let a=(0.35+0.65*load)*(1+P.retard)*(P.four?0.93+0.14*rnd():0.85+0.3*rnd())*P.ccGain*(P.four?1+(bal[i]-1)*0.4:bal[i])*(lastMis[i]?1.25:1);if(cut===3)a*=1.3;amp[i]=a;lastMis[i]=0;tickE+=(0.25+0.5*Math.min(1,rpm/9000))/Math.sqrt(P.n);bodyX+=a*0.25;if(P.knock>0&&rnd()<P.knock)knE=0.5+0.5*load;}
    else{amp[i]=rpm>60?0.09*P.ccGain*(0.6+0.4*thr):0;lastMis[i]=canFire?1:0;}
    mech=Math.min(1,rpm/9000)*0.7+0.15;
    if(P.four)vt+=0.4*P.mechAmt;
  }
  function render(out,n){
    const ng=1/Math.sqrt(P.n);
    for(let s=0;s<n;s++){
      rpm+=(P.rpm-rpm)*0.0012;thr+=(P.thr-thr)*0.003;load+=(P.load-load)*0.003;gain+=(P.gain-gain)*0.002;
      if((s&15)===0){for(let i=0;i<nS;i++){d[i]+=(dT[i]-d[i])*0.0064;kJ[i]+=(kT[i]-kJ[i])*0.0128;}
        // high-rpm "scream": resonators on the 2nd and 3rd harmonics of the firing frequency
        const ff=rpm/60*P.n*(P.four?0.5:1),rr=0.955,fa=Math.min(0.45,ff*2/fs),fb=Math.min(0.45,ff*3/fs);
        scA1=2*rr*Math.cos(2*Math.PI*fa);scB1=2*rr*Math.cos(2*Math.PI*fb);scA2=scB2=-rr*rr;
        sGain=P.screamK*Math.max(0,Math.min(1,(rpm-4500)/7000))*(P.n>1?1:0.35)*(0.3+0.7*thr);}
      phase+=rpm/60/fs*360/P.cyc;if(phase>=1)phase-=1;
      const deg=phase*P.cyc;
      let src=0,turb=0,anyOpen=false,inW=0;
      for(let i=0;i<P.n;i++){
        let dd=deg-P.offs[i];if(dd<0)dd+=P.cyc;
        const op=dd>=P.eo+jit[i]&&dd<P.eo+P.dur;
        if(op&&!open[i]){fireDecide(i);env[i]=amp[i];atk[i]=0;}
        open[i]=op;
        atk[i]+=(1-atk[i])*atkC;env[i]*=decC;
        const e=env[i]*atk[i];src+=e;turb+=e;
        if(op){anyOpen=true;src+=amp[i]*(P.four?0.3:0.05)*Math.sin(Math.PI*(dd-P.eo)/P.dur);}
        let io;if(P.four){let di=dd-P.io;if(di<0)di+=P.cyc;io=di<P.idur;}else{const mm=dd%360;io=mm>250||mm<70;}
        if(io&&!inO[i]){ienv[i]=1;hkX+=0.6;}inO[i]=io;ienv[i]*=io?0.9993:0.996;inW+=ienv[i];
      }
      nlp+=((rnd()*2-1)-nlp)*0.45;
      src+=nlp*(turb*0.3*ng+0.0015*thr*P.on);
      if(boomE>0.002){boomA+=(1-boomA)*0.25;src+=boomE*boomA*2.2;boomE*=0.9975;}
      let u;
      for(let i=0;i<nS;i++){fo[i]=rd(F[i],d[i]);bo[i]=rd(B[i],d[i]);}
      if(nS>0){
        fi[0]=src+(anyOpen?-0.3:0.9)*bo[0];
        for(let j=0;j<nS-1;j++){const k=kJ[j];fi[j+1]=(1+k)*fo[j]-k*bo[j+1];bi[j]=k*fo[j]+(1-k)*bo[j+1];}
        const L=nS-1;endLP+=(fo[L]-endLP)*0.22;bi[L]=-0.6*endLP;
        for(let i=0;i<nS;i++){lpF[i]+=(fi[i]-lpF[i])*lpc[i];lpB[i]+=(bi[i]-lpB[i])*lpc[i];F[i][w]=lpF[i]*loss[i];B[i][w]=lpB[i]*loss[i];}
        w=w+1===MAXD?0:w+1;u=fo[L]-bi[L];
      }else u=src;
      const rad=u-uPrev;uPrev=u;
      ilp+=((rnd()*2-1)-ilp)*0.06;ibp+=(ilp-ibp)*0.02;
      const hk=hc1*hk1+hc2*hk2+hkX*0.005;hk2=hk1;hk1=hk;hkX*=0.9;
      const intake=((ilp-ibp)*0.5*inW*ng+hk*ng)*thr*P.intake*(0.3+rpm/16000);
      // turbo: compressor-wheel whine that rises with shaft speed, blow-off valve "pssh", nitrous hiss.
      // Levels follow the running mix level so they sit in the sound rather than on top of it.
      let tur=0,bov=0,nh=0,flM=1;const ref=Math.sqrt(pw)+0.003;
      if(P.turbo&&bovAge<bovLen){bovAge++;const t=bovAge/fs,wn5=rnd()*2-1;
        pk1+=(wn5-pk1)*0.45;pk2+=(pk1-pk2)*0.3;const soft=pk1*1.7,soft2=pk2*2.6;bovHP+=(wn5-bovHP)*0.25;const hiss=wn5-bovHP;
        if(bovT===1){
          // compressor surge (modelled on a recording): a breathy rush, then the air column in the intake duct
          // pulses ~11 times a second. Hollow, pitched air (comb ~800 Hz falling to ~450 Hz), mostly 400–2000 Hz.
          const life=Math.max(0,1-t/(evFl*3)),tail=t<evFl*2.2?1:Math.max(0,Math.cos(Math.min(1,(t-evFl*2.2)/(evFl*0.8))*Math.PI/2));
          const rush=Math.min(1,t/0.015)*(t<0.12?1:Math.exp(-(t-0.12)/0.08));
          const fe=t<0.08?0:Math.min(1,(t-0.08)/0.08)*Math.exp(-(t-0.08)/(evFl*0.8));
          flPh+=(evR1+(evR0-evR1)*life)/fs*(1+0.06*(rnd()-0.5));if(flPh>=1){flPh-=1;flA=0.75+0.45*rnd();flD=0.08+0.05*rnd();}
          const pu=flPh<flD?Math.sin(0.5*Math.PI*flPh/flD):Math.exp(-(flPh-flD)*(3+2*(1-life)));
          const fl0=0.1+0.35*life,gate=fl0+(1-fl0)*pu*flA,drive=(rush*1.3+fe*gate)*tail;
          if((s&15)===0){bpA.set(1250+500*life,0.8);bpC.set(5000,0.9);}
          const duct=cbB(soft2*drive,evWf*(0.6+0.4*life)*(1+0.03*Math.sin(t*23)),0.74,0.35);
          bov=(duct*1.1+bpA.run(soft)*(rush*1.1+fe*gate*0.3)+bpC.run(hiss)*(rush*0.25+fe*gate*0.12))*bovE*Math.max(ref,0.03)*2.0;
          flM=0.6+0.4*Math.min(1,pu);
        }else{
          // blow-off valve as a jet: boost pressure decays exponentially; jet noise loudness and brightness follow the
          // exit velocity, the valve piston chatters a little, the outlet adds a slight duct colour, and the valve
          // seats with a soft thud when the pressure is gone. The recirculating valve vents into the intake: duller, quieter.
          const rc=bovT===2,pr=Math.exp(-t/(evDur*0.5)),v=Math.sqrt(pr);
          let open=Math.min(1,t/evAtk);if(pr<0.12){open*=Math.max(0,(pr-0.05)/0.07);if(!bovCl&&pr<0.07){bovCl=true;if(!rc)thE=0.9*bovE;}}
          chA+=((rnd()*2-1)-chA)*0.03;chB+=(chA-chB)*0.03;
          const amp=open*Math.pow(pr,1.1)*(1+0.5*chB);
          if((s&15)===0){const fc=(rc?650:2300)*evF0*(0.45+0.55*v);bpA.set(fc,rc?0.9:0.65);bpC.set(fc*2.6,0.9);}
          const jet=bpA.run(wn5)*2.4+bpC.run(wn5)*(rc?0.3:1.1)+hiss*(rc?0.05:0.35)*v;
          const col=cbB(jet*0.5,evW0*(rc?0.6:1),0.32,0.7);
          bov=(jet*0.6+col*0.5)*amp*bovE*Math.max(ref,0.03)*(rc?2.6:2.8);}}
      if(thE>1e-4){const y=thc1*th1+thc2*th2+thE*(rnd()*2-1)*0.02;th2=th1;th1=y;thE*=0.995;bov+=y*Math.max(ref,0.03)*0.35;}
      if(P.turbo){const tf=1400+7800*P.tspd;twPh+=tf/fs;if(twPh>=1)twPh-=1;twPh2+=tf*2.02/fs;if(twPh2>=1)twPh2-=1;
        const wn3=rnd()*2-1;twN+=(wn3-twN)*0.35;
        tur=((Math.sin(2*Math.PI*twPh)*0.75+Math.sin(2*Math.PI*twPh2)*0.2)*(0.85+0.3*twN)*P.tspd*P.tspd*(0.35+0.65*thr)*0.32*flM+twN*0.12*P.tspd*thr)*ref;}
      if(P.nos>0){const wn4=rnd()*2-1;nhL+=(wn4-nhL)*0.75;nhL2+=(nhL-nhL2)*0.2;nh=(nhL-nhL2)*P.nos*0.7*ref;}
      const bd=bc1*bd1+bc2*bd2+bodyX*0.01;bd2=bd1;bd1=bd;bodyX*=0.8;
      // backfire, modelled on a real recording: a rough low boom (band-limited noise around 100–150 Hz plus
      // a weaker partial ~1.6× higher), ~5 ms rise, ~40–50 ms decay with a fluttering envelope, hard-saturated.
      // Successive pops overlap smoothly. No oscillators: everything is filtered noise.
      let boomRaw=0,fc=0,bng=0;
      if(bEnv>1e-4||bRise){
        if(bRise){bEnv+=(bPk-bEnv)*0.02;if(bEnv>0.96*bPk)bRise=false;}else bEnv*=bDec;
        bFl+=((rnd()*2-1)-bFl)*0.004;const flut=Math.max(0.35,Math.min(1.4,0.55+Math.abs(bFl)*6));
        const wn=rnd()*2-1;
        const r1=bC1*bR1a+bD1*bR1b+wn*0.012;bR1b=bR1a;bR1a=r1;const r2=bC2*bR2a+bD2*bR2b+wn*0.012;bR2b=bR2a;bR2a=r2;
        boomRaw=(r1+0.45*r2)*bEnv*flut*bDrv*0.38;}
      // firecracker layer (dominant on small singles): shock crack + its pipe echo + a very short 0.7–4.5 kHz burst
      if(fcT<fs*0.06){const t=fcT/fs;fcT++;
        const wn2=rnd()*2-1;fcL1+=(wn2-fcL1)*0.2;fcL2+=(fcL1-fcL2)*0.04;
        const env=Math.exp(-t/0.0045)+0.25*Math.exp(-t/0.016);
        const raw=shock(t,1.4,0.0012)+shock(t-fcD,0.6,0.0012)+(fcL1-fcL2)*3.5*env;
        fcLP+=(raw-fcLP)*(0.25+0.75*crackG);fc=fcLP*fcA*1.6;}
      if(boomRaw!==0||fc!==0)bng=Math.tanh(boomRaw+fc)*0.97;
      const y0=(rad*9+u*0.25)*ng*(P.n>1?1.35:1),ar=Math.abs(y0);envF+=(ar-envF)*(ar>envF?0.25:0.003);
      const sa=scA1*sa1+scA2*sa2+y0*0.014;sa2=sa1;sa1=sa;const sb=scB1*sb1+scB2*sb2+y0*0.014;sb2=sb1;sb1=sb;const scream=(sa*0.6+sb*0.45)*sGain;
      const wn2=rnd()*2-1;rb1+=(wn2-rb1)*0.55;rb2+=(rb1-rb2)*0.1;const rasp=(rb1-rb2)*envF;
      let shell=0;for(let k=0;k<4;k++){const yk=sc1[k]*sy1[k]+sc2[k]*sy2[k]+rad*0.02;sy2[k]=sy1[k];sy1[k]=yk;shell+=yk*sw[k];}
      let tick=0;if(tickE>0.002){const tn=rnd()*2-1;tb1+=(tn-tb1)*0.7;tb2+=(tb1-tb2)*0.25;tick=(tb1-tb2)*tickE;tickE*=0.93;}
      mlp+=((rnd()*2-1)*mech-mlp)*0.7;mech*=0.992;
      kn=kc1*kn1+kc2*kn2+(knE>0.001?(rnd()*2-1)*knE*0.05:0);kn2=kn1;kn1=kn;knE*=0.985;
      const vx=vt>0.001?(rnd()*2-1)*vt:0;vt*=0.93;const vo=vc1*vt1+vc2*vt2+vx*0.04;vt2=vt1;vt1=vo;
      // wastegate: exhaust bypassing the turbine. Through a screamer pipe it is an open, raspy shriek pulsing with each firing.
      let wgs=0;wgS+=(P.wg-wgS)*0.002;
      if(P.turbo&&wgS>0.005){const wn6=rnd()*2-1;wgW+=((rnd()*2-1)-wgW)*0.0003;wgW2+=(wn6-wgW2)*0.5;
        if((s&31)===0){const c0=(2000+800*P.tspd)*(1+wgW*4);bpW.set(c0,0.7);bpW2.set(c0*2.4,1.0);bpW3.set(380,0.8);}
        const pm=Math.min(2.4,ar/(envF+1e-6)),pulse=0.2+0.8*Math.pow(pm/1.2,1.6);
        const jet=bpW.run(wn6)*2.2+bpW2.run(wn6)*1.1+bpW3.run(wgW2)*1.4;
        const pipe=cbW(jet*0.5,(560+120*P.tspd)*(1+wgW*3),0.55,0.6);
        wgs=(jet*0.6+pipe*0.6)*wgS*P.wgLoud*ref*pulse*9;}
      // starter motor: armature growl, commutator whine (~14x armature speed) and gear-mesh rattle. Each compression
      // stroke loads it, so the motor slows, deepens and rattles harder: the rhythmic "rrr-rrr-rrr" of cranking.
      let stv=0;crS+=((P.crank?1:0)-crS)*(P.crank?0.003:0.0012);
      if(crS>0.001){const cmp=Math.pow(0.5+0.5*Math.cos(2*Math.PI*(phase*P.n+0.15)),3),ld=1-0.28*cmp;
        const fa=Math.max(8,(rpm/60)*11*ld);stPh+=fa/fs;if(stPh>=1)stPh-=1;cmPh+=fa*14/fs;if(cmPh>=1)cmPh-=1;
        const wn7=rnd()*2-1;stN+=(wn7-stN)*0.25;
        if((s&63)===0){bpS.set(2600+500*ld,2.2);bpS2.set(fa*6,1.5);}
        const growl=Math.tanh(Math.sin(2*Math.PI*stPh)*2.5)*0.45+bpS2.run(stN)*1.6;
        const whine=(Math.sin(2*Math.PI*cmPh)+0.35*Math.sin(4*Math.PI*cmPh))*(0.8+0.4*stN);
        const rattle=bpS.run(wn7)*(0.6+2.2*cmp);
        stv=(growl*0.8+whine*0.22+rattle*0.55)*(0.75+0.35*cmp)*crS*0.07;}
      let y=y0+scream+tur+bov+nh+wgs+stv+intake*0.15+mlp*0.006*P.mechAmt+kn*0.04+bd*P.bdK
        +rasp*P.raspK*(P.n>1?0.75:(P.four?1.8:1))+shell*P.shellK*shellG*ng*(P.four&&P.n===1?1.6:1)+tick*P.tickK*P.mechAmt;
      dcy=y-dcx+0.996*dcy;dcx=y;olp+=(dcy-olp)*0.62;
      pw+=(olp*olp-pw)*0.00002;const agc=Math.min(P.agcMax,Math.max(0.15,Math.pow(P.agcT/(pw+1e-7),0.3)));
      const o=olp*gain*agc+bng*P.bangK*gain;out[s]=o/(1+Math.abs(o));
    }
  }
  return {set,render};
};
class MopedProc extends AudioWorkletProcessor{constructor(){super();this.s=makeSynth(sampleRate);this.port.onmessage=e=>this.s.set(e.data);}process(i,o){const ch=o[0];this.s.render(ch[0],ch[0].length);for(let c=1;c<ch.length;c++)ch[c].set(ch[0]);return true;}}
registerProcessor("moped-proc",MopedProc);
