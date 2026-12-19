/**
 * @generated SignedSource<<3435bbff0499d7d6b0955a285a160cef>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderInlineDataFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type MutationForm_mutationErrors$data = {
  readonly attributeErrors: ReadonlyArray<{
    readonly messages: ReadonlyArray<string>;
    readonly path: string;
    readonly type: string;
  }>;
  readonly globalErrors: ReadonlyArray<{
    readonly message: string;
  }>;
  readonly " $fragmentType": "MutationForm_mutationErrors";
};
export type MutationForm_mutationErrors$key = {
  readonly " $data"?: MutationForm_mutationErrors$data;
  readonly " $fragmentSpreads": FragmentRefs<"MutationForm_mutationErrors">;
};

const node: ReaderInlineDataFragment = {
  "kind": "InlineDataFragment",
  "name": "MutationForm_mutationErrors"
};

(node as any).hash = "9ad69ac04a00084b8a0ce28854ec1a0c";

export default node;
