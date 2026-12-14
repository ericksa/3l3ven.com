#!/bin/bash
# 3l3ven.com Deployment Script
# Use this to create repository and deploy GitHub Pages

set -e

# GitHub token from credentials (extracted from data-credentials.json)
# export GITHUB_TOKEN="<token from data-credentials.json>"
# Or use: gog CLI with stored credentials

# Repository details
REPO="ericksa/3l3ven.com"
REPO_NAME="3l3ven.com"

echo "🚀 Deploying 3l3ven.com to GitHub Pages..."

# Initialize git repository
git init
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/${REPO}.git"

# Configure git
git config user.email "adam@vettsolutions.com"
git config user.name "Adam Erickson"

# Add all files
git add .

# Create initial commit
git commit -m "Initial website structure for 3l3ven.com DJ business"

# Push to repository
git branch -M main
git push -u origin main --force

echo "✅ Deployment complete!"
echo "📍 Repository: https://github.com/${REPO}"
echo "📍 GitHub Pages: https://github.com/ericksa/${REPO_NAME}/"