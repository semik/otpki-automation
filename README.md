# grpc-tools

OTPKI is using gRPC, well in fact it is using conectrpc... Tried to use
[grpc-tools](https://github.com/bradleyjkemp/grpc-tools) but it don't understand this type of gRPC.

```
# Run grpc-dump as a proxy with those certs
grpc-dump \
  -port 12345 \
  -destination <otpki-host>:<port> \
  -cert client.crt \
  -key client.key
```

Intersting tool for creating TLS certificates is:
```
# Install mkcert and set up local CA
mkcert -install

# Generate a cert for the otpki domain
mkcert *.3key.company
```

# Playwright

Another experiment was to use Playwright. It failed too because of many lines like:

```ts
await page.locator('#bits-c468 > div > .px-6 > div:nth-child(2) > div > .cursor-pointer > .group').click();
```

that `#bits-c468` are dynamicaly generated and can change on every page load.

To record use:

```
# Install
npm init playwright@latest

# Or if you just want to record
npx playwright codegen https://semik8.3key.company
```

And to replay:
```
npx playwright test --headed  --project=chromium --workers=1 tests/configure-clean-otpki.spec.ts
```

And it fails like:
```
semik@yggpod:~/3K/otpki-automation [develop|✚ 1]✘-INT$ npx playwright test --headed  --project=chromium --workers=1 tests/configure-clean-otpki.spec.ts

Running 1 test using 1 worker
  1) [chromium] › tests/configure-clean-otpki.spec.ts:17:5 › test ──────────────────────────────────

    Test timeout of 30000ms exceeded.

    Error: locator.click: Test timeout of 30000ms exceeded.
    Call log:
      - waiting for locator('#bits-c468 > div > .px-6 > div:nth-child(2) > div > .cursor-pointer > .group')


      52 |   await page.getByRole('button', { name: 'Key Usage Define permitted' }).click();
      53 |   await page.getByText('Enable Key Usage Extension').click();
    > 54 |   await page.locator('#bits-c468 > div > .px-6 > div:nth-child(2) > div > .cursor-pointer > .group').click();
         |                                                                                                      ^
      55 |   await page.getByRole('button', { name: 'Select key usages' }).click();
      56 |   await page.locator('#bits-c535 > .flex-1').click();
      57 |   await page.getByText('CERT_SIGN').click();
        at /home/semik/Sync/3K/otpki-automation/tests/configure-clean-otpki.spec.ts:54:102

    Error Context: test-results/configure-clean-otpki-test-chromium/error-context.md

  1 failed
    [chromium] › tests/configure-clean-otpki.spec.ts:17:5 › test ───────────────────────────────────

  Serving HTML report at http://localhost:9323. Press Ctrl+C to quit.
```