/**
 * @generated SignedSource<<1d1ef7f0c96084fe440f9a2ac6451d34>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
export type DatePrecision = "DAY" | "MONTH" | "NONE" | "YEAR" | "%future added value";
import { FragmentRefs } from "relay-runtime";
export type PrecisionDateFragment$data = {
  readonly precision: DatePrecision;
  readonly value: string | null | undefined;
  readonly " $fragmentType": "PrecisionDateFragment";
};
export type PrecisionDateFragment$key = {
  readonly " $data"?: PrecisionDateFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"PrecisionDateFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "PrecisionDateFragment",
  "selections": [
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "precision",
      "storageKey": null
    },
    {
      "alias": null,
      "args": null,
      "kind": "ScalarField",
      "name": "value",
      "storageKey": null
    }
  ],
  "type": "VariablePrecisionDate",
  "abstractKey": null
};

(node as any).hash = "1b8425f9d45c5f5476b4873281a08037";

export default node;
