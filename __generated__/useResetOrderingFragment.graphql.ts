/**
 * @generated SignedSource<<a39b6037ec2a4bf5020c6ed679cb80c5>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderInlineDataFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type useResetOrderingFragment$data = {
  readonly destroyed?: boolean | null | undefined;
  readonly disabled?: boolean | null | undefined;
  readonly globalErrors?: ReadonlyArray<{
    readonly message: string;
    readonly type: string;
  }>;
  readonly revoked?: boolean | null | undefined;
  readonly " $fragmentType": "useResetOrderingFragment";
};
export type useResetOrderingFragment$key = {
  readonly " $data"?: useResetOrderingFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"useResetOrderingFragment">;
};

const node: ReaderInlineDataFragment = {
  "kind": "InlineDataFragment",
  "name": "useResetOrderingFragment"
};

(node as any).hash = "d502755a7f3ac40e9d562924a78666f2";

export default node;
