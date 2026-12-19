/**
 * @generated SignedSource<<eece5332fd2a21454a9adb48ac958bf5>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type UnauthorizedMessageFragment$data = {
  readonly site: {
    readonly providerName: string;
  };
  readonly " $fragmentType": "UnauthorizedMessageFragment";
};
export type UnauthorizedMessageFragment$key = {
  readonly " $data"?: UnauthorizedMessageFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"UnauthorizedMessageFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "UnauthorizedMessageFragment",
  "selections": [
    {
      "alias": null,
      "args": null,
      "concreteType": "SiteSettings",
      "kind": "LinkedField",
      "name": "site",
      "plural": false,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "providerName",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "GlobalConfiguration",
  "abstractKey": null
};

(node as any).hash = "c5f65dac262f3cb34a46759223be470d";

export default node;
