#!/bin/sh
(
  mode=$1
  formatter=${0%/*}/change-summary.ts
  if [ "$2" = --patch ] || [ "$2" = --by-name ]; then
    shift
    rows=$(timeout -s KILL 2 bun "$formatter" "$@") || exit 0
  elif [ "$#" -eq 1 ]; then
    rows=$(timeout -s KILL 2 cat) || exit 0
  else
    exit 0
  fi
  format_summary() { printf '%s\n' "$rows" | timeout -s KILL 2 bun "$formatter" "$mode" "$@"; }
  line=$(format_summary) && [ -n "$line" ] &&
    format_summary "$line" >/dev/null && printf '%s\n' "$line"
) 2>/dev/null || :
