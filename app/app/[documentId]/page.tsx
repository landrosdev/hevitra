"use client";

import { useParams } from "next/navigation";
import QuestionWorkspace from "../../../components/workspace/QuestionWorkspace";

export default function QuestionPage() {
  const { documentId } = useParams<{ documentId: string }>();

  return <QuestionWorkspace documentId={documentId} key={documentId} />;
}
