#!/bin/bash
# Compatibility name: the author's deployment tool calls bin/verifier.sh. Same as bin/verify.sh.
exec bash "$(dirname "$0")/verify.sh" "$@"
