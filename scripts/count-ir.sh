#!/bin/bash
# Stands in for `perry` in a parity job: compiles as asked, and writes how many lines of the LLVM IR of the case match $IR_COUNT.
ir=$(mktemp -d)
PERRY_SAVE_LL=$ir PERRY_NO_CACHE=1 "$REAL_PERRY" "$@"
code=$?
case_file=$(printf '%s\n' "$@" | grep -m1 'tests/parity/')
echo "$(cat "$ir"/*.ll 2>/dev/null | grep -cE "$IR_COUNT") ${case_file#*tests/parity/}" >> "$IR_COUNT_OUT"
# The hash of the IR tells a case whose IR differs between two builds, whatever the difference is.
# The two lines that name the module hold a path, so they are left out.
echo "$(cat "$ir"/*.ll 2>/dev/null | grep -vE '^(source_filename|; ModuleID) ' | shasum -a 256 | cut -c1-16) ${case_file#*tests/parity/}" >> "$(dirname "$IR_COUNT_OUT")/ir-hash.txt"
rm -rf "$ir"
exit $code
