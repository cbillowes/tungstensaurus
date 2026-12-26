import Paginator from '@theme-original/DocItem/Paginator';
import { useLocation } from '@docusaurus/router';
import Comments from '@site/src/components/Comments';
import { normalise } from '@site/src/lib/discovered';

export default function PaginatorWrapper(props) {
  const { pathname } = useLocation();
  return (
    <>
      <Paginator {...props} />
      <Comments key={normalise(pathname)} />
    </>
  );
}
