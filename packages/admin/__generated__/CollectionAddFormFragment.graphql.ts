/**
 * @generated SignedSource<<2ad87283eabc1c7b3cd893f24f3dcbd4>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type CollectionAddFormFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"CommunitySelectFragment" | "SchemaSelectFragment">;
  readonly " $fragmentType": "CollectionAddFormFragment";
};
export type CollectionAddFormFragment$key = {
  readonly " $data"?: CollectionAddFormFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"CollectionAddFormFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "CollectionAddFormFragment",
  "selections": [
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "SchemaSelectFragment"
    },
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "CommunitySelectFragment"
    }
  ],
  "type": "Query",
  "abstractKey": null
};

(node as any).hash = "e7972a082b813ade3092ab5fe481e726";

export default node;
