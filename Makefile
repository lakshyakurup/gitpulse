.PHONY: help python preview clean

help:
	@echo "gitpulse commands:"
	@echo "  make python    - Run the Python metrics helper"
	@echo "  make preview   - Open the static HTML preview"
	@echo "  make clean     - Remove temporary files"

python:
	python3 scripts/metrics.py

preview:
	@echo "Open public/preview.html in your browser"

clean:
	@echo "Nothing to clean yet"
