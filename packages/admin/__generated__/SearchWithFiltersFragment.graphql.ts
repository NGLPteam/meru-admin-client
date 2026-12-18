/**
 * @generated SignedSource<<1b00e7df228f7121de9b5e8209d63cf2>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type SearchWithFiltersFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"SearchFilterDrawerFragment">;
  readonly " $fragmentType": "SearchWithFiltersFragment";
};
export type SearchWithFiltersFragment$key = {
  readonly " $data"?: SearchWithFiltersFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"SearchWithFiltersFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "SearchWithFiltersFragment",
  "selections": [
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "SearchFilterDrawerFragment"
    }
  ],
  "type": "SearchScope",
  "abstractKey": null
};

(node as any).hash = "9563a48181dade2f396d5c78fec848ad";

export default node;
