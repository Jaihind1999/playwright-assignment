# Playwright Assignment - LambdaTest HyperExecute

## Setup
```bash
npm install
npx playwright install
```

## Run Locally
```bash
npx playwright test
npx playwright test --headed
npx playwright show-report
```

## Run on HyperExecute
1. Add secrets in HyperExecute (LT_USERNAME, LT_ACCESS_KEY).
2. Trigger run:
   ```bash
   npx hyperexecute --config hyperexecute.yaml
   ```

Artifacts (HTML reports, screenshots, videos, logs) will be uploaded automatically.
