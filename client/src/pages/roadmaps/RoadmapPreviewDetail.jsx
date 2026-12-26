import { Navigate, useLocation, useParams } from 'react-router-dom';

// Preserve saved preview bookmarks without maintaining a second reading view.
export default function RoadmapPreviewDetail() {
  const { slug } = useParams();
  const { hash, search } = useLocation();
  return <Navigate to={`/roadmaps/${slug}${search}${hash}`} replace />;
}
