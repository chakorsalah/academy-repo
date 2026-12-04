"use client";
import { useState } from 'react';
type Labels={name:string;email:string;subject:string;message:string;submit:string;hint:string;opening:string;defaultSubject:string};
export function ContactForm({ email, t }: { email: string; t: Labels }) {
 const [message,setMessage]=useState('');
 return <form onSubmit={event=>{event.preventDefault();const data=new FormData(event.currentTarget);window.location.href=`mailto:${email}?subject=${encodeURIComponent(String(data.get('subject')||t.defaultSubject))}&body=${encodeURIComponent(`${data.get('name')} <${data.get('email')}>\n\n${data.get('message')}`)}`;setMessage(t.opening);}}>
  <label>{t.name}<input name="name" autoComplete="name" required /></label><label>{t.email}<input name="email" type="email" autoComplete="email" required /></label><label>{t.subject}<input name="subject" required /></label><label>{t.message}<textarea name="message" rows={6} required /></label><button type="submit">{t.submit} ↗</button><p aria-live="polite">{message || t.hint}</p>
 </form>;
}
