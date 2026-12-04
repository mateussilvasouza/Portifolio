import { NextResponse, type NextRequest } from 'next/server'

// /diario-alheio sem barra final vai para /diario-alheio/ (os links
// relativos da página estática dependem da barra).
export function proxy(request: NextRequest) {
  if (new URL(request.url).pathname === '/diario-alheio') {
    return NextResponse.redirect(new URL('/diario-alheio/', request.url), 308)
  }
  return NextResponse.next()
}

export const config = { matcher: '/diario-alheio' }
