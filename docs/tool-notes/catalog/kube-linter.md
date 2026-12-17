# kube-linter

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Cloud

## When to use it

Reports common quality problems in Kubernetes manifest files.

## Try it on a local example

Lint a toy Deployment with a missing readiness probe, then add the probe and rerun.

## Limits and tradeoffs

It checks static YAML and cannot prove runtime behavior.

For current setup instructions, supported versions, and terms, see the [official source](https://github.com/stackrox/kube-linter).
