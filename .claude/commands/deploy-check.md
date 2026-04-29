# deploy-check

Run a pre-deployment checklist:

1. Run `npm test`
2. Run `npm run build`
3. Run `npm run client:build`
4. Confirm `.env` is not committed
5. Confirm CI workflow is green
