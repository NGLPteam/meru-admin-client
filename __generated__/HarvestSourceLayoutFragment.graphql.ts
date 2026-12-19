/**
 * @generated SignedSource<<e0e22fa022f3f83a98c8bfe96c9b09a4>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type HarvestSourceLayoutFragment$data = {
  readonly __typename: "HarvestSource";
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly " $fragmentType": "HarvestSourceLayoutFragment";
};
export type HarvestSourceLayoutFragment$key = {
  readonly " $data"?: HarvestSourceLayoutFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"HarvestSourceLayoutFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "HarvestSourceLayoutFragment",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "__typename",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "slug",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "name",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "id",
      "storageKey": null
    }
  ],
  "type": "HarvestSource",
  "abstractKey": null
};

(node as any).hash = "fbde8bc9049688e04588369bce7b4546";

export default node;
