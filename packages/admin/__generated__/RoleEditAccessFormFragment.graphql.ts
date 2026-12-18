/**
 * @generated SignedSource<<4e188bd4147ccb4e6907758a00d87c49>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type RoleEditAccessFormFragment$data = {
  readonly " $fragmentSpreads": FragmentRefs<"RoleSelectFragment">;
  readonly " $fragmentType": "RoleEditAccessFormFragment";
};
export type RoleEditAccessFormFragment$key = {
  readonly " $data"?: RoleEditAccessFormFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"RoleEditAccessFormFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "RoleEditAccessFormFragment",
  "selections": [
    {
      "args": null,
      "kind": "FragmentSpread",
      "name": "RoleSelectFragment"
    }
  ],
  "type": "Entity",
  "abstractKey": "__isEntity"
};

(node as any).hash = "3fa9e436fd358033f0f9ee6ae8e5fe8f";

export default node;
