import * as z from 'zod/mini';
import type { Lang } from '../../config/site';

export const nameSchema = z.string().check(
  z.trim(), z.minLength(2), z.maxLength(100), z.regex(/^(?:[\p{L}\p{M}\p{Zs}.'’-]|\u200c|\u200d)+$/u), z.regex(/\p{L}/u),
);
export const mobileSchema = z.pipe(
  z.pipe(z.string().check(z.trim(), z.regex(/^[+\d\s()-]+$/)), z.transform(value =>
    value.replace(/[\s()-]/g, '').replace(/^\+91|^91(?=\d{10}$)|^0(?=\d{10}$)/, ''))),
  z.pipe(z.string().check(z.regex(/^[6-9]\d{9}$/)), z.transform(value => '+91' + value)),
);
export const emailSchema = z.pipe(z.string().check(z.trim(), z.maxLength(254)), z.union([z.literal(''), z.email()]));
export const leadSchema = z.object({ fullName: nameSchema, mobile: mobileSchema, email: emailSchema, consent: z.literal(true) });

const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const campaignValue = /^[\p{L}\p{N}][\p{L}\p{N} ._~%+-]{0,119}$/u;

export function attribution(href: string) {
  const url = new URL(href);
  return {
    landingPage: url.origin + url.pathname,
    ...Object.fromEntries(campaignKeys.map(key => {
      const value = (url.searchParams.get(key) ?? '').trim();
      return [key, campaignValue.test(value) && !/\d{10}/.test(value) ? value : ''];
    })),
  };
}

export type Lead = z.output<typeof leadSchema> & Record<string, string | boolean> & {
  submissionId: string;
  language: Lang;
};
