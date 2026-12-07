import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

const ROTAS_LOGADO = ['/perfil']
const ROTAS_ADMIN = ['/admin']

export async function proxy(request) {
  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const caminho = request.nextUrl.pathname
  const precisaLogin = ROTAS_LOGADO.some((r) => caminho.startsWith(r))
  const precisaAdmin = ROTAS_ADMIN.some((r) => caminho.startsWith(r))

  if ((precisaLogin || precisaAdmin) && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  if ((precisaLogin || precisaAdmin) && user) {
    const { data: perfil } = await supabase
      .from('perfis')
      .select('is_admin, ativo')
      .eq('id', user.id)
      .single()

    if (perfil?.ativo === false) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
    }

    if (precisaAdmin && !perfil?.is_admin) {
      const url = request.nextUrl.clone()
      url.pathname = '/home'
      return NextResponse.redirect(url)
    }
  }

  return response
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/perfil/:path*',
  ],
}