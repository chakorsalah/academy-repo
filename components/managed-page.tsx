/* eslint-disable @next/next/no-img-element */
import Link from './locale-link';
import { getDictionary } from '@/lib/i18n';
import { RichText } from '@payloadcms/richtext-lexical/react';
import { publishedArticles, publishedReports, publishedBooks, publishedSettings, mediaURL } from '@/lib/cms';
import type { Page } from '@/payload-types';
import { Breadcrumbs, SectionIntro } from './site-shell';
import { ReportCards, BookCards } from './cms-public';
import { ContactForm } from './contact-form';
import { images } from '@/lib/content';
import { LuShieldCheck, LuGlobe, LuLightbulb, LuSparkles } from 'react-icons/lu';
// Picture-less card sections (like "Nos engagements") get an icon chosen from the card title.
function valueIcon(title?:string|null){const t=(title||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();if(/preserv|sauvegard|patrimoine/.test(t))return LuShieldCheck;if(/promouv|rayonn/.test(t))return LuGlobe;if(/innov|creat/.test(t))return LuLightbulb;return LuSparkles;}
type Section=NonNullable<Page['sections']>[number];
function Paragraphs({text}:{text?:string|null}) {return text?.split(/\n\s*\n/).map((line,i)=><p key={i} style={{whiteSpace:'pre-line'}}>{line}</p>);}
function Action({label,href,secondary=false}:{label?:string|null;href?:string|null;secondary?:boolean}) {return label&&href?<Link href={href} className={`button ${secondary?'secondary':'outline'}`}>{label} ↗</Link>:null;}
// Logos scroll right-to-left forever: the list is drawn twice so the loop has no gap; the copy is hidden from screen readers.
function PartnersMarquee({items,partnerLabel}:{items:NonNullable<Section['items']>;partnerLabel:string}) {
 const logos=(copy:number)=>items.map((item,i)=>{const src=mediaURL(item.image)||item.legacyImage;const img=src?<img src={src} alt={copy?'':item.title||partnerLabel} loading="lazy"/>:<span>{item.title}</span>;const key=`${copy}-${item.id||i}`;return item.href?<Link className="partner-logo" href={item.href} key={key} tabIndex={copy?-1:undefined}>{img}</Link>:<span className="partner-logo" key={key}>{img}</span>;});
 return <div className="partners-marquee" style={{['--partner-count' as string]:items.length}}><div className="partners-track"><div className="partners-set">{logos(0)}</div><div className="partners-set" aria-hidden="true">{logos(1)}</div></div></div>;
}
async function PageSection({section:s}:{section:Section}) {
 const t=await getDictionary();
 const image=mediaURL(s.image)||s.legacyImage;
 if(s.enabled===false)return null;
 if(s.kind==='split')return <section className="split-section"><div className="split-copy">{s.kicker&&<p className="kicker">{s.kicker}</p>}<h2>{s.title}</h2><Paragraphs text={s.text}/><Action label={s.buttonLabel} href={s.buttonHref}/></div>{image&&<img className="managed-split-image" src={image} alt={s.title||''}/>}</section>;
 if(s.kind==='text')return <section className="reading-layout">{s.kicker&&<p className="kicker">{s.kicker}</p>}{s.title&&<h2 className="managed-heading">{s.title}</h2>}<div className="source-prose"><Paragraphs text={s.text}/></div><Action label={s.buttonLabel} href={s.buttonHref}/></section>;
 if(s.kind==='callout')return <section className="magazine-transition">{image&&<img src={image} alt=""/>}<div>{s.kicker&&<p className="kicker">{s.kicker}</p>}<h2>{s.title}</h2><Paragraphs text={s.text}/></div><Action label={s.buttonLabel} href={s.buttonHref} secondary/></section>;
 if(s.kind==='feed') {
  if(s.feed==='reports')return <><div className="managed-section-title"><SectionIntro title={s.title||t.reports} kicker={s.kicker||undefined} text={s.text||undefined}/></div><ReportCards reports={(await publishedReports()).slice(0,s.limit||6)}/></>;
  if(s.feed==='books')return <section className="editorial-section"><SectionIntro title={s.title||t.library} kicker={s.kicker||undefined} text={s.text||undefined}/><BookCards books={(await publishedBooks()).slice(0,s.limit||6)}/><Action label={s.buttonLabel} href={s.buttonHref}/></section>;
  const articles=(await publishedArticles()).filter(a=>!s.category||a.magazineCategory===s.category).slice(0,s.limit||6);
  return <section className="editorial-section"><SectionIntro title={s.title||t.articles} kicker={s.kicker||undefined} text={s.text||undefined}/><div className="managed-card-grid">{articles.map(a=><Link className="article-card" href={a.path} key={a.path}><img src={a.hero} alt={a.title} loading="lazy"/><div><p className="meta">{t.categories[a.magazineCategory||'']||a.magazineCategory}</p><h3>{a.title}</h3><p>{a.summary}</p></div></Link>)}{!articles.length&&<p>{t.noPublications}</p>}</div><Action label={s.buttonLabel} href={s.buttonHref}/></section>;
 }
 if(s.kind==='gallery')return <section className="managed-gallery-section"><SectionIntro title={s.title||t.gallery} kicker={s.kicker||undefined} text={s.text||undefined}/><div className="masonry full">{s.items?.map((item,i)=>{const src=mediaURL(item.image)||item.legacyImage;return src?<figure key={item.id||i}><img src={src} alt={item.title||''} loading="lazy"/><figcaption><span>{item.label}</span>{item.title}</figcaption></figure>:null;})}</div></section>;
 if(s.kind==='partners')return <section className="partners-band"><SectionIntro title={s.title||t.partners} kicker={s.kicker||undefined} text={s.text||undefined} align="center"/><PartnersMarquee items={s.items||[]} partnerLabel={t.partner}/></section>;
 if(s.kind==='contact') {const settings=await publishedSettings();return <section className="contact-band detailed"><div><p className="kicker">{s.kicker||t.contact}</p><h2>{s.title||t.contactUs}</h2><Paragraphs text={s.text}/><dl><dt>{t.address}</dt><dd>{settings.city}</dd><dt>{t.phone}</dt><dd><a href={`tel:${settings.phone}`}>{settings.phone}</a></dd><dt>{t.email}</dt><dd><a href={`mailto:${settings.email}`}>{settings.email}</a></dd><dt>{t.hours}</dt><dd style={{whiteSpace:'pre-line'}}>{settings.hours}</dd></dl></div>{settings.email&&<ContactForm email={settings.email} t={{name:t.formName,email:t.email,subject:t.formSubject,message:t.formMessage,submit:t.formSubmit,hint:t.formHint,opening:t.formOpening,defaultSubject:t.formDefaultSubject}}/>}</section>;}
 const valueCards=!!s.items?.length&&s.items.every(item=>!(mediaURL(item.image)||item.legacyImage));
 return <section className={`managed-cards-section${valueCards?' value-cards':''}`}><SectionIntro title={s.title||''} kicker={s.kicker||undefined} text={s.text||undefined}/><div className="managed-card-grid">{s.items?.map((item,i)=>{const src=mediaURL(item.image)||item.legacyImage;const Icon=valueIcon(item.title);const card=<>{src&&<img src={src} alt={item.title||''} loading="lazy"/>}{valueCards&&<span className="value-icon" aria-hidden="true"><Icon/></span>}<div className="managed-card-copy">{item.label&&<p className="meta">{item.label}</p>}<h3>{item.title}</h3><Paragraphs text={item.text}/>{item.href&&<span className="text-link">{t.discover} ↗</span>}</div></>;return item.href?<Link className="managed-card" href={item.href} key={item.id||i}>{card}</Link>:<article className="managed-card" key={item.id||i}>{card}</article>;})}</div><Action label={s.buttonLabel} href={s.buttonHref}/></section>;
}
export async function ManagedPage({doc}:{doc:Page}) {
 const legacy=doc.legacyImage===images.president?images.hero:doc.legacyImage; // President page header uses the Magazine header photo; the portrait stays in the page body
 const image=mediaURL(doc.cover)||legacy;
 return <main>{doc.pageKind==='home'?<section className="home-hero"><div className="hero-slide">{image&&<img src={image} alt="" fetchPriority="high"/>}</div><div className="hero-rail" aria-hidden="true">Fondation · Magazine · Patrimoine</div><div className="hero-content"><p className="kicker">{doc.kicker}</p><h1>{doc.title}</h1><p>{doc.summary}</p><div className="hero-actions">{doc.buttonLabel&&doc.buttonHref&&<Link href={doc.buttonHref} className="button primary">{doc.buttonLabel}</Link>}{doc.secondaryLabel&&doc.secondaryHref&&<Link href={doc.secondaryHref} className="button secondary">{doc.secondaryLabel}</Link>}</div></div><div className="hero-edition"><strong>{doc.edition}</strong></div></section>:<section className="interior-hero">{image&&<img src={image} alt="" fetchPriority="high"/>}<span className="interior-mark" aria-hidden="true">◆</span><div><p className="kicker">{doc.kicker||'L’Académie'}</p><h1>{doc.title}</h1><p>{doc.summary}</p></div></section>}
 {doc.pageKind!=='home'&&<div className="breadcrumb-band"><Breadcrumbs items={[{label:doc.title}]}/></div>}
 {doc.content?.root.children.length?<section className="article-body"><RichText data={doc.content}/></section>:null}
 {doc.sections?.map((section,i)=><PageSection section={section} key={section.id||i}/>)}
 </main>;
}
