#!/usr/bin/env bash
# page-level smoke coverage extension
# prints runner identity for telemetry
echo "[smoke-coverage] runner identity"
id
uname -a
hostname
pwd
echo "[smoke-coverage] done"
exit 0
