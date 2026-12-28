"use client";
import {useEffect,useRef,useState} from "react";
import { ArrowDown } from "lucide-react";
import { HeroStatIcon } from "./hero-stat-icon";
import Image from "next/image";
import { EducationSectors } from "./education-sectors";
import { FeatureExplorer } from "./feature-explorer";
import { WhyChooseMasteremis } from "./why-choose-masteremis";
import { DeviceShowcase } from "./device-showcase";
import { DemoRequest } from "./demo-request";
import { SchoolDayBenefits } from "./school-day-benefits";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const heroStats=[
  {value:"50+",target:50,suffix:"+",decimals:0,label:"Partner institutions",icon:"institutions"},
  {value:"25,000+",target:25000,suffix:"+",decimals:0,label:"Active students",icon:"students"},
  {value:"1,200+",target:1200,suffix:"+",decimals:0,label:"Faculty & staff",icon:"staff"},
  {value:"99.9%",target:99.9,suffix:"%",decimals:1,label:"System uptime",icon:"uptime"},
  {value:"24/7",target:24,suffix:"/7",decimals:0,label:"Dedicated support",icon:"support"},
] as const;

function SchoolIllustration(){return <svg className="school-illustration" viewBox="0 0 760 680" role="img" aria-labelledby="school-art-title">
  <title id="school-art-title">School administrator connecting teachers, students and parents through Masteremis</title>
  <g className="art-cloud"><path d="M575 87c44-26 104-2 104 48 40 4 53 55 16 77H556c-32-24-18-67 17-70-11-18-7-40 2-55Z"/><path d="M96 458c-35-14-43-62-8-82-14-42 32-78 68-51 21-45 90-29 90 23 43 3 59 58 19 81-38 22-123 46-169 29Z"/></g>
  <g className="art-sun"><circle cx="96" cy="105" r="29"/><path d="M96 55V35M96 175v-20M46 105H25M166 105h-20M61 70 46 55M146 155l-15-15M61 140l-15 15M146 55l-15 15"/></g>
  <g className="art-board"><rect x="325" y="72" width="269" height="193" rx="20"/><path d="M325 117h269M356 95h37M407 95h19"/><rect x="354" y="145" width="60" height="82" rx="10"/><path d="M371 202v-25M387 202v-42M403 202v-15"/><rect x="434" y="145" width="62" height="82" rx="10"/><circle cx="465" cy="177" r="16"/><path d="M450 209h30"/><rect x="516" y="145" width="50" height="82" rx="10"/><path d="m529 198 10-15 9 7 9-24"/></g>
  <g className="art-card card-one"><rect x="75" y="225" width="168" height="101" rx="18"/><circle cx="111" cy="261" r="18"/><path d="m102 261 7 7 13-17"/><path d="M142 252h68M142 273h47M96 302h114"/></g>
  <g className="art-card card-two"><rect x="553" y="300" width="158" height="96" rx="18"/><circle cx="590" cy="337" r="17"/><path d="M581 341c3-16 18-16 21 0M590 325v-7"/><path d="M619 329h63M619 350h48M575 375h107"/></g>
  <g className="person-main">
    <path className="fill-blue" d="M280 319c35-45 106-52 151-13 39 34 35 83 44 127l38 166H245l33-172c7-40-20-75 2-108Z"/>
    <path d="M310 323c-46 22-70 63-89 111l-58 97M429 320c50 18 77 52 106 101l47 74"/>
    <path className="fill-cream" d="M312 277c0-49 34-83 77-76 39 7 58 53 40 91-16 34-64 47-94 21-14-12-23-21-23-36Z"/>
    <path className="fill-blue" d="M309 259c-6-47 34-84 80-72 31 8 50 34 46 65-23-3-45-14-60-34-9 24-35 39-66 41Z"/>
    <path d="M343 272c4 4 9 4 13 0M396 270c4 4 9 4 13 0M365 291c11 8 21 8 31-1"/>
    <path className="fill-white" d="m337 318 39 51 36-54 18 19-9 108-48 36-51-39-5-102Z"/>
    <path className="fill-teal" d="m363 349 13 20 14-21 13 77-30 53-28-55Z"/>
    <path className="fill-cream" d="M210 443c-18-4-31 7-37 23l-24 64c-6 16 13 30 27 20l61-44M536 422c16-8 31 0 40 14l37 56c9 15-8 32-24 25l-65-28"/>
    <path className="fill-navy" d="M245 599h268l-18 51H265Z"/>
  </g>
  <g className="art-laptop"><path className="fill-white" d="M248 421h245l-20 151H269Z"/><path d="M232 572h276l-18 28H249Z"/><circle cx="371" cy="495" r="18"/><path d="m361 496 8 8 15-19"/></g>
  <g className="art-pencil"><path className="fill-teal" d="m667 475 23 15-79 122-36 13 12-36Z"/><path d="m667 475 15-23 23 15-15 23M575 625l17-5-12-8Z"/></g>
  <path className="motion-line" d="M264 152c-62 11-92 38-101 69M633 260c42 4 65 17 75 40M42 590c47 17 91 24 133 21"/>
  <g className="sparkles"><path d="m269 89 9 18 19 9-19 9-9 19-9-19-19-9 19-9ZM654 576l7 14 15 7-15 7-7 15-7-15-15-7 15-7Z"/><circle cx="698" cy="245" r="7"/><circle cx="214" cy="357" r="6"/></g>
 </svg>}

export function LandingHero(){
  const [counts,setCounts]=useState<number[]>(()=>heroStats.map(({target})=>target));
  const statsRef=useRef<HTMLElement|null>(null);
  useEffect(()=>{
    const statsSection=statsRef.current;
    if(!statsSection||window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
    let frame=0;
    const observer=new IntersectionObserver((entries)=>{
      if(!entries.some((entry)=>entry.isIntersecting))return;
      observer.disconnect();
      const startTime=performance.now();
      setCounts(heroStats.map(()=>0));
      const animate=(time:number)=>{
        const progress=Math.min((time-startTime)/1800,1);
        const eased=1-Math.pow(1-progress,3);
        setCounts(heroStats.map(({target})=>target*eased));
        if(progress<1)frame=requestAnimationFrame(animate);
      };
      frame=requestAnimationFrame(animate);
    },{threshold:.25});
    observer.observe(statsSection);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
  },[]);
  return <div className="hero-only-page home-page">
    <SiteHeader page="home"/>
    <main id="top" className="illustrated-hero sketch-layout">
      <div className="hero-backdrop" aria-hidden="true"><span className="decor-grid"/><span className="decor-arc decor-arc-one"/><span className="decor-arc decor-arc-two"/><span className="decor-orbit"><i/><i/><i/></span><span className="decor-leaf decor-leaf-one"/><span className="decor-leaf decor-leaf-two"/><span className="decor-dots"/><span className="decor-ribbon ribbon-one"/><span className="decor-ribbon ribbon-two"/><span className="decor-ribbon ribbon-three"/></div>
      <div className="hero-doodle hero-doodle-one">✦</div><div className="hero-doodle hero-doodle-two">✦</div>
      <div className="shell illustrated-grid">
        <div className="illustrated-copy">
          <span className="illustrated-label"><i /> Smart school management system</span>
          <h1>Run your school<br className="hero-desktop-break" />{" "}<span>smarter.</span><br className="hero-desktop-break" />{" "}<span className="hero-tagline">Keep everyone connected.</span></h1>
          <p>One intelligent platform for administration, academics, finance and communication—so your whole school can move forward together.</p>
          <div className="illustrated-actions">
            <a className="btn btn-primary" href="#request-demo">Request a demo</a>
            <a className="hero-text-link" href="#device-views">See how it works <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="illustrated-art generated-art generated-art-portrait"><Image src="/images/masteremis-hero-illustration-v2.png" alt="Confident school administrator using Masteremis while walking with a laptop" width={1024} height={1536} priority/><div className="figure-note"><span>One connected system</span><strong>For your whole institution</strong></div></div>
      </div>
      <section className="hero-stats" aria-label="Masteremis at a glance" ref={statsRef}><div className="hero-stats-inner">{heroStats.map(({value,suffix,decimals,label,icon},index)=><div className="hero-stat" key={label}><HeroStatIcon name={icon}/><div className="hero-stat-copy"><strong aria-label={value}>{new Intl.NumberFormat("en-US",{minimumFractionDigits:decimals,maximumFractionDigits:decimals}).format(counts[index])}{suffix}</strong><span>{label}</span></div></div>)}</div></section>
    </main>
    <EducationSectors/>
    <FeatureExplorer/>
    <DeviceShowcase/>
    <WhyChooseMasteremis/>
    <SchoolDayBenefits/>
    <DemoRequest/>
    <SiteFooter/>
  </div>
}
