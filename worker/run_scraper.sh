#!/bin/bash

# 1. Force the script to run in the exact folder it is located in 
# (Crucial for background tasks that don't know where they are)
cd "$(dirname "$0")"

echo "--- Starting Price Tracker Job ---"
date

# 2. Generate a random delay between 1 and 900 seconds (15 minutes)
DELAY=$((RANDOM % 900 + 1))
echo "Applying macro-jitter: Sleeping for $DELAY seconds before executing..."

# For testing right now, temporarily override this to just 3 seconds 
# so don't have to wait 15 minutes to see if it works
# (We will delete this override line later)
#DELAY=3

sleep $DELAY

echo "Waking up and activating Python environment..."
# 3. Activate the virtual environment
source venv/bin/activate

echo "Running scraper..."
# 4. Execute the Python engine
python scraper.py

echo "--- Job Complete ---"