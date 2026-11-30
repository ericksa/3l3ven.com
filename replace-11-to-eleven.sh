#!/bin/bash
# Script to recursively replace "11" / "workspace-eleven" / "@11" with "eleven" / "workspace-eleven" / "@eleven"
# ONLY when 11 is used as an agent reference, NOT in dates/times
# Usage: ./replace-11-to-eleven.sh [--dry-run]

TARGET_DIR="$HOME/.openclaw/workspace-eleven/"

# Check for dry-run mode
DRY_RUN=false
if [[ "$1" == "--dry-run" ]]; then
    DRY_RUN=true
    echo "=== DRY RUN MODE - No changes will be made ==="
    echo ""
fi

# List of file extensions or patterns to process
EXCLUDE_FILES="replace-11-to-eleven.sh*.bak *.orig"

# Function to perform replacement on a file
replace_in_file() {
    local file="$1"
    local temp_file="${file}.tmp"

    # Use sed to replace patterns atomically
    # We carefully avoid date patterns by:
    # 1. Not touching 11 when preceded by - and followed by space or end (part of date)
    # 2. Only replacing explicit patterns: workspace-eleven, @11, agent:eleven:

    # Apply replacements
    sed -e 's/workspace-eleven/workspace-eleven/g' \
        -e 's/@eleven/@eleven/g' \
        -e 's/agent:eleven:/agent:eleven:/g' \
        -e 's/^# AGENTS - 11/# AGENTS - eleven/g' \
        -e 's/^# IDENTITY - 11/# IDENTITY - eleven/g' \
        -e 's/^# INDEX — 11/# INDEX — eleven/g' \
        "$file" > "$temp_file"

    # Check if any changes were made
    if ! cmp -s "$file" "$temp_file"; then
        if $DRY_RUN; then
            echo "Would modify: $file"
            diff "$file" "$temp_file" || true
            echo "---"
        else
            mv "$temp_file" "$file"
            echo "Modified: $file"
        fi
    else
        rm -f "$temp_file"
    fi
}

# Find all text files and process them
echo "Scanning $TARGET_DIR for patterns..."
echo "(Note: Date patterns like 2026-11- are intentionally preserved)"
echo ""

# Process different file types
while IFS= read -r -d '' file; do
    # Skip if file matches exclude patterns
    basename=$(basename "$file")

    # Skip backup files
    if [[ "$basename" == *.bak ]] || [[ "$basename" == *.orig ]]; then
        continue
    fi

    # Skip this script itself
    if [[ "$basename" == "replace-11-to-eleven.sh"* ]]; then
        continue
    fi

    # Only process text files (skip binary files)
    if file "$file" | grep -q "text"; then
        replace_in_file "$file"
    fi
done < <(find "$TARGET_DIR" -type f -print0 2>/dev/null)

echo ""
if $DRY_RUN; then
    echo "=== DRY RUN COMPLETE - No changes made ==="
else
    echo "=== Replacement complete ==="
    echo "Note: Date patterns (e.g., 2026-11-) were intentionally preserved"
fi