import { revalidateTag } from "next/cache";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { isContentTag } from "@/sanity/lib/tags";

function readDocumentType(body: string): string | null {
  try {
    const payload: unknown = JSON.parse(body);
    if (typeof payload !== "object" || payload === null) {
      return null;
    }
    const documentType: unknown = Reflect.get(payload, "_type");
    return typeof documentType === "string" ? documentType : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request): Promise<Response> {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ message: "Revalidation is not configured" }, { status: 500 });
  }

  const signature = request.headers.get(SIGNATURE_HEADER_NAME);
  const body = await request.text();
  if (!signature || !(await isValidSignature(body, signature, secret))) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  const documentType = readDocumentType(body);
  if (!documentType || !isContentTag(documentType)) {
    return Response.json({ revalidated: false, documentType });
  }

  revalidateTag(documentType, { expire: 0 });
  return Response.json({ revalidated: true, documentType });
}
