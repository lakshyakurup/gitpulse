# Multi-Language Showcase for gitpulse

This folder contains the same core idea (ranking repositories by an engagement score) implemented in many different languages.

## Languages included

| Language     | Path                          | Notes                              |
|--------------|-------------------------------|------------------------------------|
| Python       | `python/metrics.py`           | Clean & readable                   |
| HTML + CSS   | `web/`                        | Tiny live preview dashboard        |
| C++          | `cpp/metrics.cpp`             | Systems-level                      |
| Makefile     | `../../Makefile`              | Build orchestration                |
| Rust         | `rust/`                       | Safe systems programming           |
| Haskell      | `haskell/Metrics.hs`          | Pure functional                    |
| Scheme       | `scheme/metrics.scm`          | Lisp family / academic             |
| Prolog       | `prolog/metrics.pl`           | Logic programming                  |
| Scala        | `scala/Metrics.scala`         | JVM + functional                   |
| Elixir       | `elixir/metrics.exs`          | Concurrent / fault-tolerant        |
| Go           | `go/metrics.go`               | Simple & fast                      |
| Bash         | `shell/metrics.sh`            | Shell scripting                    |

## Quick start

```bash
# Python
python3 examples/python/metrics.py

# C++ (via Makefile)
make cpp

# Rust
cd examples/rust && cargo run

# Go
go run examples/go/metrics.go
```

Feel free to expand any of these examples!
