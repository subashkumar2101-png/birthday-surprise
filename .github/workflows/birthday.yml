name: Birthday Surprise Deploy

on:
  push:
    branches: [main]
  workflow_dispatch:
  schedule:
    - cron: "30 18 * * *" # Daily at 18:30 UTC (12:00 AM IST the next day)

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: birthday-pages-${{ github.ref }}
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Checkout repository
        uses: actions/checkout@v7.0.1

      - name: Set up Node.js
        uses: actions/setup-node@v7.1.0
        with:
          node-version: "22"

      - name: Build birthday page
        run: npm run build

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: public

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
