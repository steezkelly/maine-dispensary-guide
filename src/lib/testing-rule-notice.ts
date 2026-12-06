import { z } from 'astro/zod';

const boundedText = (limit: number) => z.string().trim().min(1).max(limit);
const officialLink = z.strictObject({
  label: boundedText(120),
  url: z.url({
    protocol: /^https$/,
    hostname: /^(?:[a-z0-9-]+\.)*maine\.gov$/i,
  }).refine((value) => {
    const url = new URL(value);
    return !url.username && !url.password && !url.port;
  }, 'Use an official Maine government HTTPS URL without credentials or a custom port'),
});

const testingRuleNotice = z.strictObject({
  label: boundedText(120),
  headlinePrefix: boundedText(180),
  effectiveDate: z.iso.date(),
  introduction: boundedText(300),
  chapters: z.tuple([officialLink, officialLink]),
  summary: boundedText(800),
  resources: officialLink,
  resourceExplanation: boundedText(300),
});

const noticeDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export function readTestingRuleNotice(input: unknown) {
  const result = testingRuleNotice.safeParse(input);
  if (!result.success) {
    const issues = result.error.issues
      .map(({ path, message }) => `${path.join('.') || 'notice'}: ${message}`)
      .join('; ');
    throw new Error(`Invalid src/data/editorial/testing-rule-notice.json: ${issues}`);
  }
  const notice = result.data;
  return {
    ...notice,
    headline: `${notice.headlinePrefix} ${noticeDate.format(new Date(notice.effectiveDate))}.`,
  };
}
