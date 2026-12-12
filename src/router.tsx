import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { Link } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-xl font-bold">الصفحة مش موجودة</h1>
      <p className="text-sm text-muted">ارجع لقائمة العملاء.</p>
      <Link
        to="/"
        className="inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-5 font-semibold text-primary-fg"
      >
        دفتر الآجل
      </Link>
    </main>
  );
}

export function getRouter() {
  return createRouter({
    routeTree,
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
    defaultNotFoundComponent: NotFound,
  });
}
