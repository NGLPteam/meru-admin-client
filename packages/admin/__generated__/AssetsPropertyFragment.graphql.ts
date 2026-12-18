/**
 * @generated SignedSource<<33ed2e91806c27c3dcd8fc93d8b279f4>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type AssetsPropertyFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"ScalarPropertyFragment">;
  readonly " $fragmentType": "AssetsPropertyFragment";
};
export type AssetsPropertyFragment$key = {
  readonly " $data"?: AssetsPropertyFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"AssetsPropertyFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "AssetsPropertyFragment",
  "selections": [
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ScalarPropertyFragment"
    }
  ],
  "type": "AssetsProperty",
  "abstractKey": null
};

(node as any).hash = "a2a21a4230526467a85e228defd9566d";

export default node;
