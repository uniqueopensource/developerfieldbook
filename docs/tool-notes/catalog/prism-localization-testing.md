# Prism localization testing

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Testing

## When to use it

A translation can be valid JSON and still hide the amount a shopper is about to pay. Compare two locale files before shipping a checkout change. This Prism checks translated strings. The [OpenAPI mock server](prism.md) is a separate project.

## Try it on a local example

1. Open the [sample comparison](https://thamaraiselvans2005.github.io/prism/#catalog-demo) in a modern browser. No account or installation is required.
2. Look for three findings. The translated payment label lost `{amount}`, the cancel key is missing, and the welcome message is empty.
3. To isolate the payment warning, save `{"pay":"Pay {amount}"}` as `en.json` and `{"pay":"Payer"}` as `fr.json`. Compare them in that order. Expect one placeholder difference.
4. Change the French value to `Payer {amount}`, save and compare again. Expect zero findings. If the warning persists, select the saved file again and check the spelling and braces.

## Limits and tradeoffs

The browser compares files locally, up to 1 MiB each. A clean comparison cannot tell you whether a translation reads naturally. The [project](https://github.com/ThamaraiselvanS2005/prism) is MIT-licensed and free to run locally, with no paid tier required. Checked 2026-12-31.

Disclosure: I maintain Prism localization testing.
