/**
 * @generated SignedSource<<7545298f81776d13286c2389c8e7ad36>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type useSchemaPropertiesFragment$data = {
  readonly properties: ReadonlyArray<{
    readonly fullPath: string;
  }>;
  readonly " $fragmentType": "useSchemaPropertiesFragment";
};
export type useSchemaPropertiesFragment$key = {
  readonly " $data"?: useSchemaPropertiesFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"useSchemaPropertiesFragment">;
};

const node: ReaderFragment = {
  "argumentDefinitions": [],
  "kind": "Fragment",
  "metadata": null,
  "name": "useSchemaPropertiesFragment",
  "selections": [
    {
      "alias": "properties",
      "args": null,
      "concreteType": null,
      "kind": "LinkedField",
      "name": "schemaProperties",
      "plural": true,
      "selections": [
        {
          "alias": null,
          "args": null,
          "kind": "ScalarField",
          "name": "fullPath",
          "storageKey": null
        }
      ],
      "storageKey": null
    }
  ],
  "type": "SchemaInstance",
  "abstractKey": "__isSchemaInstance"
};

(node as any).hash = "b62cc7097170e00732dd1b54b1cd592e";

export default node;
