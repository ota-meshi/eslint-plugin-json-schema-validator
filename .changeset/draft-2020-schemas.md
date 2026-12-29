---
"eslint-plugin-json-schema-validator": patch
---

Validate schemas that declare draft 2019-09 or 2020-12 with the matching Ajv class instead of migrating them to draft-07, so keywords such as `minContains` and `maxContains` are no longer dropped.
