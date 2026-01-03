#!/bin/bash

# Create libs directory if it doesn't exist
mkdir -p libs

# Download Readability
echo "Downloading Readability.js..."
curl -L -o libs/Readability.js https://unpkg.com/@mozilla/readability@0.5.0/Readability.js

# Download Turndown
echo "Downloading turndown.js..."
curl -L -o libs/turndown.js https://unpkg.com/turndown/dist/turndown.js

# Download jsPDF (optional, keeping for completeness as requested in prompt, even if using print fallback)
echo "Downloading jspdf.umd.min.js..."
curl -L -o libs/jspdf.umd.min.js https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js

echo "Download complete."
