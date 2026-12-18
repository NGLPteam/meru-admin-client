/**
 * @generated SignedSource<<e0e79eef60318496ffce7033a7f86336>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderInlineDataFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type LinkTargetTypeaheadFragment$data = {
  readonly edges: ReadonlyArray<{
    readonly node: {
      readonly target: {
        readonly " $fragmentSpreads": FragmentRefs<"getEntityTitleFragment">;
      };
      readonly targetId: string;
    };
  }>;
  readonly " $fragmentType": "LinkTargetTypeaheadFragment";
};
export type LinkTargetTypeaheadFragment$key = {
  readonly " $data"?: LinkTargetTypeaheadFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"LinkTargetTypeaheadFragment">;
};

const node: ReaderInlineDataFragment = {
  "kind": "InlineDataFragment",
  "name": "LinkTargetTypeaheadFragment"
};

(node as any).hash = "b4189f08da6ce73f6f69d15868a3b1ed";

export default node;
