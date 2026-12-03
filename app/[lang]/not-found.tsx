import { NotFoundView } from "@/components/site/not-found-view";

/** A page the language's routes do not have (notFound()): the not-found view, in English (it gets no params). */
export default function NotFound() {
  return <NotFoundView lang="en" />;
}
