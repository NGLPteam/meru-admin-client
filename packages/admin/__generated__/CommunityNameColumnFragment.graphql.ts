/**
 * @generated SignedSource<<f7554f363265ec81f90d747c8e5cd5f7>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ReaderInlineDataFragment } from 'relay-runtime';
import { FragmentRefs } from "relay-runtime";
export type CommunityNameColumnFragment$data = {
  readonly name: string;
  readonly slug: string;
  readonly " $fragmentType": "CommunityNameColumnFragment";
};
export type CommunityNameColumnFragment$key = {
  readonly " $data"?: CommunityNameColumnFragment$data;
  readonly " $fragmentSpreads": FragmentRefs<"CommunityNameColumnFragment">;
};

const node: ReaderInlineDataFragment = {
  "kind": "InlineDataFragment",
  "name": "CommunityNameColumnFragment"
};

(node as any).hash = "1d39e7d2d85dc1b4a7706453a91aca4e";

export default node;
