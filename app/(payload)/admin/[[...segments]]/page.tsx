import type { Metadata } from 'next';
import config from '@payload-config';
import { RootPage, generatePageMetadata } from '@payloadcms/next/views';
import { importMap } from '../importMap';
type Args = { params: Promise<{ segments: string[] }>; searchParams: Promise<{ [key: string]: string | string[] }> };
export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> => generatePageMetadata({ config, params, searchParams });
export default function Page({ params, searchParams }: Args) { return RootPage({ config, params, searchParams, importMap }); }
// Saves from the editor run here; leave room for the automatic translation after a French publish.
export const maxDuration = 300;
