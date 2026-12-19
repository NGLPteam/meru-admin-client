import { Page } from "lib/types/page";
import Layout from "./_layout";
import type { GetLayout } from "lib/types/page";

// This is a redirect route. See routes/baseRoutes.ts.
const CollectionDetail: Page = () => {
  return null;
};

const getLayout: GetLayout = () => <Layout isIndex />;

CollectionDetail.getLayout = getLayout;

export default CollectionDetail;
