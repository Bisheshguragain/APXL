const GROWTH_CALL_SUBJECT = 'Growth call enquiry | APXL';
const US_GROWTH_CALL_SUBJECT = 'US growth call enquiry | APXL';

function createEmailHref(recipient: string, subject: string, lines: string[]): string {
  const body = lines.join('\r\n');
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function getUSGrowthCallLines(packageName?: string): string[] {
  const introduction = packageName === 'Founding offer'
    ? "I'd like to enquire about the Founding offer and arrange a growth call. Please let me know the details and availability."
    : "I'd like to arrange a growth call to discuss how APXL could help my business grow.";

  return [
    'Hello Sara,',
    '',
    introduction,
    '',
    'Please find my details below:',
    'Name: [Your name]',
    'Company/firm name: [Your company or firm name]',
    'Website: [Your website]',
    'Industry: [Your industry]',
    'Business location (US state): [Your city and US state]',
    `Package under consideration: ${packageName ?? 'Essential / Growth / Partner / Not sure'}`,
    'Main growth goal: [Your main growth goal]',
    'Current marketing/lead challenge: [Your current marketing or lead challenge]',
    'Preferred call dates/times: [Your preferred dates and times]',
    'Time zone: [Your time zone]',
    "Anything else: [Anything else you'd like us to know]",
    '',
    'Thank you,',
    '[Your name]',
  ];
}

export const GROWTH_CALL_EMAIL_URL = createEmailHref(
  'hello@apxl.co.uk',
  GROWTH_CALL_SUBJECT,
  [
    'Hello APXL team,',
    '',
    "I'd like to arrange a growth call to discuss how APXL could help my business grow.",
    '',
    'Please find my details below:',
    'Name: [Your name]',
    'Company/firm name: [Your company or firm name]',
    'Website: [Your website]',
    'Industry: [Your industry]',
    'Business location: [Your city and country]',
    'Main growth goal: [Your main growth goal]',
    'Current marketing/lead challenge: [Your current marketing or lead challenge]',
    'Preferred call dates/times: [Your preferred dates and times]',
    'Time zone: [Your time zone]',
    "Anything else: [Anything else you'd like us to know]",
    '',
    'Thank you,',
    '[Your name]',
  ],
);

export const US_GROWTH_CALL_EMAIL_URL = createEmailHref(
  'sara@apxl.co.uk',
  US_GROWTH_CALL_SUBJECT,
  getUSGrowthCallLines(),
);

export function getUSPackageEmailHref(
  packageName: 'Essential' | 'Growth' | 'Partner' | 'Founding offer',
): string {
  return createEmailHref(
    'sara@apxl.co.uk',
    `${US_GROWTH_CALL_SUBJECT} | ${packageName}`,
    getUSGrowthCallLines(packageName),
  );
}
