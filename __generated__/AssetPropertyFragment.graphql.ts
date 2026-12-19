/**
 * @generated SignedSource<<67b44e3f6eea32278fca70951f8c1d9a>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AssetPropertyFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"ScalarPropertyFragment">;
  readonly " $fragmentType": "AssetPropertyFragment";
};
export type AssetPropertyFragment$key = {
  readonly " $data"?: AssetPropertyFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"AssetPropertyFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AssetPropertyFragment",
  "selections": [
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ScalarPropertyFragment"
    }
  ],
  "type": "AssetProperty",
  "abstractKey": null
};

(node as any).hash = "b5350e723b29dd9dd0e0b7181bb7e48d";

export default node;
