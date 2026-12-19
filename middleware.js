import { NextResponse } from "next/server";
import { CONTACT } from "./app/data/site";

export function middleware(request) {
  const isMaintenanceMode = process.env.MAINTENANCE_MODE === "true";
  const { pathname } = request.nextUrl;

  // Wyjątki dla plików statycznych i obrazów
  const isPublicFile = pathname.includes(".") || pathname.startsWith("/_next");

  if (isMaintenanceMode && !isPublicFile) {
    // Zwracamy czysty HTML bezpośrednio, co gwarantuje status 503
    return new NextResponse(
      `<!DOCTYPE html>
<html lang="pl">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex">
    <title>Przerwa techniczna</title>
    <style>
      /* style w pliku – bez zewnętrznych skryptów (kolory i kształty jak na stronie) */
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
        padding: 24px; background: #FFF7EE; color: #1F1B18;
        font-family: Figtree, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; line-height: 1.6; }
      .card { width: 100%; max-width: 448px; padding: 40px; text-align: center; background: #fff;
        border-radius: 20px; box-shadow: 0 10px 30px rgba(120, 60, 20, .10); }
      .logo { width: 72px; height: 72px; }
      h1 { margin: 20px 0 0; font-size: clamp(28px, 3.2vw, 40px); line-height: 1.2; letter-spacing: -.015em; color: #2E2925; }
      p { margin: 12px 0 0; font-size: 18px; color: #524A44; }
      a { color: #1F1B18; font-weight: 600; text-decoration: none; }
      a:hover { color: #C9431A; text-decoration: underline; }
      a:focus-visible { outline: 3px solid #1F1B18; outline-offset: 3px; border-radius: 4px; }
      .btn { display: inline-flex; align-items: center; min-height: 48px; margin-top: 20px; padding: 0 24px; border-radius: 9999px;
        background: #C9431A; color: #fff; box-shadow: 0 10px 22px rgba(201,67,26,.22); }
      .btn:hover { background: #A63610; color: #fff; text-decoration: none; }
      .bar { margin-top: 24px; height: 6px; border-radius: 9999px; background: #FFEFE0; overflow: hidden; }
      .bar span { display: block; width: 66%; height: 100%; margin: 0 auto; border-radius: 9999px; background: #FFCEA0; }
    </style>
  </head>
  <body>
    <main class="card">
      <img class="logo" src="/logo-dm-znak.svg" alt="Dobre Miejsce" width="72" height="72">
      <h1>Przerwa techniczna</h1>
      <p>
        Strona wróci za chwilę.<br>
        <a href="tel:+48577611464">Tel. 577 611 464</a>
      </p>
      <a class="btn" href="${CONTACT.bookingUrl}">Umów wizytę online</a>
      <div class="bar" aria-hidden="true"><span></span></div>
    </main>
  </body>
</html>
`,
      {
        status: 503,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "Retry-After": "14400", // sugestia dla Google, by wróciło za 4 godziny (14400 s)
        },
      },
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!api|_next/static|_next/image|favicon.ico).*)",
};
