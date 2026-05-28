import { test, expect } from '@playwright/test';

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

function getRequiredEnv(name: string): string {
  const value = env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const OTPKI_BASE_URL = getRequiredEnv('OTPKI_BASE_URL');
const OTPKI_USERNAME = getRequiredEnv('OTPKI_USERNAME');
const OTPKI_PASSWORD = getRequiredEnv('OTPKI_PASSWORD');

test('test', async ({ page }) => {
  await page.goto(`${OTPKI_BASE_URL}/ui/login`);
  await page.getByRole('button', { name: 'Sign in with SSO' }).click();
  await page.getByRole('textbox', { name: 'Username or email' }).click();
  await page.getByRole('textbox', { name: 'Username or email' }).fill(OTPKI_USERNAME);
  await page.getByRole('textbox', { name: 'Username or email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill(OTPKI_PASSWORD);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Keys' }).click();
  await page.getByRole('link', { name: 'Key Storage Configs' }).click();
  await page.getByRole('link', { name: 'Create' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('RootCA_keyStorageConfig');
  await page.getByRole('button', { name: 'Select key storage driver' }).click();
  await page.getByText('SOFTDBKMS').click();
  await page.getByRole('button', { name: 'Create Key Storage Config' }).click();
  await page.getByRole('link', { name: 'Keys' }).click();
  await page.getByRole('link', { name: 'Create' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('FirstRoot_key');
  await page.getByRole('button', { name: 'Select key type' }).click();
  await page.locator('#bits-c264 > .flex-1').click();
  await page.getByRole('button', { name: 'Select key usage' }).click();
  await page.getByRole('option', { name: 'SIGN_VERIFY' }).click();
  await page.getByRole('button', { name: 'Key Storage Config' }).click();
  await page.getByRole('cell', { name: 'RootCA_keyStorageConfig' }).click();
  await page.getByRole('button', { name: 'Create Key' }).click();
  await page.getByRole('link', { name: 'Certificates' }).click();
  await page.getByRole('button', { name: 'Profiles' }).click();
  await page.getByRole('link', { name: 'Certificate Profiles' }).click();
  await page.getByRole('link', { name: 'Create' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('RootCA_profile');
  await page.locator('#bits-c430').click();
  await page.getByRole('spinbutton', { name: 'Months' }).click();
  await page.getByRole('spinbutton', { name: 'Months' }).fill('090');
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.locator('#bits-c430').click();
  await page.getByRole('button', { name: 'Clear' }).click();
  await page.locator('#bits-c430').click();
  await page.getByRole('spinbutton', { name: 'Months' }).click();
  await page.getByRole('spinbutton', { name: 'Months' }).fill('03');
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.locator('#bits-c430').click();
  await page.getByRole('spinbutton', { name: 'Years' }).fill('010');
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.getByRole('button', { name: 'Key Usage Define permitted' }).click();
  await page.getByText('Enable Key Usage Extension').click();
  await page.locator('#bits-c468 > div > .px-6 > div:nth-child(2) > div > .cursor-pointer > .group').click();
  await page.getByRole('button', { name: 'Select key usages' }).click();
  await page.locator('#bits-c535 > .flex-1').click();
  await page.getByText('CERT_SIGN').click();
  await page.getByRole('button', { name: 'Create Certificate Profile' }).click();
  await page.getByRole('link', { name: 'Certificate Authorities' }).click();
  await page.getByRole('link', { name: 'Create' }).click();
  await page.getByRole('textbox', { name: 'CA Name' }).click();
  await page.getByRole('textbox', { name: 'CA Name' }).fill('SemiksFirstCA');
  await page.getByRole('button', { name: 'Key ID', exact: true }).click();
  await page.getByRole('cell', { name: 'FirstRoot_key' }).click();
  await page.getByRole('button', { name: 'Certificate Profile' }).click();
  await page.getByRole('cell', { name: 'RootCA_profile' }).click();
  await page.getByRole('button', { name: 'Certificate Template Field' }).click();
  await page.getByText('Subject Dn Attributes').click();
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(1).click();
  await page.getByRole('button', { name: 'Select attribute type' }).click();
  await page.getByText('COMMON_NAME').click();
  await page.getByRole('textbox', { name: 'Attribute Value' }).click({
    button: 'middle'
  });
  await page.getByRole('textbox', { name: 'Attribute Value' }).fill('Semik\'s First');
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
  await page.getByRole('button', { name: 'Select attribute type' }).click();
  await page.locator('#bits-c658 > .flex-1').click();
  await page.locator('#formsnap-325').click({
    button: 'middle'
  });
  await page.locator('#formsnap-325').fill('OmniTrust Security, s.r.o.');
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(5).click();
  await page.getByRole('button', { name: 'Select attribute type' }).click();
  await page.getByText('LOCALITY').click();
  await page.locator('#formsnap-335').click();
  await page.locator('#formsnap-335').click({
    button: 'middle'
  });
  await page.locator('#formsnap-335').fill('Prague');
  await page.locator('.focus-visible\\:border-ring.focus-visible\\:ring-ring\\/50.aria-invalid\\:ring-destructive\\/20.dark\\:aria-invalid\\:ring-destructive\\/40.aria-invalid\\:border-destructive.inline-flex.shrink-0.items-center.justify-center.whitespace-nowrap.text-sm.font-medium.outline-none.transition-all.focus-visible\\:ring-\\[3px\\].disabled\\:pointer-events-none.disabled\\:opacity-50.aria-disabled\\:pointer-events-none.aria-disabled\\:opacity-50.\\[\\&_svg\\:not\\(\\[class\\*\\=\\\'size-\\\'\\]\\)\\]\\:size-4.\\[\\&_svg\\]\\:pointer-events-none.\\[\\&_svg\\]\\:shrink-0.hover\\:bg-accent.hover\\:text-accent-foreground.dark\\:hover\\:bg-accent\\/50.h-8').first().click();
  await page.getByRole('button', { name: 'Select attribute type' }).click();
  await page.getByText('COUNTRY').click();
  await page.locator('#formsnap-345').click();
  await page.locator('#formsnap-345').fill('CZ');
  await page.getByRole('button', { name: 'Create CA' }).click();
  await page.getByText('SemiksFirstCA').click();
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Certificate Profiles' }).click();
  await page.getByRole('link', { name: 'Create' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click({
    button: 'middle'
  });
  await page.getByRole('textbox', { name: 'Name' }).fill('WebServer_profile');
  await page.getByRole('radio', { name: 'END_ENTITY' }).click();
  await page.locator('#bits-c926').click();
  await page.getByRole('spinbutton', { name: 'Months' }).click();
  await page.getByRole('spinbutton', { name: 'Months' }).fill('03');
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.locator('#bits-c930').click();
  await page.getByRole('spinbutton', { name: 'Days' }).click();
  await page.getByRole('spinbutton', { name: 'Days' }).fill('01');
  await page.getByRole('button', { name: 'Apply' }).click();
  await page.getByRole('button', { name: 'Key Usage Define permitted' }).click();
  await page.getByText('Enable Key Usage Extension').click();
  await page.getByRole('button', { name: 'Select key usages' }).click();
  await page.locator('#bits-c1031 > .flex-1').click();
  await page.getByText('KEY_ENCIPHERMENT').click();
  await page.getByText('DATA_ENCIPHERMENT').click();
  await page.getByText('CRL_SIGN', { exact: true }).click();
  await page.getByRole('button', { name: 'Extended Key Usage Additional' }).click();
  await page.getByText('Enable Extended Key Usage').click();
  await page.getByRole('button', { name: 'Select extended key usages' }).click();
  await page.getByText('SERVER_AUTH').click();
  await page.getByRole('button', { name: 'Alternative Names Subject and' }).click();
  await page.getByText('Enable Subject Alternative').click();
  await page.getByRole('button', { name: 'Create Certificate Profile' }).click();
  await page.getByRole('link', { name: 'End Entity Profiles' }).click();
  await page.getByRole('link', { name: 'Create' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('WebServer_ee_profile');
  await page.getByRole('button').filter({ hasText: /^$/ }).first().click();
  await page.getByRole('button', { name: 'Select attribute type' }).click();
  await page.getByText('COMMON_NAME').click();
  await page.locator('#bits-c1101').getByText('Required').click();
  await page.getByText('Modifiable').click();
  await page.getByRole('button', { name: 'Available Certificate Profiles', exact: true }).click();
  await page.getByRole('cell', { name: 'WebServer_profile' }).click();
  await page.getByRole('button', { name: 'Default Certificate Profile' }).click();
  await page.getByRole('cell', { name: 'WebServer_profile' }).click();
  await page.getByRole('button', { name: 'Available Certificate Authorities' }).click();
  await page.getByRole('cell', { name: 'SemiksFirstCA' }).click();
  await page.getByRole('button', { name: 'Default Certificate Authority' }).click();
  await page.getByRole('cell', { name: 'SemiksFirstCA' }).click();
  await page.getByRole('button', { name: 'Create End Entity Profile' }).click();
  await page.getByRole('button', { name: 'Requests' }).click();
  await page.getByRole('link', { name: 'Enrollment Requests' }).click();
  await page.getByRole('link', { name: 'Make New Request' }).click();
  await page.getByRole('button', { name: 'Enter Text' }).click();
  await page.getByRole('textbox', { name: 'Paste PKCS#10 CSR content' }).click();
  await page.getByRole('textbox', { name: 'Paste PKCS#10 CSR content' }).click({
    button: 'middle'
  });
  await page.getByRole('textbox', { name: 'Paste PKCS#10 CSR content' }).fill('-----BEGIN CERTIFICATE REQUEST-----\nMIIChDCCAWwCAQAwFjEUMBIGA1UEAwwLZXhhbXBsZS5jb20wggEiMA0GCSqGSIb3\nDQEBAQUAA4IBDwAwggEKAoIBAQDDTG2PsLTcj4EWDhv1RXp8jg63aMVqDnyfjo/T\nW8gflgEVfZvAiaAEen8toke9aJPTSG4ZKDgsHrdTFI0EObqzbXrORlHEZUb+HBfR\noI9XRG0wgK9zSZYParFUJoCyhF/chuhiNvr8mHejR1xcW6Mu7EhrvcW42GX3ZwBj\n46USkSLf1IhpWcixbOUJvogtahVsaqHfYvOD17vDqkHXtAa15BD+GGGg25PSRQE/\n+5OJGYkwmaiun6M2M5rIviNPQ0oW0Zr5ZzppYnHw4m8bWm4RBfOaRzPo3KABT1Jf\nTP+G/ouMa3YcRSSCrX/wKryIBoP3nctfYWQxxnXLdOYqbNnPAgMBAAGgKTAnBgkq\nhkiG9w0BCQ4xGjAYMBYGA1UdEQQPMA2CC2V4YW1wbGUuY29tMA0GCSqGSIb3DQEB\nCwUAA4IBAQClX9a87IPjW4FltErrjBlcziEVhYcT8/pffxuTCgummSaj7L43ZCyQ\nlgajCHbhgALu2+x4LYad6pyg/RKboKfwxv8tfaZjCGCgGejYrffhRmGQKpgwGp64\n5gmCECtgAL96NORxQzTWZ2paBt8a0KND8s5mwDFIJaOp6VWsMyavkuBjBKgKQLrh\nfGRUMkjFpnUgjUSVqdwBFIFvIqO4wwb+PFWSiHgi+QlJmtMblfqsxHPVjMfP2KY1\nnRrNzA925gfr3IrfzFYZbGtspNjJmSo3ENXfBxExdh8psLKak5ImFHX0vGsnuZNv\n0MLDMfWdMbVZS+2Mk4YOkBkVGWlA/tfb\n-----END CERTIFICATE REQUEST-----\n');
  await page.getByRole('textbox', { name: 'Login ID' }).click();
  await page.getByRole('textbox', { name: 'Login ID' }).fill('first.3key.company');
  await page.getByRole('button', { name: 'Certificate Profile' }).click();
  await page.getByRole('cell', { name: 'WebServer_profile' }).dblclick();
  await page.getByRole('button', { name: 'Certificate Authority' }).click();
  await page.getByRole('cell', { name: 'SemiksFirstCA' }).click();
  await page.getByRole('textbox', { name: 'Display Name' }).click();
  await page.getByRole('textbox', { name: 'Display Name' }).fill('first.3key.company');
  await page.getByRole('button').filter({ hasText: /^$/ }).first().click();
  await page.getByRole('button', { name: 'Select attribute type' }).click();
  await page.locator('.flex-1.truncate').first().click();
  await page.getByRole('textbox', { name: 'Attribute Value' }).click();
  await page.getByRole('textbox', { name: 'Attribute Value' }).fill('first.3key.company');
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(2).click();
  await page.getByRole('button', { name: 'Select attribute type' }).click();
  await page.getByText('DNS_NAME').click();
  await page.locator('#formsnap-756').click();
  await page.locator('#formsnap-756').fill('first.3key.company');
  await page.getByRole('button', { name: 'Enroll' }).click();
  await page.getByRole('link', { name: 'Certificates' }).click();
  await page.getByRole('link', { name: 'Home' }).click();
});