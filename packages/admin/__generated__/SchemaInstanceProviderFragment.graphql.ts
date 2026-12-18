/**
 * @generated SignedSource<<cae017955c902f5ce0fb415559877629>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type SchemaInstanceProviderFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"useSchemaContextFragment">;
  readonly " $fragmentType": "SchemaInstanceProviderFragment";
};
export type SchemaInstanceProviderFragment$key = {
  readonly " $data"?: SchemaInstanceProviderFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"SchemaInstanceProviderFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "SchemaInstanceProviderFragment",
  "selections": [
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "useSchemaContextFragment"
    }
  ],
  "type": "SchemaInstanceContext",
  "abstractKey": null
};

(node as any).hash = "96b0ae914bf0f460192afe59fd1b69ba";

export default node;
