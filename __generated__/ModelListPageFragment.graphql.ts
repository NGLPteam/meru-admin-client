/**
 * @generated SignedSource<<43b7f74af6835cd46545dbc9cbbe12fc>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type ModelListPageFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"ModelPageCountActionsFragment" | "ModelPaginationFragment">;
  readonly " $fragmentType": "ModelListPageFragment";
};
export type ModelListPageFragment$key = {
  readonly " $data"?: ModelListPageFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"ModelListPageFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "ModelListPageFragment",
  "selections": [
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ModelPageCountActionsFragment"
    },
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "ModelPaginationFragment"
    }
  ],
  "type": "Paginated",
  "abstractKey": "__isPaginated"
};

(node as any).hash = "c70fd573a1bca336f61cdd2ffac055bc";

export default node;
