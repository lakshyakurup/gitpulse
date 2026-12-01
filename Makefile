# gitpulse multi-language showcase Makefile

.PHONY: all python cpp rust clean help

all: python cpp

python:
	@echo ">>> Running Python metrics example"
	python3 examples/python/metrics.py

cpp: examples/cpp/metrics
	@echo ">>> Running C++ metrics example"
	./examples/cpp/metrics

examples/cpp/metrics: examples/cpp/metrics.cpp
	g++ -std=c++17 -O2 -o $@ $<

rust:
	@echo ">>> Building & running Rust example (requires cargo)"
	cd examples/rust && cargo run --quiet

clean:
	rm -f examples/cpp/metrics
	cd examples/rust && cargo clean 2>/dev/null || true

help:
	@echo "Available targets:"
	@echo "  make python   - run Python metrics"
	@echo "  make cpp      - build & run C++ metrics"
	@echo "  make rust     - run Rust example"
	@echo "  make clean    - remove build artifacts"
