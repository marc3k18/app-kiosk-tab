#!/bin/bash
# Compatibility name: the author's deployment tool calls bin/essais.sh. Same as bin/test.sh.
exec bash "$(dirname "$0")/test.sh" "$@"
