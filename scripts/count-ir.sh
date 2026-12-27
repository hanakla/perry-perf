#!/bin/bash
# Stands in for `perry` in a parity job: compiles as asked, and writes how many lines of the LLVM IR of the case match $IR_COUNT.
ir=$(mktemp -d)
PERRY_SAVE_LL=$ir PERRY_NO_CACHE=1 "$REAL_PERRY" "$@"
code=$?
case_file=$(printf '%s\n' "$@" | grep -m1 'tests/parity/')
echo "$(cat "$ir"/*.ll 2>/dev/null | grep -cE "$IR_COUNT") ${case_file#*tests/parity/}" >> "$IR_COUNT_OUT"
rm -rf "$ir"
exit $code
