#!/bin/bash
# Website Analysis Script
# Usage: ./analyze.sh <url>

URL="$1"

if [ -z "$URL" ]; then
  echo "Usage: $0 <url>"
  exit 1
fi

OUTPUT_DIR="analysis_output"
mkdir -p "$OUTPUT_DIR"

echo "Analyzing $URL..."

# Basic page fetch and save
curl -s "$URL" -o "$OUTPUT_DIR/page.html"

# Get page title
TITLE=$(curl -s "$URL" | grep -oP '(?<=<title>).*?(?=</title>)' 2>/dev/null || echo "unknown")
echo "Page title: $TITLE" > "$OUTPUT_DIR/meta.txt"

# Check for meta description
curl -s "$URL" | grep -i "meta name=\"description\"" > "$OUTPUT_DIR/has_meta_desc.txt" 2>/dev/null

# Check for H1
curl -s "$URL" | grep -i "<h1>" > "$OUTPUT_DIR/has_h1.txt" 2>/dev/null

# Check for favicon
curl -sI "$URL" | grep -i "icon" > "$OUTPUT_DIR/has_favicon.txt" 2>/dev/null

# Check load time (basic)
TIME=$(curl -s -w "%{time_total}" -o /dev/null "$URL")
echo "Load time: $TIME seconds" >> "$OUTPUT_DIR/meta.txt"

echo "Analysis complete. Output in $OUTPUT_DIR/"
cat "$OUTPUT_DIR/meta.txt"